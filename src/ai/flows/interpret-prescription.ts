'use server';

import { z } from 'genkit';
import { openRouterChat, extractJson, type ChatMessage } from '@/ai/openrouter';

const InterpretPrescriptionInputSchema = z.object({
  photoDataUri: z.string().optional(),
  rawText: z.string().optional(),
});
export type InterpretPrescriptionInput = z.infer<typeof InterpretPrescriptionInputSchema>;

const InterpretPrescriptionOutputSchema = z.object({
  medications: z.array(z.object({
    name: z.string(),
    dosage: z.string(),
    frequency: z.string(),
    instructions: z.string(),
  })),
  summary: z.string(),
});
export type InterpretPrescriptionOutput = z.infer<typeof InterpretPrescriptionOutputSchema>;

const SYSTEM_PROMPT = `You are a pharmacist assistant for CamerDoc, helping patients in Cameroon understand their prescriptions. Given prescription text, extract each medication and explain it clearly in plain language.

Respond ONLY with a JSON object in this exact format (no markdown code fences, no extra text):
{
  "medications": [
    {
      "name": "<medication name and generic name if applicable>",
      "dosage": "<dose per administration>",
      "frequency": "<how often to take it>",
      "instructions": "<how to take it, food requirements, warnings>"
    }
  ],
  "summary": "<2-3 sentence plain-language summary of the prescription and its purpose>"
}

Always end the summary with: "⚠️ This is an AI interpretation — please confirm with your pharmacist or doctor before taking any medication."`;

export async function interpretPrescription(input: InterpretPrescriptionInput): Promise<InterpretPrescriptionOutput> {
  const prescriptionText = input.rawText?.trim();

  if (!prescriptionText) {
    return {
      medications: [],
      summary: 'No prescription text was provided. Please enter the prescription text to receive an interpretation.',
    };
  }

  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: `Prescription text:\n${prescriptionText}` },
  ];

  const raw = await openRouterChat(messages);

  try {
    const parsed = JSON.parse(extractJson(raw)) as InterpretPrescriptionOutput;
    return {
      medications: Array.isArray(parsed.medications) ? parsed.medications : [],
      summary: parsed.summary ?? '',
    };
  } catch {
    return {
      medications: [],
      summary: raw,
    };
  }
}
