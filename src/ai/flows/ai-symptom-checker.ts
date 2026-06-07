'use server';

import { z } from 'genkit';
import { openRouterChat, extractJson, type ChatMessage } from '@/ai/openrouter';

const AISymptomCheckerInputSchema = z.object({
  symptoms: z.string().describe('A comma-separated list of symptoms experienced by the patient.'),
});
export type AISymptomCheckerInput = z.infer<typeof AISymptomCheckerInputSchema>;

const AISymptomCheckerOutputSchema = z.object({
  potentialCauses: z.string().describe('A list of potential causes for the symptoms.'),
  recommendations: z.string().describe('Recommendations for the patient based on the symptoms.'),
  isEmergency: z.boolean().describe('Whether the symptoms indicate a potential medical emergency.'),
});
export type AISymptomCheckerOutput = z.infer<typeof AISymptomCheckerOutputSchema>;

const EMERGENCY_KEYWORDS = [
  'chest pain', 'chest pressure', 'difficulty breathing', 'shortness of breath',
  'stroke', 'unconscious', 'severe bleeding', 'heart attack',
];

const SYSTEM_PROMPT = `You are a medical symptom analysis assistant for CamerDoc, a healthcare platform serving patients in Cameroon and Central Africa. Analyse the patient's symptoms and provide a structured response.

Be aware of conditions common in the region: malaria, typhoid fever, dengue, cholera, respiratory infections, hypertension, diabetes.

Respond ONLY with a JSON object in this exact format (no markdown code fences, no extra text):
{
  "potentialCauses": "<numbered list of 3-5 potential causes, one per line>",
  "recommendations": "<bulleted list of actionable recommendations>",
  "isEmergency": <true|false>
}

Set isEmergency to true only if symptoms suggest an immediately life-threatening condition requiring emergency services. Always add a disclaimer at the end of recommendations: "⚠️ This is general health information — please consult a healthcare professional for diagnosis."`;

export async function aiSymptomChecker(input: AISymptomCheckerInput): Promise<AISymptomCheckerOutput> {
  const s = input.symptoms.toLowerCase();

  // Fast-path emergency detection
  const isEmergency = EMERGENCY_KEYWORDS.some(kw => s.includes(kw));
  if (isEmergency) {
    return {
      potentialCauses:
        '1. Acute Coronary Syndrome (Heart Attack)\n2. Pulmonary Embolism\n3. Severe Respiratory Distress\n4. Hypertensive Crisis',
      recommendations:
        'EMERGENCY: Call emergency services (15 / 119 in Cameroon) immediately. Do NOT drive yourself to the hospital. Stay calm and remain seated. If the patient is unconscious and not breathing, begin CPR if trained.',
      isEmergency: true,
    };
  }

  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: `Patient symptoms: ${input.symptoms}` },
  ];

  const raw = await openRouterChat(messages);

  try {
    const parsed = JSON.parse(extractJson(raw)) as {
      potentialCauses: string;
      recommendations: string;
      isEmergency: boolean;
    };
    return {
      potentialCauses: parsed.potentialCauses ?? '',
      recommendations: parsed.recommendations ?? '',
      isEmergency: Boolean(parsed.isEmergency),
    };
  } catch {
    return {
      potentialCauses: raw,
      recommendations: 'Please consult a healthcare professional for a proper evaluation.',
      isEmergency: false,
    };
  }
}
