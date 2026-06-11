import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ScrollReveal from "@/components/ui/scroll-reveal";
import {
  ArrowRight,
  HeartPulse,
  Mail,
  MessageSquare,
  Phone,
  Stethoscope,
  Brain,
  CalendarCheck,
  FileText,
  ShieldCheck,
  Star,
  Users,
  Clock,
  Activity,
  CheckCircle,
  Pill,
  Newspaper,
  BadgeCheck,
  Zap,
  Globe,
  TrendingUp,
  Award,
  Laptop,
  Eye,
  Baby,
  Heart,
  Microscope,
  Wind,
  Bot,
  ScanLine,
  UserPlus,
  Video,
  RefreshCw,
  BarChart3,
  LayoutDashboard,
  CalendarDays,
  MapPin,
  Building2,
  Wifi,
  Lock,
  FileCheck,
  AlertTriangle,
  Thermometer,
  BookOpen,
  CalendarRange,
  Navigation,
  Smartphone,
  Download,
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// --- Image lookups ---
const heroImage        = PlaceHolderImages.find((img) => img.id === "hero-background");
const aboutImage       = PlaceHolderImages.find((img) => img.id === "doctor-smiling");
const doctor2Image     = PlaceHolderImages.find((img) => img.id === "doctor-2");
const doctor3Image     = PlaceHolderImages.find((img) => img.id === "doctor-3");
const avatar1          = PlaceHolderImages.find((img) => img.id === "avatar-1");
const avatar2          = PlaceHolderImages.find((img) => img.id === "avatar-2");
const avatar3          = PlaceHolderImages.find((img) => img.id === "avatar-3");
const providerHeroImage= PlaceHolderImages.find((img) => img.id === "provider-hero");
const ruralImage       = PlaceHolderImages.find((img) => img.id === "rural-cameroon");
const emergencyBgImage = PlaceHolderImages.find((img) => img.id === "emergency-bg");

// --- Section 2: Stats ---
const stats = [
  { icon: Users,      value: "500+",  label: "Certified Doctors"      },
  { icon: HeartPulse, value: "15K+",  label: "Patients Served"        },
  { icon: Activity,   value: "98%",   label: "Satisfaction Rate"      },
  { icon: Clock,      value: "24/7",  label: "AI Support Available"   },
];

// --- Section 3: Why Choose CamerDoc? ---
const whyChooseReasons = [
  { icon: Clock,      title: "No Waiting Rooms",      description: "Access a certified doctor in minutes from your phone — no travel, no queues, no delays.",                             color: "bg-blue-50 text-blue-600"   },
  { icon: Globe,      title: "Available Nationwide",  description: "Whether you're in Douala, a rural village, or anywhere across Cameroon's 10 regions.",                              color: "bg-green-50 text-green-600"  },
  { icon: Zap,        title: "AI-Assisted Triage",    description: "Our AI pre-screens your symptoms before connecting you to the right specialist instantly.",                         color: "bg-yellow-50 text-yellow-600"},
  { icon: Award,      title: "Verified Specialists",  description: "Every doctor undergoes a rigorous verification process — credentials, licences, and experience.",                  color: "bg-purple-50 text-purple-600"},
  { icon: TrendingUp, title: "Affordable Healthcare", description: "Transparent consultation fees with no hidden costs. Quality care that respects your budget.",                      color: "bg-orange-50 text-orange-600"},
  { icon: Laptop,     title: "Works on Any Device",   description: "Optimised for mobile, tablet, and desktop — consult from wherever you are most comfortable.",                     color: "bg-teal-50 text-teal-600"   },
];

// --- Section 5: Medical Specialties ---
const specialties = [
  { icon: Stethoscope, name: "General Practitioner", description: "Primary care for all ages",      color: "bg-blue-100 text-blue-700"   },
  { icon: Heart,       name: "Cardiologist",         description: "Heart & cardiovascular health",  color: "bg-red-100 text-red-700"     },
  { icon: Baby,        name: "Pediatrician",         description: "Care for infants and children",  color: "bg-pink-100 text-pink-700"   },
  { icon: Eye,         name: "Dermatologist",        description: "Skin, hair & nail conditions",   color: "bg-amber-100 text-amber-700" },
  { icon: Activity,    name: "Gynecologist",         description: "Women's reproductive health",    color: "bg-rose-100 text-rose-700"   },
  { icon: Brain,       name: "Psychiatrist",         description: "Mental health & wellbeing",      color: "bg-violet-100 text-violet-700"},
  { icon: Microscope,  name: "Neurologist",          description: "Brain & nervous system",         color: "bg-indigo-100 text-indigo-700"},
  { icon: Wind,        name: "Ophthalmologist",      description: "Eye health & vision",            color: "bg-cyan-100 text-cyan-700"   },
];

// --- Section 6: Features ---
const features = [
  { icon: Brain,        title: "AI Symptom Checker",        description: "Get instant AI-powered analysis of your symptoms with built-in emergency detection — so you always know when to seek urgent care.",                          href: "/symptom-checker", color: "bg-blue-50 text-blue-600"    },
  { icon: CalendarCheck,title: "Book Appointments",         description: "Browse certified doctors by specialty and book consultations at a time that suits you — all from your dashboard.",                                            href: "/login",           color: "bg-green-50 text-green-600"  },
  { icon: Pill,         title: "Prescription Interpreter",  description: "Instantly decode your prescriptions. Our AI explains medications, dosages, and interactions in plain, easy-to-understand language.",                          href: "/login",           color: "bg-purple-50 text-purple-600"},
  { icon: MessageSquare,title: "AI Health Assistant",       description: "Chat anytime with our intelligent health assistant — get reliable guidance, wellness tips, and answers to your health questions.",                            href: "/login",           color: "bg-orange-50 text-orange-600"},
  { icon: Newspaper,    title: "Medical News & Updates",    description: "Stay informed with curated health news, medical breakthroughs, and wellness articles tailored to your health interests.",                                     href: "/login",           color: "bg-teal-50 text-teal-600"   },
  { icon: ShieldCheck,  title: "Secure & Private",          description: "Your medical data is protected with industry-standard encryption and strict privacy protocols — always safe, always yours.",                                  href: "#",                color: "bg-red-50 text-red-600"     },
];

// --- Section 7: AI Tools ---
const aiTools = [
  {
    icon: Bot,          title: "AI Symptom Checker",       subtitle: "Instant triage powered by Gemini AI",
    description: "Describe your symptoms in plain language. The AI identifies potential causes and flags life-threatening emergencies immediately.",
    features: ["Natural language symptom input", "Emergency detection with visual alert", "Potential causes ranked by likelihood", "Recommended specialist type"],
    imageId: "ai-symptom-screen",      href: "/symptom-checker",
    borderColor: "border-blue-200",   bgColor: "bg-blue-50/50",   badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    icon: MessageSquare,title: "AI Health Assistant",      subtitle: "24/7 conversational guidance",
    description: "Ask anything health-related. Your personal AI assistant explains medical terms, answers wellness questions, and provides evidence-based guidance.",
    features: ["Conversational chat interface", "Medical term explanations", "Wellness tips personalised to you", "Available 24/7 — never offline"],
    imageId: "ai-chatbot-screen",      href: "/login",
    borderColor: "border-green-200",  bgColor: "bg-green-50/50",  badgeColor: "bg-green-100 text-green-700",
  },
  {
    icon: ScanLine,     title: "Prescription Interpreter", subtitle: "Decode prescriptions instantly",
    description: "Take a photo or type in your prescription. Our AI breaks down every medication — name, dosage, frequency, side effects, and drug interactions.",
    features: ["Photo OCR or manual text input", "Medication name & dosage explained", "Side effects & interaction warnings", "Plain-language patient summary"],
    imageId: "ai-prescription-screen", href: "/login",
    borderColor: "border-purple-200", bgColor: "bg-purple-50/50", badgeColor: "bg-purple-100 text-purple-700",
  },
];

// --- Section 8: How It Works ---
const howItWorksSteps = [
  { icon: HeartPulse,   step: "01", title: "Check Your Symptoms",   description: "Use our AI symptom checker to get an initial assessment of your health. Our system flags emergencies and guides you on next steps."                          },
  { icon: CalendarCheck,step: "02", title: "Book a Consultation",   description: "Browse doctors by specialty, read profiles, and schedule a consultation at a convenient time — directly from your dashboard."                                    },
  { icon: Stethoscope,  step: "03", title: "Get Expert Care",       description: "Receive a professional diagnosis, treatment plan, and digital prescriptions from a certified doctor — all from your home."                                        },
];

// --- Section 9: Patient Journey ---
const patientJourneySteps = [
  { step: "01", icon: UserPlus,     title: "Create Your Free Account",   description: "Sign up in under 2 minutes as a Patient. No credit card required. Verify your email and your profile is instantly secured.",                          detail: "Your data is encrypted from the moment you sign up.", side: "left"  },
  { step: "02", icon: Bot,          title: "Run an AI Symptom Check",    description: "Describe what you're feeling. The AI analyses your symptoms, flags emergencies, and recommends which specialist you need.",                             detail: "Powered by Gemini AI — results in under 10 seconds.",  side: "right" },
  { step: "03", icon: Stethoscope,  title: "Find Your Doctor",           description: "Browse verified doctors filtered by specialty, availability, location, and patient ratings. Read full profiles before deciding.",                        detail: "All 8 specialties available across major Cameroonian cities.", side: "left" },
  { step: "04", icon: CalendarCheck,title: "Book an Appointment",        description: "Select a convenient 30-minute slot from your doctor's schedule. Receive instant email confirmation and in-app notification.",                           detail: "Reschedule or cancel anytime, up to 2 hours before.",  side: "right" },
  { step: "05", icon: Video,        title: "Attend Your Consultation",   description: "Connect with your doctor at the scheduled time. Discuss symptoms, receive a professional diagnosis, and get your treatment plan.",                      detail: "Secure, private consultation with full medical notes.",  side: "left"  },
  { step: "06", icon: RefreshCw,    title: "Follow-Up & Health Records", description: "Receive digital prescriptions, view consultation history, access your health records, and book follow-ups — all from your dashboard.",                 detail: "Your health records are yours forever — always accessible.", side: "right" },
];

// --- Section 10: Featured Doctors ---
const featuredDoctors = [
  { name: "Dr. Emmanuel Tchamba", specialty: "General Practitioner", experience: "12 years experience", image: aboutImage,   rating: 4.9, reviews: 245 },
  { name: "Dr. Celine Fouda",     specialty: "Cardiologist",         experience: "8 years experience",  image: doctor2Image, rating: 4.8, reviews: 189 },
  { name: "Dr. Samuel Nkeng",     specialty: "Pediatrician",         experience: "15 years experience", image: doctor3Image, rating: 4.9, reviews: 312 },
];

// --- Section 11: For Healthcare Providers ---
const providerFeatures = [
  { icon: LayoutDashboard, text: "Full analytics dashboard — patient stats, consultation history, and earnings at a glance"                  },
  { icon: CalendarDays,    text: "Flexible availability scheduling — set your own working hours with 30-minute appointment slots"           },
  { icon: Users,           text: "Manage all your patients from one place — records, notes, prescriptions, and contact info"               },
  { icon: MessageSquare,   text: "Secure in-app messaging with patients between and outside of appointments"                               },
  { icon: BadgeCheck,      text: "Verified doctor badge — your credentials are visible to all patients browsing the platform"             },
  { icon: TrendingUp,      text: "Grow your practice — reach patients across all regions of Cameroon digitally"                            },
];

// --- Section 12: Testimonials ---
const testimonials = [
  { name: "Marie Ngono",     location: "Yaoundé, Cameroon",   avatar: avatar1, rating: 5, text: "CamerDoc saved me hours of travelling to a clinic. The AI symptom checker flagged my issue immediately, and I had a specialist consultation the same day. Truly outstanding!"                                },
  { name: "Jean-Paul Kamga", location: "Bafoussam, Cameroon", avatar: avatar3, rating: 5, text: "As someone living in a rural area, quality healthcare was hard to access. CamerDoc changed everything — I now consult with specialists right from my phone. Life-changing."                                 },
  { name: "Amina Bello",     location: "Douala, Cameroon",    avatar: avatar2, rating: 5, text: "The prescription interpreter is incredible. I finally understand my medications properly. The doctors are professional and the whole experience is smooth and reassuring."                                   },
];

// --- Section 13: Our Impact ---
const impactStats = [
  { icon: Users,        value: "15,000+",  label: "Patients Served",       sub: "across Cameroon"                    },
  { icon: Stethoscope,  value: "500+",     label: "Certified Doctors",     sub: "verified & active"                  },
  { icon: CalendarCheck,value: "42,000+",  label: "Appointments Booked",   sub: "since launch"                       },
  { icon: Activity,     value: "98%",      label: "Patient Satisfaction",  sub: "from post-consultation surveys"     },
  { icon: Brain,        value: "120,000+", label: "AI Symptom Checks",     sub: "completed successfully"             },
  { icon: Clock,        value: "< 5 min",  label: "Average Wait Time",     sub: "to connect with a doctor"           },
];
const regionalData = [
  { city: "Douala",    region: "Littoral",   percentage: 38, users: "5,700+" },
  { city: "Yaoundé",  region: "Centre",     percentage: 31, users: "4,650+" },
  { city: "Bafoussam",region: "West",       percentage: 12, users: "1,800+" },
  { city: "Bamenda",  region: "Northwest",  percentage:  8, users: "1,200+" },
  { city: "Garoua",   region: "North",      percentage:  5, users: "750+"   },
  { city: "Maroua",   region: "Far North",  percentage:  4, users: "600+"   },
  { city: "Limbe",    region: "Southwest",  percentage:  2, users: "300+"   },
];

// --- Section 14: FAQ ---
const faqs = [
  { question: "Is the AI Symptom Checker a replacement for a doctor?",    answer: "No, the AI Symptom Checker is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider for any medical condition."                                                                        },
  { question: "How do I book an appointment?",                            answer: "After signing up as a patient, you can browse available doctors and schedule an appointment through your dashboard. You will receive a confirmation and can connect with your doctor at the scheduled time."                                                                                                                     },
  { question: "Is my personal data secure?",                              answer: "Yes, we take data privacy and security very seriously. We use industry-standard AES-256 encryption and strict security protocols to protect your personal and medical information. Please review our Privacy Policy for full details."                                                                                          },
  { question: "What kind of doctors are on the platform?",                answer: "We have a wide range of board-certified doctors, including general practitioners and specialists in cardiology, pediatrics, dermatology, psychiatry, neurology, and more. All doctors are thoroughly vetted to ensure they meet our high standards."                                                                          },
  { question: "Can I use CamerDoc if I live in a rural area?",            answer: "Absolutely. CamerDoc is designed to bridge the healthcare gap for people in all areas of Cameroon. As long as you have a smartphone and an internet connection, you can access all our services from anywhere."                                                                                                               },
  { question: "How does the Prescription Interpreter work?",              answer: "Simply take a photo of your prescription or type in the medication details, and our AI will break down each medicine — explaining what it does, how to take it, possible side effects, and any important warnings."                                                                                                          },
];

// --- Section 15: Trust & Security ---
const trustPillars = [
  { icon: Lock,       title: "AES-256 Encryption",         description: "All patient data — records, chats, prescriptions — encrypted at rest and in transit using industry-standard AES-256.",                         color: "bg-blue-50 text-blue-600"   },
  { icon: BadgeCheck, title: "Verified Doctors Only",      description: "Every doctor is credential-checked before joining. Licences, specialties, and professional history verified — no exceptions.",                 color: "bg-green-50 text-green-600"  },
  { icon: BarChart3,  title: "24/7 Uptime Monitoring",     description: "Servers monitored around the clock with automatic failover and daily backups. 99.9% uptime SLA so care is always available.",                  color: "bg-purple-50 text-purple-600"},
  { icon: FileCheck,  title: "Data Privacy & GDPR",        description: "You own your data. Export, update, or delete it anytime from your patient dashboard. Full transparency, always.",                              color: "bg-orange-50 text-orange-600"},
];

// --- Section 16: Emergency Ready ---
const emergencySymptoms = [
  { icon: HeartPulse,    text: "Chest pain or tightness"                              },
  { icon: Brain,         text: "Sudden severe headache"                               },
  { icon: Thermometer,   text: "High fever above 39.5°C"                             },
  { icon: Activity,      text: "Difficulty breathing"                                 },
  { icon: AlertTriangle, text: "Signs of stroke — face drooping, slurred speech"     },
  { icon: Pill,          text: "Suspected medication overdose"                        },
  { icon: Baby,          text: "Seizures or loss of consciousness"                   },
  { icon: Zap,           text: "Severe allergic reaction (anaphylaxis)"              },
];

// --- Section 18: Serving All of Cameroon ---
const cameroonCities = [
  { name: "Douala",    region: "Littoral Region",         doctors: "180+", icon: Building2, isHub: true  },
  { name: "Yaoundé",  region: "Centre Region — Capital", doctors: "150+", icon: Building2, isHub: true  },
  { name: "Bafoussam",region: "West Region",             doctors: "45+",  icon: MapPin,    isHub: false },
  { name: "Bamenda",  region: "Northwest Region",        doctors: "38+",  icon: MapPin,    isHub: false },
  { name: "Garoua",   region: "North Region",            doctors: "30+",  icon: MapPin,    isHub: false },
  { name: "Maroua",   region: "Far North Region",        doctors: "25+",  icon: MapPin,    isHub: false },
  { name: "Limbe",    region: "Southwest Region",        doctors: "22+",  icon: MapPin,    isHub: false },
];
const coverageStats = [
  { icon: Wifi,    value: "10 Regions",   label: "All regions of Cameroon"        },
  { icon: Globe,   value: "7 Cities",     label: "Major cities with active doctors"},
  { icon: Users,   value: "Rural Access", label: "Mobile-first, low bandwidth"    },
  { icon: Clock,   value: "24/7",         label: "AI available anytime"           },
];

// --- Section 19: Health News & Tips ---
const healthArticles = [
  { category: "Nutrition",         categoryColor: "bg-green-100 text-green-700",  title: "5 Foods That Naturally Lower Blood Pressure",               excerpt: "High blood pressure affects millions of Cameroonians. Discover which everyday foods — from plantains to leafy greens — can help manage hypertension naturally.",                                          date: "May 28, 2026", readTime: "4 min read", imageId: "news-article-1" },
  { category: "Mental Health",     categoryColor: "bg-purple-100 text-purple-700",title: "Recognising the Signs of Burnout Before It's Too Late",     excerpt: "Burnout is classified by the WHO as an occupational phenomenon. Learn the early warning signs and practical steps to recover your energy and mental wellbeing.",                                             date: "May 21, 2026", readTime: "6 min read", imageId: "news-article-2" },
  { category: "Children's Health", categoryColor: "bg-blue-100 text-blue-700",    title: "Vaccination Schedule Every Cameroonian Parent Should Know", excerpt: "A complete guide to the EPI vaccination schedule for children in Cameroon — what vaccines are needed, when to get them, and why they matter for your child's health.", date: "May 14, 2026", readTime: "5 min read", imageId: "news-article-3" },
];

// --- Page ---
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">

        {/* ── 1. Hero ── */}
        <section id="home" className="relative h-[90vh] min-h-[650px] flex items-center text-white">
          {heroImage && (
            <Image src={heroImage.imageUrl} alt={heroImage.description} fill className="object-cover" priority data-ai-hint={heroImage.imageHint} />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
          <div className="relative container mx-auto px-4 z-10">
            <div className="max-w-3xl">
              <Badge className="mb-4 bg-primary/20 text-white border border-white/30 text-sm px-3 py-1 animate-hero-1">
                <BadgeCheck className="w-4 h-4 mr-1" /> Trusted Telemedicine Platform
              </Badge>
              <h1 className="font-headline text-4xl md:text-6xl font-bold !leading-tight animate-hero-2">
                Quality Healthcare,<br />
                <span className="text-primary">One Click Away.</span>
              </h1>
              <p className="mt-5 text-lg md:text-xl max-w-2xl text-white/90 leading-relaxed animate-hero-3">
                CamerDoc connects patients across Cameroon with certified doctors for seamless online consultations — backed by AI-powered health insights available 24/7.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-white/80 animate-hero-4">
                <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-400" /> AI Symptom Analysis</span>
                <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-400" /> Certified Doctors</span>
                <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-400" /> Secure &amp; Private</span>
              </div>
              <div className="mt-8 flex flex-wrap gap-4 animate-hero-5">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 shadow-lg">
                  <Link href="/login">Get Started Free <ArrowRight className="ml-2" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-gray-900">
                  <Link href="/symptom-checker">Check Symptoms <HeartPulse className="ml-2" /></Link>
                </Button>
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-500 text-white shadow-lg border-0">
                  <a href="/camerdoc.apk" download>
                    <Smartphone className="mr-2 h-5 w-5" />
                    Download Android App
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Stats Banner ── */}
        <section className="bg-primary py-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
              {stats.map((stat, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 100}>
                  <div className="flex flex-col items-center gap-2">
                    <stat.icon className="w-7 h-7 opacity-80" />
                    <span className="text-3xl font-bold font-headline">{stat.value}</span>
                    <span className="text-sm text-white/80">{stat.label}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. Why Choose CamerDoc? ── */}
        <section id="why-us" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto">
                <Badge variant="outline" className="text-primary border-primary mb-3">Why CamerDoc?</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">A Better Way to Get Healthcare</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  Forget long queues, expensive travel, and unpredictable wait times. CamerDoc puts certified healthcare in the palm of your hand.
                </p>
              </div>
            </ScrollReveal>
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChooseReasons.map((reason, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 100}>
                  <Card className="p-6 border hover:border-primary hover:shadow-md transition-all duration-300 h-full">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${reason.color}`}>
                      <reason.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-headline text-lg font-bold mb-2">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. About ── */}
        <section id="about" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-14 items-center">
              <ScrollReveal direction="left">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/4] max-h-[560px]">
                  {aboutImage && (
                    <Image src={aboutImage.imageUrl} alt={aboutImage.description} fill className="object-cover" data-ai-hint={aboutImage.imageHint} />
                  )}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-card/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Stethoscope className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">500+ Certified Doctors</p>
                        <p className="text-xs text-muted-foreground">Ready to consult with you today</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right">
                <div>
                  <Badge variant="outline" className="text-primary border-primary mb-3">About CamerDoc</Badge>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold leading-tight">
                    Revolutionising Healthcare Access Across Cameroon
                  </h2>
                  <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
                    We are bridging the healthcare gap between patients and doctors through technology. Our mission is to deliver convenient, reliable, and affordable medical services to everyone — regardless of location.
                  </p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    From AI-powered symptom analysis to full consultations with qualified specialists, CamerDoc empowers you to take control of your health. Whether you&apos;re in Douala, Yaoundé, Bafoussam, or a remote village — quality care is within reach.
                  </p>
                  <div className="mt-6 space-y-3">
                    {[
                      "Board-certified doctors across multiple specialties",
                      "AI tools available 24/7 — no waiting rooms",
                      "Secure, encrypted patient records and data",
                    ].map((point, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{point}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild className="mt-8">
                    <Link href="#how-it-works">See How It Works <ArrowRight className="ml-2 w-4 h-4" /></Link>
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── 5. Medical Specialties ── */}
        <section id="specialties" className="py-24 bg-primary/5">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto">
                <Badge variant="outline" className="text-primary border-primary mb-3">Specialties</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Find the Right Specialist for You</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  Browse our network of certified doctors across 8 medical specialties — from general practice to advanced neurology.
                </p>
              </div>
            </ScrollReveal>
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-5">
              {specialties.map((spec, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 80}>
                  <Link href="/login" className="group block h-full">
                    <Card className="p-6 text-center hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer h-full">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${spec.color}`}>
                        <spec.icon className="w-7 h-7" />
                      </div>
                      <h3 className="font-headline text-sm font-bold group-hover:text-primary transition-colors">{spec.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{spec.description}</p>
                    </Card>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal direction="up" delay={200} className="text-center mt-10">
              <Button asChild variant="outline" size="lg">
                <Link href="/login">Browse All Doctors <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 6. Features ── */}
        <section id="features" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto">
                <Badge variant="outline" className="text-primary border-primary mb-3">Our Services</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Everything You Need for Better Health</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  CamerDoc brings together AI technology and expert medical professionals to give you comprehensive, accessible healthcare.
                </p>
              </div>
            </ScrollReveal>
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 100} className="h-full">
                  <Link href={feature.href} className="group block h-full">
                    <Card className="h-full border hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer">
                      <CardHeader className="pb-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${feature.color}`}>
                          <feature.icon className="w-6 h-6" />
                        </div>
                        <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. AI-Powered Health Tools ── */}
        <section id="ai-tools" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto">
                <Badge variant="outline" className="text-primary border-primary mb-3">AI Technology</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Three Powerful AI Tools, One Platform</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  Backed by Google Gemini AI — our tools give you medical-grade guidance without the waiting room.
                </p>
              </div>
            </ScrollReveal>
            <div className="mt-14 grid md:grid-cols-3 gap-8">
              {aiTools.map((tool, i) => {
                const toolImage = PlaceHolderImages.find((img) => img.id === tool.imageId);
                const directions: Array<"left" | "up" | "right"> = ["left", "up", "right"];
                return (
                  <ScrollReveal key={i} direction={directions[i]} delay={i * 150} className="flex flex-col h-full">
                    <div className={`rounded-2xl border-2 p-6 flex flex-col h-full ${tool.borderColor} ${tool.bgColor}`}>
                      <div className="relative rounded-xl overflow-hidden aspect-video mb-6 bg-muted">
                        {toolImage && (
                          <Image src={toolImage.imageUrl} alt={toolImage.description} fill className="object-cover" data-ai-hint={toolImage.imageHint} />
                        )}
                      </div>
                      <div className={`inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3 ${tool.badgeColor}`}>
                        <tool.icon className="w-3.5 h-3.5" /> {tool.subtitle}
                      </div>
                      <h3 className="font-headline text-xl font-bold mb-2">{tool.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">{tool.description}</p>
                      <ul className="space-y-2 mb-6 flex-grow">
                        {tool.features.map((f, fi) => (
                          <li key={fi} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" /> {f}
                          </li>
                        ))}
                      </ul>
                      <Button asChild variant="outline" size="sm" className="w-full mt-auto">
                        <Link href={tool.href}>Try {tool.title} <ArrowRight className="ml-2 w-3.5 h-3.5" /></Link>
                      </Button>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 8. How It Works ── */}
        <section id="how-it-works" className="py-24 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal direction="up">
              <div>
                <Badge variant="outline" className="text-primary border-primary mb-3">Simple Process</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">How It Works</h2>
                <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
                  Getting medical help has never been easier. Follow these three simple steps to better health.
                </p>
              </div>
            </ScrollReveal>
            <div className="mt-14 grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-10 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] h-0.5 bg-primary/20" />
              {howItWorksSteps.map((step, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 150}>
                  <div className="relative flex flex-col items-center text-center group">
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300 z-10 relative">
                        <step.icon className="w-9 h-9 text-primary group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-7 h-7 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="font-headline text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal direction="up" delay={300} className="mt-12">
              <Button asChild size="lg">
                <Link href="/login">Start Now — It&apos;s Free <ArrowRight className="ml-2" /></Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Download App Banner ── */}
        <section className="py-20 bg-gradient-to-br from-green-700 via-green-600 to-primary text-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-10">
              <ScrollReveal direction="left" className="flex-1">
                <Badge className="mb-4 bg-white/20 text-white border-white/30 px-3 py-1">
                  <Smartphone className="w-3.5 h-3.5 mr-1.5" /> Now Available
                </Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold mb-3">
                  Get CamerDoc on Android
                </h2>
                <p className="text-white/85 text-lg max-w-xl leading-relaxed">
                  Take your healthcare everywhere. The CamerDoc Android app puts certified doctors, AI symptom checks, and your health records in your pocket.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                  <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-300" /> Free to download</span>
                  <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-300" /> No account needed to try</span>
                  <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-300" /> Android 5.0+</span>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right" className="flex flex-col items-center gap-4 shrink-0">
                <div className="w-24 h-24 bg-white/15 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <Smartphone className="w-12 h-12 text-white" />
                </div>
                <a
                  href="/camerdoc.apk"
                  download="camerdoc.apk"
                  className="inline-flex items-center gap-3 bg-white text-green-700 font-bold px-8 py-4 rounded-2xl shadow-xl hover:bg-green-50 transition-colors text-base"
                >
                  <Download className="w-5 h-5" />
                  Download APK
                </a>
                <p className="text-xs text-white/60 text-center">
                  Direct APK download · Enable &quot;Install unknown apps&quot; in settings
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── 9. Patient Journey ── */}
        <section id="patient-journey" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <Badge variant="outline" className="text-primary border-primary mb-3">Patient Experience</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Your Complete Healthcare Journey</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  From first symptom to follow-up care — CamerDoc walks with you every step of the way.
                </p>
              </div>
            </ScrollReveal>
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-primary/20 hidden md:block" />
              <div className="space-y-10">
                {patientJourneySteps.map((step, i) => (
                  <ScrollReveal key={i} direction={step.side === "left" ? "left" : "right"} delay={i * 80}>
                    <div className={`flex flex-col md:flex-row gap-6 items-center ${step.side === "right" ? "md:flex-row-reverse" : ""}`}>
                      <div className="flex-1 w-full">
                        <Card className="p-6 hover:border-primary hover:shadow-md transition-all duration-300">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                              <step.icon className="w-5 h-5 text-primary" />
                            </div>
                            <span className="text-xs font-bold text-primary uppercase tracking-wider">Step {step.step}</span>
                          </div>
                          <h3 className="font-headline text-lg font-bold mb-2">{step.title}</h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                          <p className="text-xs text-primary/80 mt-3 italic">{step.detail}</p>
                        </Card>
                      </div>
                      <div className="relative z-10 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 hidden md:flex shadow-md">
                        {step.step}
                      </div>
                      <div className="flex-1 hidden md:block" />
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
            <ScrollReveal direction="up" delay={200} className="text-center mt-12">
              <Button asChild size="lg">
                <Link href="/signup/patient">Start Your Journey — It&apos;s Free <ArrowRight className="ml-2" /></Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 10. Featured Doctors ── */}
        <section id="doctors" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto">
                <Badge variant="outline" className="text-primary border-primary mb-3">Our Doctors</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Featured Specialists</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  Every doctor on CamerDoc is board-certified, thoroughly vetted, and committed to delivering the highest quality of care.
                </p>
              </div>
            </ScrollReveal>
            <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {featuredDoctors.map((doctor, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 150}>
                  <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                    <div className="relative h-64 overflow-hidden">
                      {doctor.image && (
                        <Image src={doctor.image.imageUrl} alt={doctor.image.description} fill className="object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint={doctor.image.imageHint} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <Badge className="bg-primary text-white text-xs">{doctor.specialty}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-headline text-lg font-bold">{doctor.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{doctor.experience}</p>
                      <div className="flex items-center gap-2 mt-3">
                        <div className="flex">
                          {[...Array(5)].map((_, si) => (
                            <Star key={si} className={`w-4 h-4 ${si < Math.floor(doctor.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
                          ))}
                        </div>
                        <span className="text-sm font-medium">{doctor.rating}</span>
                        <span className="text-xs text-muted-foreground">({doctor.reviews} reviews)</span>
                      </div>
                      <Button asChild variant="outline" size="sm" className="w-full mt-4">
                        <Link href="/login">Book Appointment</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal direction="up" delay={200} className="text-center mt-10">
              <Button asChild variant="outline" size="lg">
                <Link href="/login">View All Doctors <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 11. For Healthcare Providers ── */}
        <section id="for-doctors" className="py-24 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-14 items-center">
              <ScrollReveal direction="left">
                <div>
                  <Badge variant="outline" className="text-primary border-primary mb-3">For Doctors</Badge>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold leading-tight">
                    Grow Your Practice. Reach More Patients.
                  </h2>
                  <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
                    Join 500+ certified doctors already using CamerDoc to expand their reach, manage appointments digitally, and deliver quality care beyond clinic walls.
                  </p>
                  <div className="mt-8 space-y-4">
                    {providerFeatures.map((f, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <f.icon className="w-4 h-4 text-primary" />
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed pt-1">{f.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Button asChild size="lg">
                      <Link href="/signup/doctor">Join as a Doctor <ArrowRight className="ml-2" /></Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link href="#contact">Learn More</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                  {providerHeroImage && (
                    <Image src={providerHeroImage.imageUrl} alt={providerHeroImage.description} fill className="object-cover" data-ai-hint={providerHeroImage.imageHint} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-card/90 backdrop-blur rounded-xl p-3 shadow-lg">
                    <p className="text-2xl font-bold text-primary font-headline">500+</p>
                    <p className="text-xs text-muted-foreground">Doctors Onboarded</p>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-card/90 backdrop-blur rounded-xl p-3 shadow-lg">
                    <p className="text-2xl font-bold text-primary font-headline">15K+</p>
                    <p className="text-xs text-muted-foreground">Patients Reached</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── 12. Testimonials ── */}
        <section id="testimonials" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto">
                <Badge variant="outline" className="text-primary border-primary mb-3">Patient Stories</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">What Our Patients Say</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  Thousands of Cameroonians trust CamerDoc for their healthcare needs. Here&apos;s what some of them have to say.
                </p>
              </div>
            </ScrollReveal>
            <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 150}>
                  <Card className="p-6 border hover:shadow-md transition-shadow duration-300 h-full">
                    <div className="flex mb-4">
                      {[...Array(t.rating)].map((_, si) => (
                        <Star key={si} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                    <div className="flex items-center gap-3 mt-6 pt-4 border-t">
                      <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0">
                        {t.avatar && (
                          <Image src={t.avatar.imageUrl} alt={t.avatar.description} fill className="object-cover" data-ai-hint={t.avatar.imageHint} />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.location}</p>
                      </div>
                    </div>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 13. Our Impact Across Cameroon ── */}
        <section id="impact" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <Badge variant="outline" className="text-primary border-primary mb-3">Our Impact</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Transforming Healthcare Across Cameroon</h2>
                <p className="mt-4 text-muted-foreground text-lg">Real numbers, real people, real impact — across all regions of Cameroon.</p>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
              {impactStats.map((stat, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 80}>
                  <Card className="p-6 text-center hover:border-primary hover:shadow-md transition-all duration-300 h-full">
                    <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <p className="font-headline text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="font-semibold text-sm mt-1">{stat.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{stat.sub}</p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal direction="up" className="max-w-2xl mx-auto">
              <div>
                <h3 className="font-headline text-xl font-bold mb-6 text-center">Regional User Distribution</h3>
                <div className="space-y-5">
                  {regionalData.map((row, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-1.5">
                        <div>
                          <span className="font-semibold text-sm">{row.city}</span>
                          <span className="text-xs text-muted-foreground ml-2">{row.region}</span>
                        </div>
                        <span className="text-sm font-medium text-primary">{row.users} users</span>
                      </div>
                      <div className="relative h-2.5 w-full bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${row.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 14. FAQ ── */}
        <section id="faq" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal direction="up">
                <div className="text-center mb-14">
                  <Badge variant="outline" className="text-primary border-primary mb-3">FAQs</Badge>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
                  <p className="mt-4 text-muted-foreground text-lg">
                    Everything you need to know about CamerDoc. Can&apos;t find the answer? Reach out to our support team.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={150}>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`}>
                      <AccordionTrigger className="text-lg font-semibold text-left hover:text-primary">{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-base text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── 15. Trust & Data Security ── */}
        <section id="security" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <Badge variant="outline" className="text-primary border-primary mb-3">Security &amp; Trust</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Your Health Data is Safe With Us</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  We built CamerDoc on a foundation of security, transparency, and trust — because healthcare is personal.
                </p>
              </div>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trustPillars.map((pillar, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 100}>
                  <Card className="p-6 text-center border hover:border-primary hover:shadow-md transition-all duration-300 h-full">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${pillar.color}`}>
                      <pillar.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-headline text-base font-bold mb-2">{pillar.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{pillar.description}</p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 16. Emergency Ready ── */}
        <section id="emergency" className="py-24 bg-slate-900 relative overflow-hidden">
          {emergencyBgImage && (
            <Image src={emergencyBgImage.imageUrl} alt={emergencyBgImage.description} fill className="object-cover opacity-10" data-ai-hint={emergencyBgImage.imageHint} />
          )}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative container mx-auto px-4 text-white">
            <ScrollReveal direction="up">
              <div className="max-w-4xl mx-auto text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/40 text-red-400 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
                  <AlertTriangle className="w-4 h-4" /> Emergency Detection Active
                </div>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-white">
                  When It&apos;s Urgent — Our AI Knows
                </h2>
                <p className="mt-4 text-slate-300 text-lg max-w-2xl mx-auto">
                  Our AI Symptom Checker is trained to detect emergency conditions. If you describe any of the symptoms below, it will immediately flag the situation and direct you to call emergency services.
                </p>
              </div>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
              {emergencySymptoms.map((symptom, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 80}>
                  <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4 h-full">
                    <symptom.icon className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-200 leading-snug">{symptom.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal direction="up" delay={200} className="text-center">
              <p className="text-slate-400 text-sm mb-4">Not sure if it&apos;s an emergency? Let the AI decide.</p>
              <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/30">
                <Link href="/symptom-checker">Check Your Symptoms Now <HeartPulse className="ml-2" /></Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 17. CTA Banner ── */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal direction="up">
              <div>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Take Control of Your Health?</h2>
                <p className="mt-4 text-white/85 text-lg max-w-2xl mx-auto">
                  Join thousands of Cameroonians who access quality healthcare from home. Sign up free today — no waiting rooms, no travel, no hassle.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold shadow-lg">
                    <Link href="/signup/patient">Sign Up as Patient <ArrowRight className="ml-2" /></Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                    <Link href="/signup/doctor">Join as a Doctor</Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 18. Serving All of Cameroon ── */}
        <section id="coverage" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <Badge variant="outline" className="text-primary border-primary mb-3">Coverage</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Healthcare for All 10 Regions of Cameroon</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  From the coastal city of Douala to the far north of Maroua — CamerDoc is committed to making healthcare accessible everywhere, with a mobile-first design that works on any connection speed.
                </p>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-14">
              {coverageStats.map((stat, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 100}>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <p className="font-headline text-lg font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
              {cameroonCities.map((city, i) => (
                <ScrollReveal key={i} direction="up" delay={i * 80}>
                  <Card className={`p-5 hover:border-primary hover:shadow-md transition-all duration-300 h-full ${city.isHub ? "border-primary/40 bg-primary/5" : ""}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <city.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-headline text-base font-bold">{city.name}</h3>
                          {city.isHub && <Badge className="text-[10px] px-1.5 py-0 h-4">Hub</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{city.region}</p>
                        <p className="text-sm font-semibold text-primary mt-1">{city.doctors} doctors</p>
                      </div>
                    </div>
                  </Card>
                </ScrollReveal>
              ))}
              <ScrollReveal direction="up" delay={cameroonCities.length * 80} className="h-full">
                <Card className="p-5 border-dashed border-2 flex flex-col items-center justify-center text-center gap-2 min-h-[100px] h-full">
                  <Navigation className="w-6 h-6 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground leading-snug">+ All rural areas via mobile access</p>
                </Card>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="up">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/5]">
                {ruralImage && (
                  <Image src={ruralImage.imageUrl} alt={ruralImage.description} fill className="object-cover" data-ai-hint={ruralImage.imageHint} />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60" />
                <div className="relative p-8 md:p-12 text-white max-w-2xl">
                  <h3 className="font-headline text-2xl font-bold mb-3">Committed to Rural Access</h3>
                  <p className="text-white/90 leading-relaxed">
                    CamerDoc is built mobile-first, optimised for slower connections, and designed for users who may be accessing healthcare digitally for the first time. No patient left behind.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 19. Health News & Tips ── */}
        <section id="news" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
                <div>
                  <Badge variant="outline" className="text-primary border-primary mb-3">Health Blog</Badge>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold">Health News &amp; Expert Tips</h2>
                  <p className="mt-3 text-muted-foreground text-lg max-w-xl">Stay informed with the latest health insights from our medical team.</p>
                </div>
                <Button asChild variant="outline" className="flex-shrink-0">
                  <Link href="/login">View All Articles <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
              {healthArticles.map((article, i) => {
                const articleImage = PlaceHolderImages.find((img) => img.id === article.imageId);
                return (
                  <ScrollReveal key={i} direction="up" delay={i * 150} className="h-full">
                    <Link href="/login" className="group block h-full">
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                        <div className="relative h-48 overflow-hidden bg-muted flex-shrink-0">
                          {articleImage && (
                            <Image src={articleImage.imageUrl} alt={articleImage.description} fill className="object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint={articleImage.imageHint} />
                          )}
                        </div>
                        <CardContent className="p-5 flex flex-col flex-grow">
                          <div className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-3 w-fit ${article.categoryColor}`}>
                            {article.category}
                          </div>
                          <h3 className="font-headline text-lg font-bold leading-snug group-hover:text-primary transition-colors mb-2">
                            {article.title}
                          </h3>
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-grow">{article.excerpt}</p>
                          <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><CalendarRange className="w-3.5 h-3.5" />{article.date}</span>
                            <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{article.readTime}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── App Download CTA ── */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center text-white">
            <ScrollReveal direction="up">
              <Smartphone className="w-10 h-10 mx-auto mb-4 opacity-80" />
              <h2 className="font-headline text-2xl md:text-3xl font-bold mb-2">
                Healthcare in Your Pocket
              </h2>
              <p className="text-white/80 mb-8 max-w-xl mx-auto">
                The CamerDoc Android app is free, lightweight, and works on any Android phone. Download it now and consult a doctor wherever you are.
              </p>
              <a
                href="/camerdoc.apk"
                download="camerdoc.apk"
                className="inline-flex items-center gap-3 bg-white text-primary font-bold px-10 py-4 rounded-2xl shadow-xl hover:bg-primary/10 hover:text-white border-2 border-white transition-colors text-lg"
              >
                <Download className="w-5 h-5" />
                Download for Android — Free
              </a>
              <p className="mt-4 text-xs text-white/50">APK · Android 5.0+ · ~10 MB</p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 20. Contact ── */}
        <section id="contact" className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <ScrollReveal direction="up">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <Badge variant="outline" className="text-primary border-primary mb-3">Contact Us</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Get in Touch</h2>
                <p className="mt-4 text-muted-foreground text-lg">
                  Have questions or need support? Our team is here to help you every step of the way.
                </p>
              </div>
            </ScrollReveal>
            <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
              <ScrollReveal direction="left">
                <Card className="shadow-md">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">Send a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <Input placeholder="Your Full Name" />
                      <Input type="email" placeholder="Your Email Address" />
                      <Input placeholder="Subject" />
                      <Textarea placeholder="Your Message" className="min-h-[120px]" />
                      <Button type="submit" className="w-full">
                        Send Message <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </ScrollReveal>
              <ScrollReveal direction="right">
                <div className="flex flex-col justify-between gap-4 h-full">
                  <div>
                    <h3 className="font-headline text-xl font-bold mb-2">We&apos;re Here for You</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Whether you have a question about our services, need technical support, or want to partner with us — we&apos;d love to hear from you. Our support team typically responds within 24 hours.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <Card className="flex items-center p-5 gap-4 hover:border-primary transition-colors">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Email Support</h3>
                        <a href="mailto:support@camerdoc.com" className="text-muted-foreground hover:text-primary transition-colors text-sm">support@camerdoc.com</a>
                      </div>
                    </Card>
                    <Card className="flex items-center p-5 gap-4 hover:border-primary transition-colors">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Phone Support</h3>
                        <a href="tel:+237600000000" className="text-muted-foreground hover:text-primary transition-colors text-sm">+237 600 000 000</a>
                      </div>
                    </Card>
                    <Card className="flex items-center p-5 gap-4 hover:border-primary transition-colors">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <HeartPulse className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Emergency</h3>
                        <p className="text-muted-foreground text-sm">Use our AI checker for urgent guidance or call emergency services.</p>
                      </div>
                    </Card>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
