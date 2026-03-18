import { useState, useEffect, useRef, useCallback } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Link } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import {
  ClipboardList,
  Stethoscope,
  Package,
  ShieldCheck,
  Lock,
  Clock,
  Heart,
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Users,
  MapPin,
  TrendingUp,
  Award,
  Activity,
  BadgeCheck,
  Quote,
  CalendarCheck,
  Gift,
  Phone,
  Microscope,
  BarChart3,
} from "lucide-react";
import teamPhoto from "@assets/17-Years-of-Ex_1772216242377.webp";
import drRiteshImg from "@assets/image_1772217036070.webp";
import treatmentConsultation from "@assets/treatment-consultation.webp";
import treatmentHomeVisit from "@assets/treatment-home-visit.webp";
import treatmentLabAnalysis from "@assets/treatment-lab-analysis.webp";
import proofImg1 from "@assets/image_(3)_1772104529826.webp";
import proofImg2 from "@assets/image_(7)_1772104529825.webp";
import proofImg3 from "@assets/image_(10)_1772104529825.webp";
import proofImg4 from "@assets/8103fd63-7906-4638-97ac-2f1761eb743c_1772104529826.webp";
import proofImg5 from "@assets/image_(1)_1772104529826.webp";
import proofImg7 from "@assets/image_(4)_1772104529826.webp";
import proofImg8 from "@assets/5993b2bd-7b04-44ff-b102-9ca9db9a56c5_1772104529827.webp";
import proofImg9 from "@assets/image_(12)_1772104529823.webp";
import proofImg10 from "@assets/image_(11)_1772104529824.webp";
import proofImg11 from "@assets/image_(5)_1772104529826.webp";
import proofImg12 from "@assets/image_(6)_1772104529825.webp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { VideoTestimonialsSlider } from "@/components/video-slider";
import { TreatmentTimeline } from "@/components/treatment-timeline";
import { DiagnosticCaseCard } from "@/components/diagnostic-case-cards";
import { InteractiveMicroscopicDiagnosis } from "@/components/microscopic-diagnosis";
import { HairDensityChart } from "@/components/hair-density-chart";
import { TransplantLastOption } from "@/components/transplant-last-option";
import { ConditionsGrid } from "@/components/conditions-grid";
import { DiagnosisWizard } from "@/components/diagnosis-wizard";
import { ResearchLibrary } from "@/components/research-library";
import { HairScienceDiagram } from "@/components/hair-science-diagram";
import { DiagnosticLab } from "@/components/diagnostic-lab";
import type { Testimonial, Faq } from "@shared/schema";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    let startTime: number | null = null;

    function animate(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    }

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref} data-testid={`counter-${target}`}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { value: 10000, suffix: "+", label: "Patients Served", icon: Users },
  { value: 25, suffix: "+", label: "Cities Covered", icon: MapPin },
  { value: 95, suffix: "%", label: "Success Rate", icon: TrendingUp },
  { value: 17, suffix: "+", label: "Years Experience", icon: Award },
];

const fallbackTestimonials = [
  {
    name: "Rahul M.",
    age: 32,
    condition: "Male Pattern Baldness",
    quote: "I was skeptical at first, but the at-home service made everything so easy. Within 4 months, I could see visible regrowth.",
    rating: 5,
  },
  {
    name: "Priya S.",
    age: 28,
    condition: "Excessive Hair Fall",
    quote: "The convenience of having a technician come to my home was a game-changer. My hair fall reduced by 80% in just 3 months.",
    rating: 5,
  },
  {
    name: "Arjun K.",
    age: 35,
    condition: "Receding Hairline",
    quote: "Professional, private, and effective. Roota gave me my confidence back.",
    rating: 4,
  },
];

const fallbackFaqs = [
  {
    question: "How does the at-home visit work?",
    answer: "A certified technician visits your home at your preferred time. They collect hair and scalp samples, take detailed photographs, and complete a comprehensive questionnaire. The entire process takes about 30-45 minutes.",
  },
  {
    question: "Is the treatment clinically approved?",
    answer: "Yes, all our treatment plans are designed by board-certified dermatologists and trichologists. We use FDA-approved medications and clinically proven therapies tailored to your specific condition.",
  },
  {
    question: "How long before I see results?",
    answer: "Most patients begin to notice reduced hair fall within 4-6 weeks. Visible regrowth typically starts between 3-6 months, depending on the condition and adherence to the treatment plan.",
  },
  {
    question: "Is my data and medical information kept private?",
    answer: "Absolutely. We follow strict medical privacy protocols. Your data is encrypted and stored securely. Only your assigned dermatologist has access to your medical records.",
  },
];

export default function Home() {
  usePageMeta({
    title: "Precision Hair Diagnostic Institute | Roota Hair Clinic",
    description: "India's leading hair diagnostic institute. Microscopic scalp analysis, research-driven diagnosis, and personalized treatment plans by expert dermatologists — at your doorstep.",
  });

  return (
    <div data-testid="page-home">
      <HeroSection />
      <ActivityTicker />
      <InteractiveMicroscopicDiagnosis />
      <ResultsShowcase />
      <DoctorTeamSection />
      <DiagnosticLab />
      <HairDensityChart />
      <HairScienceDiagram />
      <ProfessionalDiagnosisSection />
      <DiagnosticVisitSection />
      <ConditionsGrid />
      <TreatmentTimeline />
      <TransplantLastOption />
      <DiagnosisWizard />
      <ResearchLibrary />
      <StatsSection />
      <VideoTestimonialsSlider />
      <TestimonialsPreview />
      <FaqPreview />
      <FinalCTA />
    </div>
  );
}

const heroSlides = [
  {
    image: teamPhoto,
    alt: "Dr. Ritesh and the Roota Hair Clinic medical team with 17 years of experience",
    headline: "Precision Hair Diagnosis and",
    highlight: "Research-Driven Treatment.",
    subtitle: "Every treatment begins with microscopic scalp analysis and expert medical evaluation.",
  },
  {
    image: proofImg1,
    alt: "Real patient hair restoration result at Roota Hair Clinic",
    headline: "Real Patients.",
    highlight: "Real Results.",
    subtitle: "See the transformation with our proven treatment protocols.",
  },
  {
    image: treatmentConsultation,
    alt: "Expert dermatologist consulting patient at Roota Hair Clinic Mira Road",
    headline: "Clinical Scalp Analysis.",
    highlight: "Science-Backed Solutions.",
    subtitle: "Advanced microscopic diagnosis and evidence-based treatment protocols.",
  },
  {
    image: treatmentHomeVisit,
    alt: "Roota Hair Clinic at-home treatment visit by trained technician",
    headline: "Advanced Hair Treatment.",
    highlight: "At Your Home.",
    subtitle: "Clinical-grade diagnosis without stepping into a clinic.",
  },
  {
    image: treatmentLabAnalysis,
    alt: "Advanced diagnostic lab analysis at Roota Hair Clinic",
    headline: "10,000+ Happy Patients.",
    highlight: "95% Success Rate.",
    subtitle: "Trusted by thousands across 25+ cities for lasting hair restoration.",
  },
];

function HeroSection() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const startAutoplay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [startAutoplay]);

  const goTo = (index: number) => {
    setCurrent(index);
    startAutoplay();
  };

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    startAutoplay();
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
    startAutoplay();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const slide = heroSlides[current];

  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
      aria-roledescription="carousel"
      aria-label="Hero image slideshow"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="absolute inset-0 w-full h-full object-cover"
            data-testid={`img-hero-slide-${current}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center py-10">
        <div aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-lg"
                data-testid="text-hero-headline"
              >
                {slide.headline}
                <br />
                <span className="text-[#57C5B6]">{slide.highlight}</span>
              </h1>
              <p
                className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl mx-auto drop-shadow-md"
                data-testid="text-hero-subheadline"
              >
                {slide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/assessment" data-testid="link-hero-cta">
            <Button size="lg" className="text-base px-8 shadow-lg" data-cursor="action">
              Start Hair Diagnosis
            </Button>
          </Link>
          <Link href="/assessment" data-testid="link-hero-upload">
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            >
              Upload Hair Photos
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-14 flex items-center justify-center gap-6 flex-wrap"
        >
          {[
            { icon: ShieldCheck, label: "Dermatologist Reviewed" },
            { icon: Users, label: "10,000+ Diagnoses" },
            { icon: Lock, label: "Privacy First" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 text-white/80 text-sm"
              data-testid={`badge-trust-${badge.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            >
              <badge.icon className="w-4 h-4 text-[#57C5B6]" />
              <span>{badge.label}</span>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 flex items-center justify-center gap-3" data-testid="hero-slide-dots" role="tablist" aria-label="Slide controls">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                i === current ? "bg-[#57C5B6] w-8" : "bg-white/40 hover:bg-white/60 w-3"
              }`}
              data-testid={`button-hero-dot-${i}`}
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1} of ${heroSlides.length}`}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 z-20"
        data-testid="hero-score-card"
      >
        <div className="w-64 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-6 text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#57C5B6]/20 flex items-center justify-center mb-4">
            <Activity className="w-7 h-7 text-[#57C5B6]" />
          </div>
          <h3 className="text-white font-semibold text-lg leading-tight">
            Hair Health Score
          </h3>
          <div className="mt-3 flex items-center justify-center gap-1.5 text-white/70 text-sm">
            <Clock className="w-3.5 h-3.5" />
            <span>Takes 2 minutes</span>
          </div>
          <Link href="/assessment">
            <Button size="sm" className="mt-5 w-full shadow-lg" data-cursor="action">
              Start Diagnosis
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </motion.div>

      <button
        onClick={goPrev}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/50 transition-all"
        data-testid="button-hero-prev"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/50 transition-all lg:right-[19rem]"
        data-testid="button-hero-next"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </section>
  );
}

const diagnosisSteps = [
  {
    icon: ClipboardList,
    title: "Online Pre-Assessment",
    description: "Share your hair history, lifestyle factors, and photos through our comprehensive online form.",
    duration: "5 min",
  },
  {
    icon: Users,
    title: "Technician Home Visit",
    description: "A trained hair diagnostic technician visits your home with professional scalp imaging equipment.",
    duration: "Scheduled",
  },
  {
    icon: Microscope,
    title: "Microscopic Scalp Analysis",
    description: "60x–200x magnification imaging of your hair follicles to detect thinning, blockage, and inflammation.",
    duration: "30 min",
  },
  {
    icon: Stethoscope,
    title: "Doctor Diagnosis",
    description: "Board-certified dermatologists review your diagnostic data, scalp images, and medical history.",
    duration: "Expert Review",
  },
  {
    icon: Package,
    title: "Personalized Treatment Plan",
    description: "Receive a research-backed treatment protocol custom-designed for your specific hair condition.",
    duration: "Delivered",
  },
];

const diagnosticVisitCards = [
  {
    icon: Microscope,
    title: "Scalp Microscopic Imaging",
    description: "Microscopic imaging of hair follicles to detect thinning, blockage, and inflammation.",
  },
  {
    icon: BarChart3,
    title: "Hair Density Measurement",
    description: "Measurement of hair density per cm² to identify early-stage hair loss patterns.",
  },
  {
    icon: Activity,
    title: "Scalp Condition Analysis",
    description: "Analysis of dandruff levels, oil production, and scalp inflammation markers.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Review",
    description: "Your diagnostic data is reviewed by our hair specialists for a clinical treatment plan.",
  },
];

function ProfessionalDiagnosisSection() {
  return (
    <section className="py-12 md:py-16 px-4 md:px-6 scientific-grid-bg" data-testid="section-professional-diagnosis">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Professional Hair & Scalp Diagnosis"
            subtitle="Real clinical diagnosis — not a quiz. Our 5-step diagnostic process sets us apart from every competitor."
          />
        </ScrollReveal>

        <div className="relative">
          <div className="hidden lg:block absolute top-20 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3">
            {diagnosisSteps.map((step, index) => (
              <ScrollReveal key={step.title} delay={index * 0.1}>
                <div className="glass-card relative text-center h-full p-5 rounded-xl group hover:border-primary/30 transition-all duration-300">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg">
                      {index + 1}
                    </span>
                  </div>
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 mt-2 group-hover:bg-primary/20 transition-colors">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1.5 leading-tight">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                    {step.description}
                  </p>
                  <span className="inline-block text-[10px] uppercase tracking-wider font-medium text-primary/70 bg-primary/5 rounded-full px-2 py-0.5">
                    {step.duration}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link href="/assessment">
              <Button size="lg" className="gap-2">
                Book Hair Diagnosis <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/assessment">
              <Button size="lg" variant="outline" className="gap-2">
                Upload Hair Photos <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function DiagnosticVisitSection() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-diagnostic-visit">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="What Happens During Your Diagnostic Visit"
            subtitle="Our technicians bring clinical-grade diagnostic equipment to your home for a comprehensive scalp analysis."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {diagnosticVisitCards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.12}>
              <Card className="h-full border-2 border-transparent hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 group-hover:scale-105 transition-all duration-300">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.5}>
          <div className="mt-8 bg-muted/30 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Diagnostic Equipment Used</p>
                <p className="text-xs text-muted-foreground">Digital scalp microscope · Follicle density scanner · Hair shaft analyzer</p>
              </div>
            </div>
            <Link href="/assessment">
              <Button variant="outline" size="sm" className="gap-1.5 whitespace-nowrap">
                Schedule Diagnostic Visit <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

type ResultCategory = "all" | "treatment" | "male" | "female";

const allResults: { src: string; label: string; detail: string; category: ResultCategory[]; duration: string; diagnosis: string; rootCause: string; treatment: string; doctor?: string }[] = [
  { src: proofImg3, label: "Diffuse Thinning Recovery", detail: "Female, 28", category: ["treatment", "female"], duration: "6 months", diagnosis: "Diffuse Thinning", rootCause: "Hormonal Imbalance", treatment: "Clinical Therapy + PRP", doctor: "Dr. Ritesh Safariya" },
  { src: proofImg8, label: "Crown Density Improvement", detail: "Male, 40", category: ["treatment", "male"], duration: "7 months", diagnosis: "Androgenetic Alopecia", rootCause: "DHT Sensitivity", treatment: "Anti-DHT Protocol + Mesotherapy", doctor: "Dr. Ritesh Safariya" },
  { src: proofImg9, label: "Part Line Recovery", detail: "Female, 34", category: ["treatment", "female"], duration: "5 months", diagnosis: "Female Pattern Hair Loss", rootCause: "Nutritional Deficiency + Stress", treatment: "Nutraceuticals + Low-Level Laser", doctor: "Dr. Ritesh Safariya" },
  { src: proofImg10, label: "Female Part Line Recovery", detail: "Female, 31", category: ["treatment", "female"], duration: "6 months", diagnosis: "Telogen Effluvium", rootCause: "Post-Partum Hormonal Shift", treatment: "Growth Factor Therapy + Supplements", doctor: "Dr. Ritesh Safariya" },
  { src: proofImg12, label: "Frontal Density Gain", detail: "Female, 26", category: ["treatment", "female"], duration: "5 months", diagnosis: "Early Stage Thinning", rootCause: "Iron Deficiency + Stress", treatment: "PRP + Targeted Nutrition Plan", doctor: "Dr. Ritesh Safariya" },
  { src: proofImg1, label: "Crown Restoration", detail: "Male, 32", category: ["treatment", "male"], duration: "8 months", diagnosis: "Grade III Vertex Thinning", rootCause: "Genetic + Lifestyle Factors", treatment: "Minoxidil + PRP + DHT Blockers", doctor: "Dr. Ritesh Safariya" },
  { src: proofImg2, label: "Crown Regrowth", detail: "Male, 38", category: ["treatment", "male"], duration: "6 months", diagnosis: "Male Pattern Baldness", rootCause: "Hereditary DHT Sensitivity", treatment: "Clinical Therapy + Mesotherapy", doctor: "Dr. Ritesh Safariya" },
];

const categoryTabs: { value: ResultCategory; label: string }[] = [
  { value: "all", label: "All Results" },
  { value: "treatment", label: "Treatment Results" },
  { value: "male", label: "Male Hair Loss" },
  { value: "female", label: "Female Hair Loss" },
];

function ResultsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ResultCategory>("treatment");

  const filtered = activeCategory === "all"
    ? allResults
    : allResults.filter((r) => r.category.includes(activeCategory));

  const getCount = (cat: ResultCategory) =>
    cat === "all" ? allResults.length : allResults.filter((r) => r.category.includes(cat)).length;

  return (
    <section className="py-8 md:py-12 px-4 md:px-6 bg-muted/20" data-testid="section-results-showcase">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-6">
            <Badge variant="secondary" className="mb-3 text-sm px-4 py-1 no-default-hover-elevate" data-testid="badge-results-proof">
              <TrendingUp className="w-3.5 h-3.5 mr-1.5" />
              Research-Driven Hair Diagnosis & Treatment
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-results-heading">
              See the <span className="text-primary">Transformation</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Most hair conditions can be treated through clinical therapies before considering surgical options.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex items-center justify-center gap-2 flex-wrap mb-8" data-testid="results-filter-tabs">
            {categoryTabs.map((tab) => (
              <Button
                key={tab.value}
                variant={activeCategory === tab.value ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(tab.value)}
                className="rounded-full px-5"
                data-testid={`button-filter-${tab.value}`}
              >
                {tab.label}
                <span className="ml-1.5 text-xs opacity-70">({getCount(tab.value)})</span>
              </Button>
            ))}
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.slice(0, 8).map((result, i) => (
                <DiagnosticCaseCard
                  key={`${activeCategory}-${i}`}
                  result={result}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center">
          <h3 className="font-serif text-xl sm:text-2xl font-bold mb-4">Book Your Professional Hair Diagnosis</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/assessment" data-testid="link-results-cta">
              <Button size="lg" className="gap-2" data-testid="button-results-cta">
                Book Hair Diagnosis
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/assessment" data-testid="link-upload-photos">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-upload-photos">
                Upload Hair Photos for Analysis
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const tickerMessages = [
  { icon: CalendarCheck, text: "Rahul from Mumbai booked a diagnosis 2 hours ago" },
  { icon: Users, text: "47 diagnoses booked this week" },
  { icon: Stethoscope, text: "Dr. Ritesh Safariya reviewed 12 cases today" },
  { icon: Activity, text: "Sneha from Pune started treatment yesterday" },
  { icon: Star, text: "4.8★ average rating from 2,000+ patients" },
];

function ActivityTicker() {
  const [currentMsg, setCurrentMsg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMsg((prev) => (prev + 1) % tickerMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const msg = tickerMessages[currentMsg];

  return (
    <div className="bg-primary/5 dark:bg-primary/10 border-b" data-testid="activity-ticker">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-center gap-2 min-h-[40px]">
        <Activity className="w-3.5 h-3.5 text-primary shrink-0" />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMsg}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1.5"
          >
            <msg.icon className="w-3.5 h-3.5 text-primary/70 hidden sm:block" />
            <span className="text-xs sm:text-sm text-muted-foreground font-medium" data-testid="text-ticker-message">
              {msg.text}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="py-8 md:py-12 px-4 md:px-6 bg-primary/5" data-testid="section-stats">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1}>
              <div className="text-center" data-testid={`stat-${index}`}>
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" aria-hidden="true" />
                <div className="text-3xl md:text-4xl font-bold font-serif text-primary">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsPreview() {
  const { data: dbTestimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const testimonials = dbTestimonials && dbTestimonials.length > 0
    ? dbTestimonials.slice(0, 3).map((t) => ({
        name: t.name,
        age: t.age,
        condition: t.condition,
        quote: t.quote,
        rating: t.rating,
      }))
    : fallbackTestimonials;

  return (
    <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-testimonials">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="relative text-center mb-6">
            <Quote className="w-16 h-16 text-primary/10 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4" />
            <SectionHeading
              title="What Our Patients Say"
              subtitle="Verified reviews from patients who transformed their hair health with Roota."
            />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6 pb-6 px-6 space-y-4">
                  <div className="flex gap-1"><Skeleton className="w-5 h-5" /><Skeleton className="w-5 h-5" /><Skeleton className="w-5 h-5" /><Skeleton className="w-5 h-5" /><Skeleton className="w-5 h-5" /></div>
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-4 w-24" />
                </CardContent>
              </Card>
            ))
          ) : (
            testimonials.map((testimonial, index) => (
              <ScrollReveal key={testimonial.name} delay={index * 0.15}>
                <Card className="h-full border-l-4 border-l-primary/40" data-testid={`card-testimonial-${index}`}>
                  <CardContent className="pt-6 pb-6 px-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < testimonial.rating
                                ? "text-amber-400 fill-amber-400"
                                : "text-muted-foreground/30"
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-primary font-medium" data-testid={`badge-verified-${index}`}>
                        <BadgeCheck className="w-3.5 h-3.5" />
                        <span>Verified</span>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground flex-1 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>

                    <div className="mt-5 pt-4 border-t flex items-center justify-between gap-2 flex-wrap">
                      <div>
                        <p className="font-semibold text-sm" data-testid={`text-testimonial-name-${index}`}>
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Age {testimonial.age}
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-xs no-default-hover-elevate" data-testid={`badge-condition-${index}`}>
                        {testimonial.condition}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))
          )}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-10 text-center">
            <Link href="/results" data-testid="link-results-full">
              <Button variant="outline" size="lg" className="gap-2">
                Read More Reviews
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function DoctorTeamSection() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6 bg-card" data-testid="section-doctor-team">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Meet Our Team"
            subtitle="Led by Dr. Ritesh Safariya (MBBS, DVD) with 22 years in dermatology and hair restoration."
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <ScrollReveal delay={0.1}>
            <div className="relative rounded-xl overflow-hidden shadow-lg" style={{ transform: "scale(1.2)", transformOrigin: "center center" }}>
              <img
                src={teamPhoto}
                alt="Dr. Ritesh and the Roota Hair Clinic medical team"
                className="w-full h-auto object-cover"
                loading="lazy"
                data-testid="img-team-photo"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              <div className="flex items-start gap-4" data-testid="doctor-profile">
                <img
                  src={drRiteshImg}
                  alt="Dr. Ritesh Safariya — Dermatologist & Hair Transplant Surgeon"
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/30 shrink-0"
                  loading="lazy"
                />
                <div>
                  <h3 className="text-lg font-semibold">Dr. Ritesh Safariya</h3>
                  <p className="text-sm text-primary font-medium">MBBS, DVD | Dermatologist & Hair Transplant Surgeon</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    22 years of experience in dermatology, FUE/FUT hair transplant, and advanced scalp treatments.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Award, label: "22 Years Experience" },
                  { icon: Users, label: "10,000+ Patients Treated" },
                  { icon: MapPin, label: "Mira Road, Mumbai" },
                  { icon: Stethoscope, label: "Certified Trichologist" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5 text-sm text-muted-foreground" data-testid={`text-team-stat-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                    <item.icon className="w-4 h-4 text-primary shrink-0" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="bg-primary/5 dark:bg-primary/10 rounded-lg p-4">
                <p className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2">
                  <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    Visit us at A2-104, 1st Floor, Prabhakar CHS Society, Shanti Nagar, Sec.4, Mira Road (E), Mumbai — 401107
                    <br />
                    Call: <a href="tel:+919699581541" className="text-primary font-medium">+91-9699581541</a> | <a href="tel:+919022725969" className="text-primary font-medium">+91-9022725969</a>
                  </span>
                </p>
              </div>

              <Link href="/assessment" data-testid="link-team-cta">
                <Button size="lg" className="gap-2 mt-2">
                  Book Hair Diagnosis with Dr. Ritesh Safariya
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function FaqPreview() {
  const { data: dbFaqs, isLoading } = useQuery<Faq[]>({
    queryKey: ["/api/faqs"],
  });

  const faqs = dbFaqs && dbFaqs.length > 0
    ? dbFaqs.slice(0, 4).map((f) => ({
        question: f.question,
        answer: f.answer,
      }))
    : fallbackFaqs;

  return (
    <section className="py-10 md:py-14 px-4 md:px-6 bg-card" data-testid="section-faq">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Find answers to common questions about our services and treatments."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full rounded-lg" />
              ))}
            </div>
          ) : (
            <Accordion type="single" collapsible className="w-full" data-testid="accordion-faq">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger
                    className="text-left"
                    data-testid={`button-faq-${index}`}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent data-testid={`text-faq-answer-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mt-10 text-center">
            <Link href="/knowledge" data-testid="link-faq-full">
              <Button variant="outline" size="lg" className="gap-2">
                Explore Knowledge Hub
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section
      className="relative py-12 md:py-16 px-4 md:px-6 overflow-hidden"
      data-testid="section-final-cta"
    >
      <img
        src={proofImg1}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#1C1F1E]/90 via-[#1C1F1E]/85 to-[#1C1F1E]/80" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight"
            data-testid="text-final-cta-headline"
          >
            Your Hair Deserves a Real Diagnosis
          </h2>
          <p className="mt-5 text-lg text-white/80 max-w-xl mx-auto">
            Step into a precision diagnostic experience. Microscopic scalp analysis, expert medical evaluation, and a research-backed treatment plan — all beginning at your doorstep.
          </p>

          <div className="mt-6 flex items-center justify-center gap-4 md:gap-6 flex-wrap">
            <div className="flex items-center gap-1.5 text-white/70 text-sm">
              <Gift className="w-4 h-4" />
              <span>Free Diagnosis</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/70 text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>No Obligation</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/70 text-sm">
              <Clock className="w-4 h-4" />
              <span>Results in 48hrs</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/assessment" data-testid="link-final-cta">
              <Button size="lg" className="text-base px-10 shadow-lg">
                Book Hair Diagnosis
              </Button>
            </Link>
            <Link href="/assessment">
              <Button size="lg" variant="outline" className="text-base px-10 border-white/30 text-white hover:bg-white/10">
                Upload Hair Photos
              </Button>
            </Link>
          </div>

          <p className="mt-5 text-sm text-white/50" data-testid="text-final-cta-social-proof">
            Join 10,000+ patients who started their journey with Roota
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
