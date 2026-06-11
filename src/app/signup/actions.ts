
"use server";

import * as z from "zod";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

const signupSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["patient", "doctor"]),
  gender: z.string().optional(),
  phone: z.string().optional(),
  // Doctor credentials
  specialization: z.string().optional(),
  hospitalAffiliation: z.string().optional(),
  medicalLicenseNumber: z.string().optional(),
  licensingBody: z.string().optional(),
  licenseExpiryDate: z.string().optional(),
  medicalSchool: z.string().optional(),
  degree: z.string().optional(),
  graduationYear: z.number().optional(),
  yearsOfExperience: z.number().optional(),
  practiceCity: z.string().optional(),
  consultationLanguages: z.array(z.string()).optional(),
  consultationTypes: z.array(z.string()).optional(),
  licenseDocumentUrl: z.string().optional(),
  // Patient fields
  dateOfBirth: z.date().optional(),
  location: z.string().optional(),
});

type SignupInput = z.infer<typeof signupSchema>;

type FormState = {
  success: boolean;
  message: string;
  role?: "patient" | "doctor";
};

export async function createUser(values: SignupInput): Promise<FormState> {
  const validatedFields = signupSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, message: "Invalid form data." };
  }

  const {
    fullName, email, password, role, gender, phone,
    specialization, hospitalAffiliation, medicalLicenseNumber, licensingBody,
    licenseExpiryDate, medicalSchool, degree, graduationYear, yearsOfExperience,
    practiceCity, consultationLanguages, consultationTypes, licenseDocumentUrl,
    dateOfBirth, location,
  } = validatedFields.data;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userData: any = {
      uid: user.uid,
      fullName,
      email,
      role,
      createdAt: serverTimestamp(),
    };

    if (role === 'doctor') {
      userData.specialization = specialization;
      userData.hospitalAffiliation = hospitalAffiliation || "";
      userData.phone = phone;
      userData.verificationStatus = 'pending';
      if (gender) userData.gender = gender;
      if (medicalLicenseNumber) userData.medicalLicenseNumber = medicalLicenseNumber;
      if (licensingBody) userData.licensingBody = licensingBody;
      if (licenseExpiryDate) userData.licenseExpiryDate = licenseExpiryDate;
      if (medicalSchool) userData.medicalSchool = medicalSchool;
      if (degree) userData.degree = degree;
      if (graduationYear) userData.graduationYear = graduationYear;
      if (yearsOfExperience !== undefined) userData.yearsOfExperience = yearsOfExperience;
      if (practiceCity) userData.practiceCity = practiceCity;
      if (consultationLanguages?.length) userData.consultationLanguages = consultationLanguages;
      if (consultationTypes?.length) userData.consultationTypes = consultationTypes;
      if (licenseDocumentUrl) userData.licenseDocumentUrl = licenseDocumentUrl;
    }

    if (role === 'patient') {
      if (gender) userData.gender = gender;
      if (dateOfBirth) userData.dateOfBirth = dateOfBirth;
      if (location) userData.location = location;
      if (phone) userData.phone = phone;
    }

    await setDoc(doc(db, "users", user.uid), userData);

    return { success: true, message: "User created successfully.", role };
  } catch (error: any) {
    let errorMessage = "An unexpected error occurred.";
    if (error.code === "auth/email-already-in-use") {
      errorMessage = "This email address is already in use.";
    }
    return { success: false, message: errorMessage };
  }
}
