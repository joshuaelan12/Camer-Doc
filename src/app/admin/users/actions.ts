
"use server";

import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { revalidatePath } from "next/cache";

export async function rejectDoctor(userId: string, reason: string) {
  if (!userId) return { success: false, message: "User ID is required." };
  if (!reason?.trim()) return { success: false, message: "Rejection reason is required." };

  try {
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
      verificationStatus: 'rejected',
      rejectionReason: reason.trim(),
    });
    revalidatePath('/admin/users');
    return { success: true, message: "Doctor application rejected." };
  } catch (error) {
    console.error("Error rejecting doctor:", error);
    return { success: false, message: "An unexpected error occurred." };
  }
}

export async function approveDoctor(userId: string) {
  if (!userId) {
    return { success: false, message: "User ID is required." };
  }

  try {
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
      verificationStatus: 'approved'
    });

    revalidatePath('/admin/users'); // Revalidate the users page to show updated status
    
    return { success: true, message: "Doctor approved successfully." };
  } catch (error) {
    console.error("Error approving doctor:", error);
    return { success: false, message: "An unexpected error occurred while approving the doctor." };
  }
}
