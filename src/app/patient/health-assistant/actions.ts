'use server';

import { healthAssistant, type HealthAssistantOutput } from "@/ai/flows/health-assistant";
import { collection, addDoc, getDocs, deleteDoc, doc, setDoc, query, orderBy, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

type ChatMessage = { role: 'user' | 'model'; content: string; isEmergency?: boolean };
export type ChatSession = { id: string; title: string; updatedAt: number };

function sessionsRef(userId: string) {
  return collection(db, "chatHistory", userId, "sessions");
}

function messagesRef(userId: string, sessionId: string) {
  return collection(db, "chatHistory", userId, "sessions", sessionId, "messages");
}

export async function getSessions(userId: string): Promise<ChatSession[]> {
  const snapshot = await getDocs(query(sessionsRef(userId), orderBy("updatedAt", "desc")));
  return snapshot.docs.map((d) => ({
    id: d.id,
    title: d.data().title || 'New Chat',
    updatedAt: d.data().updatedAt?.toMillis() ?? Date.now(),
  }));
}

export async function createSession(userId: string): Promise<string> {
  const ref = await addDoc(sessionsRef(userId), {
    title: 'New Chat',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function deleteSession(userId: string, sessionId: string): Promise<void> {
  const msgSnap = await getDocs(messagesRef(userId, sessionId));
  await Promise.all(msgSnap.docs.map((d) => deleteDoc(d.ref)));
  await deleteDoc(doc(db, "chatHistory", userId, "sessions", sessionId));
}

export async function getSessionMessages(userId: string, sessionId: string): Promise<ChatMessage[]> {
  const snapshot = await getDocs(query(messagesRef(userId, sessionId), orderBy("createdAt", "asc")));
  return snapshot.docs.map((d) => ({
    role: d.data().role,
    content: d.data().content,
    isEmergency: d.data().isEmergency ?? false,
  }));
}

export async function updateSessionTitle(userId: string, sessionId: string, title: string): Promise<void> {
  await setDoc(doc(db, "chatHistory", userId, "sessions", sessionId), { title }, { merge: true });
}

export async function sendMessageToAssistant(
  userId: string,
  sessionId: string,
  message: string,
  history: any[]
): Promise<HealthAssistantOutput> {
  if (!message.trim()) throw new Error("Message cannot be empty.");

  try {
    const response = await healthAssistant({ message, history });
    const msgRef = messagesRef(userId, sessionId);
    const sessionDocRef = doc(db, "chatHistory", userId, "sessions", sessionId);

    Promise.all([
      addDoc(msgRef, { role: 'user', content: message, isEmergency: false, createdAt: serverTimestamp() }),
      addDoc(msgRef, { role: 'model', content: response.text, isEmergency: response.isEmergency ?? false, createdAt: serverTimestamp() }),
      setDoc(sessionDocRef, { updatedAt: serverTimestamp() }, { merge: true }),
    ]).catch((err) => console.warn("Firestore chat save failed (non-critical):", err));

    return response;
  } catch (error) {
    console.error("Health Assistant Action Error:", error);
    throw new Error("Failed to get a response from the AI.");
  }
}
