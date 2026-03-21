'use server';
/**
 * @fileOverview This file defines a Genkit flow for an AI-powered symptom checker.
 *
 * The flow takes a list of symptoms as input and returns potential causes, recommendations, 
 * and an emergency risk flag.
 *
 * @file         src/ai/flows/ai-symptom-checker.ts
 * @exports    aiSymptomChecker - The function to run the AI symptom checker flow.
 * @exports    AISymptomCheckerInput - The input type for the aiSymptomChecker function.
 * @exports    AISymptomCheckerOutput - The output type for the aiSymptomChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A comma-separated list of symptoms experienced by the patient.'),
});
export type AISymptomCheckerInput = z.infer<typeof AISymptomCheckerInputSchema>;

const AISymptomCheckerOutputSchema = z.object({
  potentialCauses: z
    .string()
    .describe('A list of potential causes for the symptoms.'),
  recommendations: z
    .string()
    .describe('Recommendations for the patient based on the symptoms.'),
  isEmergency: z
    .boolean()
    .describe('Whether the symptoms indicate a potential medical emergency (e.g., chest pain, breathing difficulty).'),
});
export type AISymptomCheckerOutput = z.infer<typeof AISymptomCheckerOutputSchema>;

export async function aiSymptomChecker(input: AISymptomCheckerInput): Promise<AISymptomCheckerOutput> {
  return aiSymptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSymptomCheckerPrompt',
  input: {schema: AISymptomCheckerInputSchema},
  output: {schema: AISymptomCheckerOutputSchema},
  prompt: `You are an AI-powered symptom checker. A patient will provide a list of symptoms, and you will provide potential causes and recommendations.

CRITICAL: You must detect if the symptoms constitute a medical emergency. 
Emergency "Red Flags" include:
- Chest pain or pressure
- Difficulty breathing or severe shortness of breath
- Sudden confusion or loss of consciousness
- Severe bleeding
- Signs of stroke (facial drooping, arm weakness, speech difficulty)
- Severe allergic reactions

If any of these are detected, set isEmergency to true.

Symptoms: {{{symptoms}}}

Potential Causes:

Recommendations: 

isEmergency: `,
});

const aiSymptomCheckerFlow = ai.defineFlow(
  {
    name: 'aiSymptomCheckerFlow',
    inputSchema: AISymptomCheckerInputSchema,
    outputSchema: AISymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
