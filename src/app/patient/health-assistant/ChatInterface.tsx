'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, Send, User, Loader2, Sparkles, AlertCircle, PhoneCall, TriangleAlert } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { sendMessageToAssistant } from './actions';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Message = {
  role: 'user' | 'model';
  content: string;
  isEmergency?: boolean;
};

export function ChatInterface() {
  const { userData } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I'm your CamerDoc Health Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [lastWasEmergency, setLastWasEmergency] = useState(false);
  const [isPending, startTransition] = useTransition();
  const scrollRef = useRef<HTMLDivElement>(null);
  const userAvatar = PlaceHolderImages.find((img) => img.id === "avatar-1");

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isPending]);

  const handleSend = async () => {
    if (!input.trim() || isPending) return;

    const userMessage = input.trim();
    setInput('');
    setLastWasEmergency(false);
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);

    startTransition(async () => {
      try {
        const history = messages.slice(-10).map(m => ({ role: m.role, content: m.content }));
        const response = await sendMessageToAssistant(userData?.uid || 'anonymous', userMessage, history);
        
        setMessages((prev) => [...prev, { 
          role: 'model', 
          content: response.text,
          isEmergency: response.isEmergency 
        }]);

        if (response.isEmergency) {
          setLastWasEmergency(true);
        }
      } catch (error) {
        setMessages((prev) => [...prev, { role: 'model', content: "I'm sorry, I encountered an error. Please try again." }]);
      }
    });
  };

  return (
    <Card className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto shadow-xl border-primary/20">
      <CardHeader className="border-b bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full">
              <Bot className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">AI Health Assistant</CardTitle>
              <CardDescription className="flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-primary" />
                Powered by GenAI
              </CardDescription>
            </div>
          </div>
          {lastWasEmergency && (
            <div className="flex items-center gap-2 text-destructive animate-pulse">
              <TriangleAlert className="h-5 w-5" />
              <span className="text-sm font-bold hidden sm:inline">Emergency Alert</span>
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-hidden p-0 relative">
        <ScrollArea ref={scrollRef} className="h-full p-4 md:p-6">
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
                      <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-4 w-4" /></AvatarFallback>
                    )}
                  </Avatar>
                  <div className={cn(
                    "max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm",
                    msg.role === 'user' 
                      ? "bg-primary text-primary-foreground rounded-tr-none" 
                      : msg.isEmergency ? "bg-destructive/10 border-destructive/20 border rounded-tl-none" : "bg-muted rounded-tl-none"
                  )}>
                    {msg.content}
                  </div>
                </div>
                {msg.isEmergency && (
                  <div className="flex justify-start pl-11">
                    <Alert variant="destructive" className="max-w-[80%] bg-destructive/10">
                      <PhoneCall className="h-4 w-4" />
                      <AlertTitle className="text-xs font-bold uppercase tracking-wider">Urgent Action Required</AlertTitle>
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
                  <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-4 w-4" /></AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-2xl rounded-tl-none p-4 shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>

      <div className="p-4 border-t bg-muted/10">
        <div className="flex items-center gap-2 max-w-3xl mx-auto">
          <div className="relative flex-1">
            <Input 
              placeholder="Ask me anything about your health..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="pr-12 py-6 rounded-full border-primary/20 focus-visible:ring-primary shadow-inner"
            />
            <Button 
              size="icon" 
              onClick={handleSend} 
              disabled={isPending || !input.trim()}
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
    </Card>
  );
}
