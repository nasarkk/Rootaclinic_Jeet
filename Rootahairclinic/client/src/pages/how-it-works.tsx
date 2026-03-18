import { Link } from "wouter";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import { PageFaqSection } from '@/components/page-faq';
import consultationImg from "@assets/treatment-consultation.webp";
import homeVisitImg from "@assets/treatment-home-visit.webp";
import labAnalysisImg from "@assets/treatment-lab-analysis.webp";
import deliveryImg from "@assets/treatment-delivery.webp";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ClipboardList,
  Home as HomeIcon,
  Stethoscope,
  Package,
  ArrowRight,
  Clock,
  FileText,
  Camera,
  TestTubes,
  Microscope,
  Pill,
  Truck,
  PhoneCall,
  CalendarCheck,
  UserCheck,
  ShieldCheck,
} from "lucide-react";

const stepImages = [consultationImg, homeVisitImg, labAnalysisImg, deliveryImg];

const mainSteps = [
  {
    icon: ClipboardList,
    title: "Register Online",
    subtitle: "2 minutes",
    description: "Fill out a quick online form sharing your hair concerns, medical history, and preferred appointment time. Our system instantly matches you with the right specialist.",
    expectations: [
      { icon: FileText, text: "Simple form with hair & health details" },
      { icon: Clock, text: "Takes less than 2 minutes to complete" },
      { icon: CalendarCheck, text: "Choose your preferred visit date and time" },
      { icon: PhoneCall, text: "Confirmation call within 24 hours" },
    ],
  },
  {
    icon: HomeIcon,
    title: "Technician Home Visit",
    subtitle: "30-45 minutes",
    description: "A certified Roota technician arrives at your home with clinical-grade equipment. They collect hair and scalp samples, take detailed photographs, and complete a comprehensive assessment.",
    expectations: [
      { icon: UserCheck, text: "Certified, trained technician at your door" },
      { icon: Camera, text: "High-resolution scalp photography" },
      { icon: TestTubes, text: "Hair and scalp sample collection" },
      { icon: ShieldCheck, text: "Disposable equipment and strict hygiene" },
    ],
  },
  {
    icon: Stethoscope,
    title: "Doctor Analysis",
    subtitle: "48-72 hours",
    description: "Our board-certified dermatologists analyze your samples under advanced microscopy, review your complete profile, and create a personalized multi-modal treatment plan.",
    expectations: [
      { icon: Microscope, text: "Advanced dermoscopy and microscopy analysis" },
      { icon: FileText, text: "Comprehensive diagnostic report" },
      { icon: Pill, text: "Customized treatment plan creation" },
      { icon: PhoneCall, text: "Doctor consultation call to discuss results" },
    ],
  },
  {
    icon: Package,
    title: "Treatment Delivered",
    subtitle: "5-7 days from visit",
    description: "Your personalized treatment kit is delivered to your doorstep with detailed usage instructions. Regular follow-ups ensure your treatment stays on track for optimal results.",
    expectations: [
      { icon: Truck, text: "Discreet packaging delivered to your door" },
      { icon: FileText, text: "Detailed usage guide included" },
      { icon: CalendarCheck, text: "Monthly follow-up schedule" },
      { icon: PhoneCall, text: "Ongoing doctor support via app" },
    ],
  },
];

const processFaqs = [
  {
    question: "How long does the entire process take from registration to treatment?",
    answer: "The full process typically takes 7-10 days. Registration is instant, home visit is scheduled within 2-3 days, doctor analysis takes 48-72 hours, and your treatment kit is dispatched within 1-2 days after the plan is finalized.",
  },
  {
    question: "What does the technician bring during the home visit?",
    answer: "Our technician carries a professional kit including a digital dermoscope, sample collection tools (all disposable), a high-resolution camera for scalp photography, and standardized assessment forms. Everything follows strict clinical hygiene protocols.",
  },
  {
    question: "Can I choose the date and time for my home visit?",
    answer: "Yes, during registration you can select your preferred date and time slot. We offer morning (9AM-12PM), afternoon (12PM-4PM), and evening (4PM-7PM) slots, 7 days a week in most cities.",
  },
  {
    question: "What happens during the doctor consultation call?",
    answer: "After your samples are analyzed, your assigned dermatologist will call you to explain the diagnosis, walk you through the treatment plan, answer your questions, and set expectations for the treatment timeline and results.",
  },
  {
    question: "How are follow-ups conducted?",
    answer: "Follow-ups are conducted monthly via video call or phone with your assigned doctor. At the 3-month mark, we recommend a second home visit for progress assessment. You can also reach your doctor through our app for any concerns between follow-ups.",
  },
  {
    question: "Is my personal and medical information kept confidential?",
    answer: "Absolutely. All data is encrypted and stored on secure, HIPAA-compliant servers. Only your assigned medical team has access to your records. We never share personal information with third parties.",
  },
];

export default function HowItWorks() {
  usePageMeta({
    title: "How It Works - Your Treatment Journey",
    description: "Understand Roota Hair Clinic's 4-step treatment process: online assessment, at-home diagnosis, doctor review, and personalized treatment delivery.",
  });

  return (
    <div data-testid="page-how-it-works">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6"
              data-testid="text-how-it-works-title"
            >
              How It Works
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From your first click to visible results, our streamlined
              4-step process brings clinical-grade hair care to your
              doorstep. No clinic visits required.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-8">
            {mainSteps.map((step, index) => (
              <ScrollReveal key={step.title} variant="fadeUp" delay={index * 0.1}>
                <Card data-testid={`card-hiw-step-${index}`}>
                  <CardContent className="p-6 md:p-8">
                    <img
                      src={stepImages[index]}
                      alt={step.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                      data-testid={`img-step-${index}`}
                    />
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex flex-col items-center md:items-start shrink-0">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                          <step.icon className="w-7 h-7 text-primary" />
                        </div>
                        <Badge variant="secondary" className="no-default-hover-elevate">
                          Step {index + 1}
                        </Badge>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap mb-2">
                          <h2
                            className="font-serif text-xl md:text-2xl font-semibold"
                            data-testid={`text-hiw-step-title-${index}`}
                          >
                            {step.title}
                          </h2>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            <span className="text-xs">{step.subtitle}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                          {step.description}
                        </p>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                            What to Expect
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {step.expectations.map((item, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-2.5"
                                data-testid={`text-expectation-${index}-${i}`}
                              >
                                <div className="w-8 h-8 rounded-md bg-primary/5 flex items-center justify-center shrink-0">
                                  <item.icon className="w-4 h-4 text-primary" />
                                </div>
                                <span className="text-sm">{item.text}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-card">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Your Journey Timeline"
              subtitle="A visual overview of the complete process from registration to results."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.2}>
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-border hidden md:block" />

              {[
                { day: "Day 1", label: "Registration", desc: "Complete online form and select appointment slot" },
                { day: "Day 2-4", label: "Home Visit", desc: "Technician visits for sample collection and assessment" },
                { day: "Day 5-7", label: "Doctor Analysis", desc: "Samples analyzed, treatment plan created" },
                { day: "Day 7-8", label: "Consultation Call", desc: "Doctor discusses diagnosis and treatment plan" },
                { day: "Day 8-10", label: "Treatment Dispatched", desc: "Your personalized kit is shipped" },
                { day: "Month 1-3", label: "Active Treatment", desc: "Follow treatment with monthly doctor check-ins" },
                { day: "Month 3+", label: "Visible Results", desc: "Noticeable improvement in hair health and growth" },
              ].map((milestone, index) => (
                <ScrollReveal key={milestone.day} variant="fadeUp" delay={index * 0.08}>
                  <div
                    className="flex gap-4 mb-6 items-start"
                    data-testid={`timeline-item-${index}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 z-10 relative">
                      <span className="text-xs font-bold text-primary">{index + 1}</span>
                    </div>
                    <div className="pt-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary" className="text-xs no-default-hover-elevate">
                          {milestone.day}
                        </Badge>
                        <span className="font-semibold text-sm">{milestone.label}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{milestone.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Process FAQs"
              subtitle="Common questions about our at-home hair care process."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.2}>
            <Accordion type="single" collapsible className="w-full" data-testid="accordion-process-faq">
              {processFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger
                    className="text-left"
                    data-testid={`button-process-faq-${index}`}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent data-testid={`text-process-faq-answer-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Begin?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Start your hair restoration journey today with a free
              assessment. The entire process begins from the comfort of your
              home.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-hiw-cta"
              >
                Book Free Assessment
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <PageFaqSection category='how_it_works' />
    </div>
  );
}
