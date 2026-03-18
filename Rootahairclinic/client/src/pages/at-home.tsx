import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  ClipboardList,
  Home,
  Microscope,
  Stethoscope,
  Shield,
  Lock,
  Eye,
  UserCheck,
  Award,
  GraduationCap,
  Briefcase,
  Beaker,
  Thermometer,
  FileCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { PageFaqSection } from '@/components/page-faq';
import treatmentConsultation from "@assets/treatment-consultation.webp";
import treatmentHomeVisit from "@assets/treatment-home-visit.webp";
import treatmentLabAnalysis from "@assets/treatment-lab-analysis.webp";
import treatmentDelivery from "@assets/treatment-delivery.webp";

const processSteps = [
  {
    icon: ClipboardList,
    title: "Appointment Confirmed",
    description:
      "After you book online, our team confirms your slot and assigns a certified hair technician to visit your home.",
    image: treatmentConsultation,
  },
  {
    icon: Home,
    title: "Technician Arrives",
    description:
      "A trained specialist arrives at your doorstep with a fully sanitized professional kit. The entire process takes 30-45 minutes.",
    image: treatmentHomeVisit,
  },
  {
    icon: Microscope,
    title: "Sample Collection & Analysis",
    description:
      "The technician collects hair and scalp samples using clinical-grade tools, performs a scalp mapping scan, and fills out a detailed health questionnaire with you.",
    image: treatmentLabAnalysis,
  },
  {
    icon: Stethoscope,
    title: "Doctor Review & Treatment Plan",
    description:
      "Your samples and data are reviewed by our panel of dermatologists and trichologists. Within 48 hours, you receive a personalized treatment plan.",
    image: treatmentDelivery,
  },
];

const privacyProtocols = [
  {
    icon: Lock,
    title: "Confidential Process",
    description:
      "All medical data and personal information are encrypted and stored securely. We never share patient records with third parties.",
  },
  {
    icon: Shield,
    title: "Sanitized Equipment",
    description:
      "Every instrument is individually sealed and sterilized before use. Single-use items are disposed of safely after your appointment.",
  },
  {
    icon: Eye,
    title: "Discreet Home Visit",
    description:
      "Our technicians arrive in plain attire with unmarked kits. No one will know you're receiving a hair assessment from the outside.",
  },
  {
    icon: UserCheck,
    title: "Verified Professionals",
    description:
      "Every technician undergoes background verification, clinical training, and regular skill assessments before being deployed.",
  },
];

const credentials = [
  {
    icon: GraduationCap,
    title: "Certified Trichologists",
    description: "Our doctors hold advanced degrees in dermatology and trichology from leading medical institutions.",
  },
  {
    icon: Award,
    title: "Trained Technicians",
    description: "Field specialists undergo 200+ hours of hands-on training before their first independent home visit.",
  },
  {
    icon: Briefcase,
    title: "Clinical Standards",
    description: "We follow WHO-grade sanitation protocols and ICMR guidelines for sample collection and handling.",
  },
];

const equipmentList = [
  {
    icon: Microscope,
    title: "Digital Dermatoscope",
    description: "60x-200x magnification scalp imaging for detailed follicular analysis.",
  },
  {
    icon: Beaker,
    title: "Sample Collection Kit",
    description: "Sterile containers and tools for hair root and scalp sample collection.",
  },
  {
    icon: Thermometer,
    title: "Scalp Health Analyzer",
    description: "Measures moisture, oiliness, and pH levels of the scalp in real time.",
  },
  {
    icon: FileCheck,
    title: "Digital Assessment Tablet",
    description: "Comprehensive questionnaire and photo documentation captured on a secured device.",
  },
];

const benefits = [
  "No travel or waiting room time",
  "Complete privacy in your own space",
  "Same clinical-grade tools as a top clinic",
  "Comfortable and stress-free environment",
  "Family members can join the consultation",
  "Flexible scheduling including weekends",
];

export default function AtHome() {
  usePageMeta({
    title: "At-Home Hair Treatment Experience",
    description: "Experience clinical-grade hair treatment in the comfort of your home. Certified technicians, medical-grade equipment, and personalized care at your doorstep.",
  });

  return (
    <div data-testid="page-at-home" className="min-h-screen bg-background">
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center">
        <img
          src={treatmentHomeVisit}
          alt="At-home hair treatment experience"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center py-10 md:py-14">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold mb-4 text-white"
              data-testid="text-at-home-title"
            >
              The At-Home Experience
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Clinical-grade hair assessment delivered to your doorstep. Professional
              care, absolute privacy, zero compromise on quality.
            </p>
            <Link href="/assessment">
              <Button size="lg" data-testid="link-hero-book">
                Book Your Home Visit
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="How Your Home Visit Works"
              subtitle="A seamless, four-step process designed for your comfort and convenience."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => {
              const StepIcon = step.icon;
              return (
                <ScrollReveal
                  key={step.title}
                  variant="fadeUp"
                  delay={i * 0.1}
                >
                  <Card
                    className="overflow-visible"
                    data-testid={`process-step-${i}`}
                  >
                    <div className="relative">
                      <div className="aspect-[16/9] overflow-hidden rounded-t-md">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                        <StepIcon className="w-5 h-5" />
                      </div>
                      <div className="absolute bottom-3 left-3 w-7 h-7 rounded-full bg-background text-foreground flex items-center justify-center text-xs font-bold shadow-md">
                        {i + 1}
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="text-xs font-medium text-muted-foreground mb-1">
                        Step {i + 1}
                      </div>
                      <h3 className="font-serif text-lg font-semibold mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="What the Technician Does"
              subtitle="A thorough, non-invasive assessment process conducted with care."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <ScrollReveal variant="fadeUp" delay={0}>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-serif text-lg font-semibold mb-4">
                    Sample Collection
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Painless hair strand collection from affected areas",
                      "Scalp surface sampling for microbial analysis",
                      "Digital dermatoscopy imaging (60x magnification)",
                      "Scalp pH and moisture level measurement",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-serif text-lg font-semibold mb-4">
                    Health Questionnaire
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Detailed family history of hair loss patterns",
                      "Nutritional habits and dietary assessment",
                      "Stress, sleep, and lifestyle evaluation",
                      "Current medication and supplement review",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Privacy & Safety Protocols"
              subtitle="Your comfort and data security are our highest priorities."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {privacyProtocols.map((protocol, i) => {
              const ProtocolIcon = protocol.icon;
              return (
                <ScrollReveal key={protocol.title} variant="fadeUp" delay={i * 0.08}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <ProtocolIcon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{protocol.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {protocol.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Professional Credentials"
              subtitle="Our team meets the highest standards in clinical hair care."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {credentials.map((cred, i) => {
              const CredIcon = cred.icon;
              return (
                <ScrollReveal key={cred.title} variant="fadeUp" delay={i * 0.1}>
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <CredIcon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="font-serif text-lg font-semibold mb-2">
                        {cred.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {cred.description}
                      </p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Equipment & Standards"
              subtitle="We bring the clinic to you with professional-grade tools."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {equipmentList.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <ScrollReveal key={item.title} variant="fadeUp" delay={i * 0.08}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                          <ItemIcon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Why Choose At-Home?"
              subtitle="Experience the advantages of professional hair care from your comfort zone."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-6 md:p-8">
                <ul className="grid sm:grid-cols-2 gap-4">
                  {benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-3"
                      data-testid="text-benefit"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal variant="fadeUp">
            <h2
              className="font-serif text-3xl md:text-4xl font-bold mb-4"
              data-testid="text-cta-title"
            >
              Ready for Your At-Home Assessment?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Book your free hair assessment today. A certified specialist will
              visit your home at your preferred time.
            </p>
            <Link href="/assessment">
              <Button size="lg" data-testid="link-cta-book">
                Book Free Assessment
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <PageFaqSection category='at_home' />
    </div>
  );
}
