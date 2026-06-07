"use server";

import { z } from "zod";
import { aiSymptomChecker } from "@/ai/flows/ai-symptom-checker";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

const symptomSchema = z.object({
  symptoms: z.string().min(10, "Please describe your symptoms in more detail."),
  userId: z.string().optional(),
});

type AnalysisResult = {
  potentialCauses: string;
  recommendations: string;
  isEmergency: boolean;
};

type FormState = {
  success: boolean;
  message: string;
  analysis?: AnalysisResult | null;
};

export async function getSymptomAnalysis(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = symptomSchema.safeParse({
    symptoms: formData.get("symptoms"),
    userId: formData.get("userId"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Validation failed.",
      analysis: null,
    };
  }

  try {
    const result = await aiSymptomChecker({
      symptoms: validatedFields.data.symptoms,
    });

    const { userId, symptoms } = validatedFields.data;

    // Log to Firestore non-blocking — don't let a DB error break the AI result
    addDoc(collection(db, "symptomChecks"), {
        userId: userId || null,
        symptoms,
        potentialCauses: result.potentialCauses,
        recommendations: result.recommendations,
        isEmergency: result.isEmergency,
        createdAt: serverTimestamp(),
    }).catch((err) => console.warn("Firestore log failed (non-critical):", err));

    return {
      success: true,
      message: "Analysis successful.",
      analysis: result,
    };
  } catch (error) {
    console.error("AI Symptom Checker Error:", error);
    return {
      success: false,
      message: "An error occurred while analyzing your symptoms. Please try again later.",
      analysis: null,
    };
  }
}
