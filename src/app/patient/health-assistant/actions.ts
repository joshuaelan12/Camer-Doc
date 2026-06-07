'use server';

import { healthAssistant, type HealthAssistantOutput } from "@/ai/flows/health-assistant";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function sendMessageToAssistant(userId: string, message: string, history: any[]): Promise<HealthAssistantOutput> {
  if (!message.trim()) {
    throw new Error("Message cannot be empty.");
  }

  try {
    const response = await healthAssistant({ message, history });

    // Log non-blocking — don't let a DB error break the AI response
    addDoc(collection(db, "aiAssistantLogs"), {
      userId,
      userMessage: message,
      aiResponse: response.text,
      isEmergency: response.isEmergency,
      createdAt: serverTimestamp(),
    }).catch((err) => console.warn("Firestore log failed (non-critical):", err));

    return response;
  } catch (error) {
    console.error("Health Assistant Action Error:", error);
    throw new Error("Failed to get a response from the AI.");
  }
}
