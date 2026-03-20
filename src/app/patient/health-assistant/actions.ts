
'use server';

import { healthAssistant, type HealthAssistantInput } from "@/ai/flows/health-assistant";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function sendMessageToAssistant(userId: string, message: string, history: any[]) {
  if (!message.trim()) {
    throw new Error("Message cannot be empty.");
  }

  try {
    const response = await healthAssistant({ message, history });

    // Optional: Log the interaction for the user's history
    await addDoc(collection(db, "aiAssistantLogs"), {
      userId,
      userMessage: message,
      aiResponse: response,
      createdAt: serverTimestamp(),
    });

    return response;
  } catch (error) {
    console.error("Health Assistant Action Error:", error);
    throw new Error("Failed to get a response from the AI.");
  }
}
