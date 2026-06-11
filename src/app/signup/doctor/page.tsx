
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as z from "zod";
import { useForm, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { createUser } from "../actions";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Logo } from "@/components/icons/Logo";
import { Loader2, ArrowLeft, ArrowRight, FileUp, CalendarIcon } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

// ─── Reference data ─────────────────────────────────────────────────────────

const SPECIALIZATIONS = [
  "General Practice / Family Medicine",
  "Internal Medicine",
  "Pediatrics",
  "Obstetrics & Gynecology",
  "Surgery (General)",
  "Orthopedics",
  "Cardiology",
  "Dermatology",
  "Ophthalmology",
  "ENT (Ear, Nose & Throat)",
  "Neurology",
  "Psychiatry / Mental Health",
  "Radiology",
  "Anesthesiology",
  "Emergency Medicine",
  "Infectious Diseases",
  "Oncology",
  "Urology",
  "Gastroenterology",
  "Pulmonology",
];

const LICENSING_BODIES = [
  "Ordre des Médecins du Cameroun",
  "West African College of Physicians (WACP)",
  "West African College of Surgeons (WACS)",
  "Royal College of Physicians (UK)",
  "Royal College of Surgeons (UK)",
  "Collège National des Médecins (France)",
  "Medical and Dental Council of Nigeria",
  "Ghana Medical and Dental Council",
  "Other",
];

const DEGREES = [
  "MBBS",
  "MBBCh",
  "MBChB",
  "MD (Doctor of Medicine)",
  "DO (Doctor of Osteopathic Medicine)",
  "FWACP",
  "FWACS",
  "FRCP",
  "FRCS",
  "DM (Diploma in Medicine)",
  "Other",
];

const CAMEROONIAN_CITIES = [
  "Yaoundé",
  "Douala",
  "Garoua",
  "Bamenda",
  "Maroua",
  "Bafoussam",
  "Ngaoundéré",
  "Bertoua",
  "Ebolowa",
  "Kumba",
  "Buea",
  "Limbe",
  "Nkongsamba",
  "Edéa",
  "Loum",
  "Other",
];

const CONSULTATION_LANGUAGES = ["French", "English", "Fulfulde", "Ewondo", "Bassa"];
const CONSULTATION_TYPES = ["Video", "Phone", "In-Person"];

// ─── Step config ─────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, title: "Account Details",      description: "Basic personal information" },
  { id: 2, title: "Medical Credentials",  description: "License and education details" },
  { id: 3, title: "Practice Details",     description: "Where and how you consult" },
  { id: 4, title: "Documents",            description: "Upload your license certificate" },
];

// ─── Zod schema ──────────────────────────────────────────────────────────────

const formSchema = z.object({
  // Step 1
  fullName: z.string().min(2, { message: "Full name is required." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  gender: z.enum(["Male", "Female", "Other"], { required_error: "Gender is required." }),
  phone: z.string().min(9, { message: "A valid phone number is required." }),
  // Step 2
  specialization: z.string({ required_error: "Specialization is required." }),
  medicalLicenseNumber: z.string().min(3, { message: "License number is required." }),
  licensingBody: z.string({ required_error: "Licensing body is required." }),
  licenseExpiryDate: z.string({ required_error: "License expiry date is required." }),
  medicalSchool: z.string().min(3, { message: "Medical school / university is required." }),
  degree: z.string({ required_error: "Degree is required." }),
  graduationYear: z.coerce
    .number({ invalid_type_error: "Enter a valid year." })
    .min(1950, { message: "Year must be 1950 or later." })
    .max(new Date().getFullYear(), { message: "Year cannot be in the future." }),
  yearsOfExperience: z.coerce
    .number({ invalid_type_error: "Enter a valid number." })
    .min(0, { message: "Cannot be negative." })
    .max(60),
  // Step 3
  practiceCity: z.string({ required_error: "Practice city is required." }),
  hospitalAffiliation: z.string().optional(),
  consultationLanguages: z.array(z.string()).min(1, { message: "Select at least one language." }),
  consultationTypes: z.array(z.string()).min(1, { message: "Select at least one consultation type." }),
  // Step 4
  licenseDocumentUrl: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const STEP_FIELDS: Record<number, (keyof FormValues)[]> = {
  1: ["fullName", "email", "password", "gender", "phone"],
  2: ["specialization", "medicalLicenseNumber", "licensingBody", "licenseExpiryDate",
      "medicalSchool", "degree", "graduationYear", "yearsOfExperience"],
  3: ["practiceCity", "consultationLanguages", "consultationTypes"],
  4: [],
};

// ─── Step sub-components ─────────────────────────────────────────────────────

function Step1({ form }: { form: UseFormReturn<FormValues> }) {
  return (
    <>
      <FormField control={form.control} name="fullName" render={({ field }) => (
        <FormItem>
          <FormLabel>Full Name</FormLabel>
          <FormControl><Input placeholder="Dr. Jane Doe" {...field} /></FormControl>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="email" render={({ field }) => (
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl><Input type="email" placeholder="name@example.com" {...field} /></FormControl>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="password" render={({ field }) => (
        <FormItem>
          <FormLabel>Password</FormLabel>
          <FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="gender" render={({ field }) => (
        <FormItem>
          <FormLabel>Gender</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="phone" render={({ field }) => (
        <FormItem>
          <FormLabel>Phone Number</FormLabel>
          <FormControl><Input type="tel" placeholder="+237 6XX XXX XXX" {...field} /></FormControl>
          <FormMessage />
        </FormItem>
      )} />
    </>
  );
}

function Step2({ form }: { form: UseFormReturn<FormValues> }) {
  return (
    <>
      <FormField control={form.control} name="specialization" render={({ field }) => (
        <FormItem>
          <FormLabel>Specialization</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger><SelectValue placeholder="Select specialization" /></SelectTrigger>
            </FormControl>
            <SelectContent>
              {SPECIALIZATIONS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="medicalLicenseNumber" render={({ field }) => (
        <FormItem>
          <FormLabel>Medical License Number</FormLabel>
          <FormControl><Input placeholder="e.g., OMC-2024-12345" {...field} /></FormControl>
          <FormDescription className="text-xs">Your Numéro d'ordre from the Ordre des Médecins du Cameroun or equivalent.</FormDescription>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="licensingBody" render={({ field }) => (
        <FormItem>
          <FormLabel>Licensing Body</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger><SelectValue placeholder="Select licensing body" /></SelectTrigger>
            </FormControl>
            <SelectContent>
              {LICENSING_BODIES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="licenseExpiryDate" render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel>License Expiry Date</FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button variant="outline" className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                  {field.value ? format(new Date(field.value), "PPP") : <span>Pick a date</span>}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value ? new Date(field.value) : undefined}
                onSelect={(date) => field.onChange(date ? format(date, 'yyyy-MM-dd') : '')}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )} />
      <div className="grid grid-cols-2 gap-4">
        <FormField control={form.control} name="degree" render={({ field }) => (
          <FormItem>
            <FormLabel>Degree</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger><SelectValue placeholder="Select degree" /></SelectTrigger>
              </FormControl>
              <SelectContent>
                {DEGREES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="graduationYear" render={({ field }) => (
          <FormItem>
            <FormLabel>Graduation Year</FormLabel>
            <FormControl><Input type="number" placeholder="e.g., 2010" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
      </div>
      <FormField control={form.control} name="medicalSchool" render={({ field }) => (
        <FormItem>
          <FormLabel>Medical School / University</FormLabel>
          <FormControl><Input placeholder="e.g., Université de Yaoundé I" {...field} /></FormControl>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="yearsOfExperience" render={({ field }) => (
        <FormItem>
          <FormLabel>Years of Clinical Experience</FormLabel>
          <FormControl><Input type="number" placeholder="e.g., 5" {...field} /></FormControl>
          <FormMessage />
        </FormItem>
      )} />
    </>
  );
}

function Step3({ form }: { form: UseFormReturn<FormValues> }) {
  return (
    <>
      <FormField control={form.control} name="practiceCity" render={({ field }) => (
        <FormItem>
          <FormLabel>Practice City</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger><SelectValue placeholder="Select your city" /></SelectTrigger>
            </FormControl>
            <SelectContent>
              {CAMEROONIAN_CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="hospitalAffiliation" render={({ field }) => (
        <FormItem>
          <FormLabel>Hospital / Clinic Affiliation <span className="text-muted-foreground">(Optional)</span></FormLabel>
          <FormControl><Input placeholder="e.g., Hôpital Central de Yaoundé" {...field} /></FormControl>
          <FormMessage />
        </FormItem>
      )} />

      {/* Consultation Languages multi-select */}
      <FormField control={form.control} name="consultationLanguages" render={() => (
        <FormItem>
          <FormLabel>Consultation Languages</FormLabel>
          <FormDescription className="text-xs">Languages you can consult patients in.</FormDescription>
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
            {CONSULTATION_LANGUAGES.map((lang) => (
              <FormField key={lang} control={form.control} name="consultationLanguages" render={({ field }) => (
                <FormItem className="flex items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value?.includes(lang)}
                      onCheckedChange={(checked) => {
                        const current = field.value ?? [];
                        field.onChange(checked ? [...current, lang] : current.filter((v) => v !== lang));
                      }}
                    />
                  </FormControl>
                  <FormLabel className="font-normal">{lang}</FormLabel>
                </FormItem>
              )} />
            ))}
          </div>
          <FormMessage />
        </FormItem>
      )} />

      {/* Consultation Types multi-select */}
      <FormField control={form.control} name="consultationTypes" render={() => (
        <FormItem>
          <FormLabel>Consultation Types</FormLabel>
          <FormDescription className="text-xs">How you are available to consult.</FormDescription>
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
            {CONSULTATION_TYPES.map((type) => (
              <FormField key={type} control={form.control} name="consultationTypes" render={({ field }) => (
                <FormItem className="flex items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value?.includes(type)}
                      onCheckedChange={(checked) => {
                        const current = field.value ?? [];
                        field.onChange(checked ? [...current, type] : current.filter((v) => v !== type));
                      }}
                    />
                  </FormControl>
                  <FormLabel className="font-normal">{type}</FormLabel>
                </FormItem>
              )} />
            ))}
          </div>
          <FormMessage />
        </FormItem>
      )} />
    </>
  );
}

function Step4() {
  return (
    <FormItem>
      <FormLabel>License Certificate</FormLabel>
      <FormDescription>
        Upload a scan or photo of your Ordre des Médecins du Cameroun registration certificate or equivalent.
      </FormDescription>
      <FormControl>
        <Button variant="outline" className="w-full justify-start font-normal" disabled type="button">
          <FileUp className="mr-2 h-4 w-4" />
          Upload PDF or Image (Coming Soon)
        </Button>
      </FormControl>
      <p className="text-xs text-muted-foreground pt-1">
        Document upload will be enabled shortly. You can submit your application now and upload documents later from your profile.
      </p>
    </FormItem>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function DoctorSignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      phone: "",
      specialization: "",
      medicalLicenseNumber: "",
      licenseExpiryDate: "",
      medicalSchool: "",
      hospitalAffiliation: "",
      consultationLanguages: [],
      consultationTypes: [],
      licenseDocumentUrl: "",
    },
  });

  async function handleNext() {
    const valid = await form.trigger(STEP_FIELDS[currentStep]);
    if (valid) setCurrentStep((s) => s + 1);
  }

  async function onSubmit(values: FormValues) {
    const result = await createUser({ ...values, role: 'doctor' });
    if (result.success) {
      toast({
        title: "Account Created",
        description: "Your doctor account has been submitted for admin review. You'll be notified once approved.",
      });
      router.push("/doctor/dashboard");
    } else {
      toast({
        title: "Sign Up Failed",
        description: result.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  }

  const progress = (currentStep / STEPS.length) * 100;
  const step = STEPS[currentStep - 1];

  return (
    <div className="flex min-h-screen items-center justify-center p-4 py-10">
      <div className="w-full max-w-2xl">
        <Card className="w-full">
          <CardHeader className="text-center pb-4">
            <Link href="/" className="flex justify-center mb-4">
              <Logo />
            </Link>
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>Step {currentStep} of {STEPS.length}</span>
              <span>{step.title}</span>
            </div>
            <Progress value={progress} className="h-2 mb-4" />
            <CardTitle className="font-headline text-2xl">{step.title}</CardTitle>
            <CardDescription>{step.description}</CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                {currentStep === 1 && <Step1 form={form} />}
                {currentStep === 2 && <Step2 form={form} />}
                {currentStep === 3 && <Step3 form={form} />}
                {currentStep === 4 && <Step4 />}
              </form>
            </Form>
          </CardContent>

          <CardFooter className="flex justify-between pt-2">
            {currentStep === 1 ? (
              <Button variant="ghost" asChild>
                <Link href="/signup">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Role Selection
                </Link>
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setCurrentStep((s) => s - 1)}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            )}

            {currentStep < STEPS.length ? (
              <Button onClick={handleNext} type="button">
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                disabled={form.formState.isSubmitting}
                onClick={form.handleSubmit(onSubmit)}
              >
                {form.formState.isSubmitting ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Creating Account...</>
                ) : (
                  'Submit Application'
                )}
              </Button>
            )}
          </CardFooter>
        </Card>

        <p className="text-sm text-center text-muted-foreground mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
