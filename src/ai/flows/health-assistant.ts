'use server';
/**
 * @fileOverview AI Health Assistant chat bot flow with emergency detection.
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

const HealthAssistantOutputSchema = z.object({
  text: z.string().describe('The AI\'s response message.'),
  isEmergency: z.boolean().describe('Whether the user\'s input indicates a potential medical emergency.'),
});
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
      const { output } = await ai.generate({
        model: 'googleai/gemini-1.5-flash',
        system: `You are the CamerDoc AI Health Assistant. 
        Your goal is to provide helpful, professional, and empathetic health information.
        
        CRITICAL EMERGENCY DETECTION:
        If the user describes signs of a heart attack, stroke, severe breathing difficulty, severe bleeding, or allergic shock, you MUST set isEmergency to true.
        
        Guidelines:
        1. Provide general health and wellness advice.
        2. Explain medical terms in simple language.
        3. ALWAYS include a disclaimer if the query is medical.
        4. Encourage the user to book a consultation for serious concerns.
        5. Be concise but informative.`,
        messages: [
          ...(input.history || []).map((m) => ({
            role: m.role,
            content: [{ text: m.content }],
          })),
          { role: 'user', content: [{ text: input.message }] },
        ],
        output: {
          schema: HealthAssistantOutputSchema
        }
      });

      return output || { text: "I'm sorry, I couldn't process that request.", isEmergency: false };
    } catch (error) {
      console.error("Genkit Generate Error:", error);
      throw new Error("The AI assistant is currently unavailable. Please try again later.");
    }
  }
);
