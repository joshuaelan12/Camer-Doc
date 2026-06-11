'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Bot, Send, User, Loader2, Sparkles, AlertCircle,
  PhoneCall, TriangleAlert, Trash2, Plus, MessageSquare, PanelLeft,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import {
  sendMessageToAssistant, getSessionMessages, getSessions,
  createSession, deleteSession, updateSessionTitle, type ChatSession,
} from './actions';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Message = {
  role: 'user' | 'model';
  content: string;
  isEmergency?: boolean;
};

const GREETING: Message = {
  role: 'model',
  content: "Hello! I'm your CamerDoc Health Assistant. How can I help you today?",
};

export function ChatInterface() {
  const { userData } = useAuth();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoadingSessions, setIsLoadingSessions] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [input, setInput] = useState('');
  const [lastWasEmergency, setLastWasEmergency] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [showSidebar, setShowSidebar] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'avatar-1');

  // Load sessions on mount; auto-create if none exist
  useEffect(() => {
    if (!userData?.uid) return;
    getSessions(userData.uid)
      .then(async (s) => {
        if (s.length === 0) {
          const sessionId = await createSession(userData.uid);
          const fresh: ChatSession = { id: sessionId, title: 'New Chat', updatedAt: Date.now() };
          setSessions([fresh]);
          setActiveSessionId(sessionId);
        } else {
          setSessions(s);
          setActiveSessionId(s[0].id);
        }
      })
      .catch(() => {})
      .finally(() => setIsLoadingSessions(false));
  }, [userData?.uid]);

  // Load messages whenever active session changes
  useEffect(() => {
    if (!userData?.uid || !activeSessionId) return;
    setIsLoadingMessages(true);
    getSessionMessages(userData.uid, activeSessionId)
      .then((history) => setMessages(history.length > 0 ? history : [GREETING]))
      .catch(() => setMessages([GREETING]))
      .finally(() => setIsLoadingMessages(false));
  }, [userData?.uid, activeSessionId]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isPending]);

  const handleNewChat = async () => {
    if (!userData?.uid) return;
    const sessionId = await createSession(userData.uid);
    const fresh: ChatSession = { id: sessionId, title: 'New Chat', updatedAt: Date.now() };
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(sessionId);
    setMessages([GREETING]);
    setLastWasEmergency(false);
    setInput('');
  };

  const handleSelectSession = (sessionId: string) => {
    if (sessionId === activeSessionId) return;
    setActiveSessionId(sessionId);
    setLastWasEmergency(false);
    setInput('');
  };

  const handleDeleteSession = async (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!userData?.uid) return;
    await deleteSession(userData.uid, sessionId);
    const remaining = sessions.filter((s) => s.id !== sessionId);
    setSessions(remaining);
    if (activeSessionId === sessionId) {
      if (remaining.length > 0) {
        setActiveSessionId(remaining[0].id);
      } else {
        // Auto-create a new session when the last one is deleted
        const sessionId = await createSession(userData.uid);
        const fresh: ChatSession = { id: sessionId, title: 'New Chat', updatedAt: Date.now() };
        setSessions([fresh]);
        setActiveSessionId(sessionId);
        setMessages([GREETING]);
      }
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isPending || !activeSessionId || !userData?.uid) return;

    const userMessage = input.trim();
    setInput('');
    setLastWasEmergency(false);
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);

    // Auto-title the session from the first real user message
    const isFirstUserMessage = messages.filter((m) => m.role === 'user').length === 0;
    if (isFirstUserMessage) {
      const title = userMessage.slice(0, 40);
      setSessions((prev) => prev.map((s) => s.id === activeSessionId ? { ...s, title } : s));
      updateSessionTitle(userData.uid, activeSessionId, title).catch(() => {});
    }

    startTransition(async () => {
      try {
        const history = messages.slice(-10).map((m) => ({ role: m.role, content: m.content }));
        const response = await sendMessageToAssistant(userData.uid, activeSessionId, userMessage, history);

        setMessages((prev) => [...prev, {
          role: 'model',
          content: response.text,
          isEmergency: response.isEmergency,
        }]);

        if (response.isEmergency) setLastWasEmergency(true);

        // Bubble the active session to the top
        setSessions((prev) => {
          const session = prev.find((s) => s.id === activeSessionId);
          if (!session) return prev;
          return [{ ...session, updatedAt: Date.now() }, ...prev.filter((s) => s.id !== activeSessionId)];
        });
      } catch {
        setMessages((prev) => [...prev, {
          role: 'model',
          content: "I'm sorry, I encountered an error. Please try again.",
        }]);
      }
    });
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] max-w-5xl mx-auto border border-primary/20 rounded-xl overflow-hidden shadow-xl">

      {/* Sessions Sidebar */}
      <div className={cn(
        "flex flex-col border-r bg-muted/20 transition-all duration-200 shrink-0",
        showSidebar ? "w-64" : "w-0 overflow-hidden",
      )}>
        <div className="p-3 border-b flex items-center justify-between">
          <span className="text-sm font-semibold">Chats</span>
          <Button
            size="sm"
            variant="ghost"
            className="h-7 gap-1 text-xs"
            onClick={handleNewChat}
            disabled={isLoadingSessions}
          >
            <Plus className="h-3.5 w-3.5" />
            New
          </Button>
        </div>

        <ScrollArea className="flex-1">
          {isLoadingSessions ? (
            <div className="flex justify-center p-4">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            </div>
          ) : sessions.length === 0 ? (
            <p className="p-4 text-center text-xs text-muted-foreground">No chats yet.</p>
          ) : (
            <div className="p-2 space-y-1">
              {sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => handleSelectSession(session.id)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between group transition-colors",
                    session.id === activeSessionId
                      ? "bg-primary/10 text-primary font-medium"
                      : "hover:bg-muted",
                  )}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <MessageSquare className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate text-xs">{session.title}</span>
                  </div>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => handleDeleteSession(session.id, e)}
                    onKeyDown={(e) => e.key === 'Enter' && handleDeleteSession(session.id, e as any)}
                    className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-destructive rounded transition-opacity"
                    title="Delete chat"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex flex-col flex-1 min-w-0 bg-background">

        {/* Header */}
        <div className="border-b bg-muted/30 px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setShowSidebar((v) => !v)}
              title={showSidebar ? 'Hide sidebar' : 'Show sidebar'}
            >
              <PanelLeft className="h-4 w-4" />
            </Button>
            <div className="bg-primary/10 p-2 rounded-full">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-base font-semibold leading-none">AI Health Assistant</p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <Sparkles className="h-3 w-3 text-primary" />
                Powered by GenAI
              </p>
            </div>
          </div>

          {lastWasEmergency && (
            <div className="flex items-center gap-2 text-destructive animate-pulse">
              <TriangleAlert className="h-5 w-5" />
              <span className="text-sm font-bold hidden sm:inline">Emergency Alert</span>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-hidden relative">
          <ScrollArea ref={scrollRef} className="h-full p-4 md:p-6">
            {isLoadingMessages ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((msg, i) => (
                  <div key={i} className="space-y-2">
                    <div className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "flex-row")}>
                      <Avatar className="h-8 w-8 mt-1 border">
                        {msg.role === 'user' ? (
                          <>
                            {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt="User" />}
                            <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
                          </>
                        ) : (
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        )}
                      </Avatar>
                      <div className={cn(
                        "max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm",
                        msg.role === 'user'
                          ? "bg-primary text-primary-foreground rounded-tr-none"
                          : msg.isEmergency
                            ? "bg-destructive/10 border border-destructive/20 rounded-tl-none"
                            : "bg-muted rounded-tl-none",
                      )}>
                        {msg.content}
                      </div>
                    </div>

                    {msg.isEmergency && (
                      <div className="flex justify-start pl-11">
                        <Alert variant="destructive" className="max-w-[80%] bg-destructive/10">
                          <PhoneCall className="h-4 w-4" />
                          <AlertTitle className="text-xs font-bold uppercase tracking-wider">
                            Urgent Action Required
                          </AlertTitle>
                          <AlertDescription className="text-xs font-semibold">
                            These symptoms require immediate medical attention. Call emergency services now.
                          </AlertDescription>
                        </Alert>
                      </div>
                    )}
                  </div>
                ))}

                {isPending && (
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8 mt-1 border">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-2xl rounded-tl-none p-4 shadow-sm">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Input */}
        <div className="p-4 border-t bg-muted/10 shrink-0">
          <div className="flex items-center gap-2 max-w-3xl mx-auto">
            <div className="relative flex-1">
              <Input
                placeholder="Ask me anything about your health..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                disabled={!activeSessionId || isLoadingMessages}
                className="pr-12 py-6 rounded-full border-primary/20 focus-visible:ring-primary shadow-inner"
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={isPending || !input.trim() || !activeSessionId}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full shadow-lg"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="text-[10px] text-center text-muted-foreground mt-3 flex items-center justify-center gap-1">
            <AlertCircle className="h-3 w-3" />
            AI assistant for informational purposes. Always consult a medical professional for serious concerns.
          </p>
        </div>
      </div>
    </div>
  );
}
