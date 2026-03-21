
'use server';
/**
 * @fileOverview AI Health Assistant chat bot flow.
 *
 * This flow provides a conversational AI assistant for patients to ask health-related questions.
 *
 * @file         src/ai/flows/health-assistant.ts
 * @exports    healthAssistant - The function to run the AI health assistant flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const HealthAssistantInputSchema = z.object({
  message: z.string().describe('The user\'s message to the assistant.'),
  history: z.array(MessageSchema).optional().describe('The conversation history.'),
});
export type HealthAssistantInput = z.infer<typeof HealthAssistantInputSchema>;

const HealthAssistantOutputSchema = z.string().describe('The AI\'s response.');
export type HealthAssistantOutput = z.infer<typeof HealthAssistantOutputSchema>;

export async function healthAssistant(input: HealthAssistantInput): Promise<HealthAssistantOutput> {
  return healthAssistantFlow(input);
}

const healthAssistantFlow = ai.defineFlow(
  {
    name: 'healthAssistantFlow',
    inputSchema: HealthAssistantInputSchema,
    outputSchema: HealthAssistantOutputSchema,
  },
  async (input) => {
    try {
      const { text } = await ai.generate({
        system: `You are the CamerDoc AI Health Assistant. 
        Your goal is to provide helpful, professional, and empathetic health information.
        
        Guidelines:
        1. Provide general health and wellness advice.
        2. Explain medical terms in simple language.
        3. Guide users on how to use the CamerDoc platform (booking appointments, checking symptoms, etc.).
        4. ALWAYS include a disclaimer if the query is medical, stating that you are an AI and not a doctor.
        5. Encourage the user to book a consultation with a certified doctor on our platform for any serious concerns.
        6. Be concise but informative.`,
        messages: [
          ...(input.history || []).map((m) => ({
            role: m.role,
            content: [{ text: m.content }],
          })),
          { role: 'user', content: [{ text: input.message }] },
        ],
      });

      return text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Genkit Generate Error:", error);
      throw new Error("The AI assistant is currently unavailable. Please try again later.");
    }
  }
);
