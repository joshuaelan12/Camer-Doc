
'use server';
/**
 * @fileOverview This file defines a Genkit flow for an AI-powered prescription interpreter.
 *
 * The flow takes a photo data URI or raw text and returns a structured interpretation of the prescription.
 *
 * @file         src/ai/flows/interpret-prescription.ts
 * @exports    interpretPrescription - The function to run the AI prescription interpreter flow.
 * @exports    InterpretPrescriptionInput - The input type for the interpretPrescription function.
 * @exports    InterpretPrescriptionOutput - The return type for the interpretPrescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InterpretPrescriptionInputSchema = z.object({
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "A photo of a prescription, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  rawText: z.string().optional().describe('Manually entered text from the prescription.'),
});
export type InterpretPrescriptionInput = z.infer<typeof InterpretPrescriptionInputSchema>;

const InterpretPrescriptionOutputSchema = z.object({
  medications: z.array(z.object({
    name: z.string().describe('The name of the medication.'),
    dosage: z.string().describe('The dosage amount (e.g., 500mg).'),
    frequency: z.string().describe('How often to take the medication.'),
    instructions: z.string().describe('Any special instructions (e.g., after meals).'),
  })).describe('A list of medications found in the prescription.'),
  summary: z.string().describe('A simple, patient-friendly summary of the prescription.'),
});
export type InterpretPrescriptionOutput = z.infer<typeof InterpretPrescriptionOutputSchema>;

export async function interpretPrescription(input: InterpretPrescriptionInput): Promise<InterpretPrescriptionOutput> {
  return interpretPrescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interpretPrescriptionPrompt',
  input: { schema: InterpretPrescriptionInputSchema },
  output: { schema: InterpretPrescriptionOutputSchema },
  prompt: `You are a medical assistant AI specializing in interpreting prescriptions. 
Analyze the following input and extract details about the medications.

If an image is provided, use OCR to read it. If text is provided, use that.

{{#if photoDataUri}}Photo: {{media url=photoDataUri}}{{/if}}
{{#if rawText}}Raw Text: {{{rawText}}}{{/if}}

Provide a structured list of medications and a patient-friendly summary explaining what they are for in simple terms. 
Always include a disclaimer that this is an AI interpretation and the patient should consult a pharmacist.`,
});

const interpretPrescriptionFlow = ai.defineFlow(
  {
    name: 'interpretPrescriptionFlow',
    inputSchema: InterpretPrescriptionInputSchema,
    outputSchema: InterpretPrescriptionOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
