

import type { LucideIcon } from "lucide-react";
import type { Timestamp } from "firebase/firestore";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  match?: string;
};

export interface UserData {
  uid: string;
  fullName: string;
  email: string;
  role: "patient" | "doctor" | "admin";
  createdAt: any;
  phone?: string;
  gender?: string;
  // Doctor specific
  specialization?: string;
  hospitalAffiliation?: string;
  verificationStatus?: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  medicalLicenseNumber?: string;
  licensingBody?: string;
  licenseExpiryDate?: string;
  medicalSchool?: string;
  degree?: string;
  graduationYear?: number;
  yearsOfExperience?: number;
  practiceCity?: string;
  consultationLanguages?: string[];
  consultationTypes?: string[];
  licenseDocumentUrl?: string;
  // Patient specific
  dateOfBirth?: any;
  location?: string;
}

export interface Appointment {
    id: string;
    doctorId: string;
    patientId: string;
    startTime: Timestamp;
    endTime: Timestamp;
    status: 'scheduled' | 'completed' | 'cancelled';
    createdAt: Timestamp;
}

export interface Message {
    id: string;
    conversationId: string;
    senderId: string;
    receiverId: string;
    text: string;
    createdAt: number; // Use number for client-side sorting (milliseconds)
}

export interface Availability {
    id: string;
    doctorId: string;
    date: Timestamp;
    timeSlots: { startTime: string; endTime: string }[];
}

