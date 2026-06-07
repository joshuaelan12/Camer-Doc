
'use server';

import { z } from "zod";
import { interpretPrescription } from "@/ai/flows/interpret-prescription";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

const formSchema = z.object({
  photoDataUri: z.string().optional(),
  rawText: z.string().optional(),
  userId: z.string(),
});

type FormState = {
  success: boolean;
  message: string;
  analysis?: any | null;
};

export async function interpretPrescriptionAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    photoDataUri: formData.get("photoDataUri"),
    rawText: formData.get("rawText"),
    userId: formData.get("userId"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Required information missing.",
      analysis: null,
    };
  }

  try {
    const { photoDataUri, rawText, userId } = validatedFields.data;

    if (!photoDataUri && !rawText) {
      return {
        success: false,
        message: "Please provide either a photo or text.",
        analysis: null,
      };
    }

    const result = await interpretPrescription({
      photoDataUri,
      rawText,
    });

    // Save non-blocking — don't let a DB error break the AI result
    addDoc(collection(db, "prescriptionInterpretations"), {
      userId,
      rawText: rawText || null,
      medications: result.medications,
      summary: result.summary,
      createdAt: serverTimestamp(),
    }).catch((err) => console.warn("Firestore log failed (non-critical):", err));

    return {
      success: true,
      message: "Interpretation successful.",
      analysis: result,
    };
  } catch (error) {
    console.error("Prescription Interpreter Error:", error);
    return {
      success: false,
      message: "Failed to interpret prescription. Please try again.",
      analysis: null,
    };
  }
}
