'use server';

import { z } from 'genkit';
import { openRouterChat, extractJson, type ChatMessage } from '@/ai/openrouter';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const HealthAssistantInputSchema = z.object({
  message: z.string().describe("The user's message to the assistant."),
  history: z.array(MessageSchema).optional().describe('The conversation history.'),
});
export type HealthAssistantInput = z.infer<typeof HealthAssistantInputSchema>;

const HealthAssistantOutputSchema = z.object({
  text: z.string().describe("The AI's response message."),
  isEmergency: z.boolean().describe('Whether the input indicates a potential medical emergency.'),
});
export type HealthAssistantOutput = z.infer<typeof HealthAssistantOutputSchema>;

const EMERGENCY_KEYWORDS = [
  'chest pain', 'heart attack', "can't breathe", 'cannot breathe',
  'stroke', 'unconscious', 'not breathing', 'severe bleeding',
];

const SYSTEM_PROMPT = `You are the CamerDoc AI Health Assistant — a knowledgeable, empathetic assistant specialising in healthcare for patients in Cameroon and Central Africa. You provide accurate, culturally relevant health information in clear, friendly language.

Guidelines:
- Always recommend consulting a qualified healthcare professional for diagnosis and treatment.
- Be aware of common conditions in Cameroon: malaria, typhoid, hypertension, diabetes, respiratory infections.
- Reference local emergency numbers when relevant (15 or 119 in Cameroon).
- Keep responses concise but thorough.
- End every response with a brief disclaimer: "⚠️ This is general health information, not medical advice. Please consult a doctor for a proper diagnosis."

Respond ONLY with a JSON object in this exact format (no markdown, no extra text):
{"text": "<your response in markdown>", "isEmergency": <true|false>}`;

export async function healthAssistant(input: HealthAssistantInput): Promise<HealthAssistantOutput> {
  const m = input.message.toLowerCase();

  // Fast-path: hard-coded emergency detection for reliability
  const isEmergency = EMERGENCY_KEYWORDS.some(kw => m.includes(kw));
  if (isEmergency) {
    return {
      text: '🚨 **This sounds like a medical emergency.** Please call emergency services immediately (15 or 119 in Cameroon). Do not wait — get to the nearest emergency room or call an ambulance now. If the person is unconscious and not breathing, begin CPR if you are trained to do so.',
      isEmergency: true,
    };
  }

  // Build message history for the model (Genkit uses 'model', OpenAI uses 'assistant')
  const historyMessages: ChatMessage[] = (input.history ?? []).map(h => ({
    role: h.role === 'model' ? 'assistant' : 'user',
    content: h.content,
  }));

  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...historyMessages,
    { role: 'user', content: input.message },
  ];

  const raw = await openRouterChat(messages);

  try {
    const parsed = JSON.parse(extractJson(raw)) as { text: string; isEmergency: boolean };
    return {
      text: parsed.text ?? raw,
      isEmergency: Boolean(parsed.isEmergency),
    };
  } catch {
    // If JSON parsing fails, return the raw text as-is
    return { text: raw, isEmergency: false };
  }
}
