
'use client';

import DashboardLayout from "@/components/layout/DashboardLayout";
import { ChatInterface } from "./ChatInterface";
import type { NavItem } from "@/types";
import {
  Calendar,
  HeartPulse,
  LayoutDashboard,
  MessageSquare,
  Stethoscope,
  User,
  Newspaper,
  History,
  Pill,
  Bot
} from "lucide-react";

const navItems: NavItem[] = [
  { href: "/patient/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/patient/find-a-doctor", label: "Find a Doctor", icon: Stethoscope, match: "/patient/find-a-doctor" },
  { href: "/patient/appointments", label: "Appointments", icon: Calendar, match: "/patient/appointments" },
  { href: "/patient/health-assistant", label: "AI Assistant", icon: Bot, match: "/patient/health-assistant" },
  { href: "/patient/prescription-interpreter", label: "Prescription AI", icon: Pill, match: "/patient/prescription-interpreter" },
  { href: "/patient/activity", label: "Activity Log", icon: History, match: "/patient/activity" },
  { href: "/patient/news", label: "News & Updates", icon: Newspaper, match: "/patient/news" },
  { href: "/patient/profile", label: "Profile", icon: User, match: "/patient/profile" },
  { href: "/patient/messages", label: "Messages", icon: MessageSquare, match: "/patient/messages" },
  { href: "/symptom-checker", label: "Symptom Checker", icon: HeartPulse },
];

export default function HealthAssistantPage() {
  return (
    <DashboardLayout navItems={navItems} userName="Patient" userRole="Patient">
      <div className="container mx-auto px-0 md:px-4">
        <ChatInterface />
      </div>
    </DashboardLayout>
  );
}
