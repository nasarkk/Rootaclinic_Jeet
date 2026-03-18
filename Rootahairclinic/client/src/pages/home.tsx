import { useState, useEffect, useRef, useCallback } from "react";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Link } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import {
  ClipboardList,
  Home as HomeIcon,
  Stethoscope,
  Package,
  Check,
  X,
  ShieldCheck,
  Lock,
  Clock,
  Heart,
  Star,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Users,
  MapPin,
  TrendingUp,
  Award,
  Activity,
  BadgeCheck,
  Quote,
  Sparkles,
  CalendarCheck,
  Gift,
  Phone,
} from "lucide-react";
import teamPhoto from "@assets/17-Years-of-Ex_1772216242377.webp";
import drRiteshImg from "@assets/image_1772217036070.webp";
import treatmentConsultation from "@assets/treatment-consultation.webp";
import treatmentHomeVisit from "@assets/treatment-home-visit.webp";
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

const howItWorksSteps = [
  {
    icon: ClipboardList,
    title: "Register Online",
    description: "Fill a quick form with your details and hair concerns. It takes less than 2 minutes.",
  },
  {
    icon: HomeIcon,
    title: "Technician Home Visit",
    description: "A certified technician visits your home to collect samples and complete your hair profile.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Analysis",
    description: "Our dermatologists analyze your samples and create a personalized treatment plan.",
  },
  {
    icon: Package,
    title: "Treatment Delivered",
    description: "Your custom treatment kit is delivered to your doorstep with full guidance.",
  },
];

const comparisonFeatures = [
  { feature: "Home Visit", traya: false, richfeel: false, roota: true },
  { feature: "Doctor Analysis", traya: false, richfeel: true, roota: true },
  { feature: "Convenience", traya: true, richfeel: false, roota: true },
  { feature: "Physical Sampling", traya: false, richfeel: true, roota: true },
  { feature: "Privacy", traya: true, richfeel: false, roota: true },
  { feature: "Treatment Delivery", traya: true, richfeel: false, roota: true },
];

const atHomeBenefits = [
  { icon: Lock, title: "Privacy", description: "Complete confidentiality in the comfort of your home." },
  { icon: Clock, title: "Convenience", description: "No travel, no waiting rooms. We come to you." },
  { icon: Heart, title: "Professional Care", description: "Certified technicians with clinical-grade tools." },
  { icon: ShieldCheck, title: "Safety", description: "Strict hygiene protocols and disposable equipment." },
];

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
    title: "Advanced Hair Treatment At Your Home | Roota Hair Clinic",
    description: "India's first hybrid hair clinic. Get clinical-grade hair diagnosis and personalized treatment delivered to your doorstep by expert dermatologists. Book your free assessment today.",
  });

  return (
    <div data-testid="page-home">
      <HeroSection />
      <ActivityTicker />
      <ResultsShowcase />
      <HowItWorksSection />
      <TreatmentComparisonStrip />
      <WhyHybridSection />
      <AtHomePreview />
      <StatsSection />
      <DoctorTeamSection />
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
    headline: "22 Years of Experience.",
    highlight: "Real Doctors. Real Care.",
    subtitle: "Led by Dr. Ritesh Safariya and a dedicated team of hair restoration specialists in Mumbai.",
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
    headline: "Expert Dermatologists.",
    highlight: "World-Class Care.",
    subtitle: "Clinical-grade diagnosis and personalized treatment plans.",
  },
  {
    image: treatmentHomeVisit,
    alt: "Roota Hair Clinic at-home treatment visit by trained technician",
    headline: "Advanced Hair Treatment.",
    highlight: "At Your Home.",
    subtitle: "Clinical-grade diagnosis without stepping into a clinic.",
  },
  {
    image: proofImg4,
    alt: "Before and after hair transplant results showing dramatic improvement",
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
                <span className="text-[hsl(175,45%,60%)]">{slide.highlight}</span>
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
              Book Free Hair Assessment
            </Button>
          </Link>
          <a href="#how-it-works" data-testid="link-hero-how-it-works">
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            >
              How It Works
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-14 flex items-center justify-center gap-6 flex-wrap"
        >
          {[
            { icon: ShieldCheck, label: "Dermatologist Reviewed" },
            { icon: Users, label: "10,000+ Assessments" },
            { icon: Lock, label: "Privacy First" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 text-white/80 text-sm"
              data-testid={`badge-trust-${badge.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            >
              <badge.icon className="w-4 h-4 text-[hsl(175,45%,60%)]" />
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
                i === current ? "bg-[hsl(175,45%,60%)] w-8" : "bg-white/40 hover:bg-white/60 w-3"
              }`}
              data-testid={`button-hero-dot-${i}`}
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1} of ${heroSlides.length}`}
            />
          ))}
        </div>
      </div>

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
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-black/50 transition-all"
        data-testid="button-hero-next"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-10 md:py-14 px-4 md:px-6" data-testid="section-how-it-works">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="How It Works"
            subtitle="From registration to treatment, we bring the clinic to your doorstep in 4 simple steps."
          />
        </ScrollReveal>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-[2px] bg-border" aria-hidden="true" />

          {howItWorksSteps.map((step, index) => (
            <ScrollReveal key={step.title} delay={index * 0.15}>
              <Card className="relative text-center" data-testid={`card-step-${index + 1}`}>
                <CardContent className="pt-6 pb-6 px-6">
                  <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="mb-3 no-default-hover-elevate">
                    Step {index + 1}
                  </Badge>
                  <h3 className="font-semibold text-lg mb-2" data-testid={`text-step-title-${index + 1}`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const treatmentPlans = [
  {
    name: "Basic Care",
    duration: "3 months",
    price: "2,999",
    popular: false,
    features: [
      "Online consultation with dermatologist",
      "Personalized treatment kit",
      "Monthly progress tracking",
    ],
  },
  {
    name: "Advanced Restoration",
    duration: "6 months",
    price: "5,999",
    popular: true,
    features: [
      "At-home scalp analysis & sampling",
      "Custom prescription treatment",
      "Bi-weekly doctor check-ins",
      "Diet & lifestyle guidance",
    ],
  },
  {
    name: "Premium Complete",
    duration: "12 months",
    price: "9,999",
    popular: false,
    features: [
      "Full at-home diagnostic workup",
      "Advanced PRP / therapy sessions",
      "Dedicated care coordinator",
      "Priority doctor access",
    ],
  },
];

function TreatmentComparisonStrip() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6 bg-muted/30" data-testid="section-treatment-comparison">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Choose Your Treatment Plan"
            subtitle="Flexible plans tailored to your hair restoration goals. Start your journey today."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {treatmentPlans.map((plan, index) => (
            <ScrollReveal key={plan.name} delay={index * 0.15}>
              <Card
                className={`relative h-full flex flex-col ${plan.popular ? "border-primary shadow-md md:-mt-2 md:mb-[-0.5rem]" : ""}`}
                data-testid={`card-plan-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="no-default-hover-elevate" data-testid="badge-most-popular">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="pt-8 pb-6 px-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-center mb-1" data-testid={`text-plan-name-${index}`}>
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground text-center mb-4">{plan.duration}</p>
                  <div className="text-center mb-6">
                    <span className="text-3xl font-bold" data-testid={`text-plan-price-${index}`}>
                      &#8377;{plan.price}
                    </span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </div>
                  <ul className="space-y-3 mb-6 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/pricing" data-testid={`link-plan-cta-${index}`}>
                    <Button
                      variant={plan.popular ? "default" : "outline"}
                      className="w-full"
                    >
                      View Full Details
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyHybridSection() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-why-hybrid">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Why Choose a Hybrid Clinic?"
            subtitle="See how Roota compares to traditional options."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="overflow-x-auto rounded-xl border bg-card -mx-4 sm:mx-0">
            <table className="w-full min-w-[400px]" data-testid="table-comparison">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">Feature</th>
                  <th className="text-center p-4 font-semibold text-muted-foreground">Traya</th>
                  <th className="text-center p-4 font-semibold text-muted-foreground">Richfeel</th>
                  <th className="text-center p-4 font-semibold text-primary">Roota</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i < comparisonFeatures.length - 1 ? "border-b" : ""}
                    data-testid={`row-comparison-${i}`}
                  >
                    <td className="p-4 font-medium">{row.feature}</td>
                    <td className="p-4 text-center">
                      {row.traya ? (
                        <Check className="w-5 h-5 text-primary mx-auto" aria-label="Available" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground/40 mx-auto" aria-label="Not available" />
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {row.richfeel ? (
                        <Check className="w-5 h-5 text-primary mx-auto" aria-label="Available" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground/40 mx-auto" aria-label="Not available" />
                      )}
                    </td>
                    <td className="p-4 text-center bg-primary/5">
                      {row.roota ? (
                        <Check className="w-5 h-5 text-primary mx-auto" aria-label="Available" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground/40 mx-auto" aria-label="Not available" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function AtHomePreview() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-at-home-preview">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="The At-Home Experience"
            subtitle="Why thousands of patients prefer our doorstep service."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {atHomeBenefits.map((benefit, index) => (
            <ScrollReveal key={benefit.title} delay={index * 0.15}>
              <Card className="text-center h-full" data-testid={`card-benefit-${index}`}>
                <CardContent className="pt-6 pb-6 px-6">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2" data-testid={`text-benefit-title-${index}`}>
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="mt-10 text-center">
            <Link href="/at-home" data-testid="link-at-home-full">
              <Button variant="outline" size="lg" className="gap-2">
                Learn More About At-Home Service
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

type ResultCategory = "all" | "male" | "female" | "transplant";

const allResults: { src: string; label: string; detail: string; category: ResultCategory[]; duration: string }[] = [
  { src: proofImg1, label: "Crown Restoration", detail: "Male, 32", category: ["male"], duration: "8 months" },
  { src: proofImg3, label: "Diffuse Thinning Recovery", detail: "Female, 28", category: ["female"], duration: "6 months" },
  { src: proofImg2, label: "Crown Regrowth", detail: "Male, 38", category: ["male"], duration: "6 months" },
  { src: proofImg4, label: "Advanced Hair Transplant", detail: "Male, 35", category: ["male", "transplant"], duration: "10 months" },
  { src: proofImg7, label: "Hairline Reconstruction", detail: "Male, 29", category: ["male", "transplant"], duration: "8 months" },
  { src: proofImg8, label: "Crown Density Improvement", detail: "Male, 40", category: ["male"], duration: "7 months" },
  { src: proofImg9, label: "Part Line Recovery", detail: "Female, 34", category: ["female"], duration: "5 months" },
  { src: proofImg10, label: "Female Part Line Recovery", detail: "Female, 31", category: ["female"], duration: "6 months" },
  { src: proofImg5, label: "8-Month Transplant Result", detail: "Male, 33", category: ["male", "transplant"], duration: "8 months" },
  { src: proofImg11, label: "Advanced Restoration", detail: "Male, 37", category: ["male", "transplant"], duration: "9 months" },
  { src: proofImg12, label: "Frontal Density Gain", detail: "Female, 26", category: ["female"], duration: "5 months" },
];

const categoryTabs: { value: ResultCategory; label: string }[] = [
  { value: "all", label: "All Results" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "transplant", label: "Transplant" },
];

function ResultsShowcase() {
  const [activeCategory, setActiveCategory] = useState<ResultCategory>("all");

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
              Real Patient Results
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-results-heading">
              See the <span className="text-primary">Transformation</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Before-and-after results from 10,000+ patients treated at Roota Hair Clinic. Filter by category to see results relevant to you.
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.slice(0, 8).map((img, i) => (
                <Link href="/results" key={`${activeCategory}-${i}`}>
                  <div
                    className="group cursor-pointer rounded-xl overflow-hidden border bg-card shadow-sm hover:shadow-lg transition-all duration-300"
                    data-testid={`card-result-${activeCategory}-${i}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={img.src}
                        alt={img.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 h-[40%] w-px bg-white/40" data-testid={`divider-before-after-${i}`} />
                      <div className="absolute top-2 left-0 right-0 flex items-center justify-between px-3 pointer-events-none" data-testid={`label-before-after-${i}`}>
                        <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/70 drop-shadow-md">Before</span>
                        <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/70 drop-shadow-md">After</span>
                      </div>
                      <Badge className="absolute top-7 left-2 bg-white/90 text-foreground text-[10px] no-default-hover-elevate">{img.duration}</Badge>
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h3 className="text-white font-semibold text-sm leading-tight">{img.label}</h3>
                        <p className="text-white/70 text-xs mt-0.5">{img.detail}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/results" data-testid="link-view-all-results">
            <Button size="lg" className="gap-2" data-testid="button-view-all-results">
              View All Results
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/assessment" data-testid="link-results-cta">
            <Button size="lg" variant="outline" className="gap-2" data-testid="button-results-cta">
              Book Free Assessment
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

const tickerMessages = [
  { icon: CalendarCheck, text: "Rahul from Mumbai booked an assessment 2 hours ago" },
  { icon: Users, text: "47 assessments booked this week" },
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
            <div className="relative rounded-xl overflow-hidden shadow-lg">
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
                  Book Free Assessment with Dr. Ritesh Safariya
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
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a2a2a]/90 via-[#1e3333]/85 to-[#2a3d3d]/90" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight"
            data-testid="text-final-cta-headline"
          >
            Start Your Hair Restoration Journey Today
          </h2>
          <p className="mt-5 text-lg text-white/80 max-w-xl mx-auto">
            Book a free assessment and take the first step towards healthier, fuller hair. No clinic visits required.
          </p>

          <div className="mt-6 flex items-center justify-center gap-4 md:gap-6 flex-wrap">
            <div className="flex items-center gap-1.5 text-white/70 text-sm">
              <Gift className="w-4 h-4" />
              <span>Free Assessment</span>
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

          <div className="mt-8">
            <Link href="/assessment" data-testid="link-final-cta">
              <Button size="lg" className="text-base px-10 shadow-lg">
                Book Free Hair Assessment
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
