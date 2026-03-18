import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import maleHairLossImg from "@assets/male-hair-loss.webp";
import maleResult1 from "@assets/image_(3)_1772104529826.webp";
import maleResult2 from "@assets/image_(7)_1772104529825.webp";
import maleResult3 from "@assets/image_(4)_1772104529826.webp";
import {
  AlertTriangle,
  Shield,
  Microscope,
  Pill,
  Activity,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowRight,
  Dna,
  Brain,
  Apple,
  HeartPulse,
  Search,
  ClipboardList,
  Zap,
  BarChart3,
} from "lucide-react";

const norwoodStages = [
  { stage: 1, title: "Stage 1", description: "Minimal recession" },
  { stage: 2, title: "Stage 2", description: "Slight recession at temples" },
  { stage: 3, title: "Stage 3", description: "Deep temple recession, M-shape" },
  { stage: 4, title: "Stage 4", description: "Further recession with vertex thinning" },
  { stage: 5, title: "Stage 5", description: "Bridge between temple and vertex thinning" },
  { stage: 6, title: "Stage 6", description: "Extensive loss on top" },
  { stage: 7, title: "Stage 7", description: "Only band of hair remains on sides/back" },
];

const commonCauses = [
  {
    icon: Activity,
    title: "DHT & Hormones",
    description: "Dihydrotestosterone (DHT) binds to hair follicle receptors, causing them to shrink and eventually stop producing visible hair.",
  },
  {
    icon: Dna,
    title: "Genetics & Family History",
    description: "Male pattern baldness is strongly hereditary. If your father or maternal grandfather experienced hair loss, your risk increases significantly.",
  },
  {
    icon: Brain,
    title: "Stress & Lifestyle",
    description: "Chronic stress triggers telogen effluvium, pushing hair follicles prematurely into the resting phase and causing widespread shedding.",
  },
  {
    icon: Apple,
    title: "Poor Nutrition",
    description: "Deficiencies in iron, zinc, biotin, and protein starve follicles of essential nutrients needed for healthy hair growth.",
  },
  {
    icon: Pill,
    title: "Medications",
    description: "Certain medications including blood thinners, antidepressants, and chemotherapy drugs can cause temporary or permanent hair loss.",
  },
  {
    icon: HeartPulse,
    title: "Scalp Conditions",
    description: "Conditions like seborrheic dermatitis, psoriasis, and fungal infections can damage follicles and inhibit healthy hair growth.",
  },
];

const warningSigns = [
  "Receding hairline, especially at the temples",
  "Increased hair shedding on pillow or in shower",
  "Thinning crown or widening part line",
  "Visible scalp through thinning hair",
  "Slower hair growth than usual",
  "Changes in hair texture — finer, weaker strands",
];

const treatmentSteps = [
  {
    step: 1,
    icon: Search,
    title: "Diagnosis",
    description: "Comprehensive scalp analysis using trichoscopy and blood tests to identify the root cause of your hair loss.",
  },
  {
    step: 2,
    icon: ClipboardList,
    title: "Personalized Protocol",
    description: "A tailored plan combining topical treatments, oral medications, and lifestyle modifications for your specific condition.",
  },
  {
    step: 3,
    icon: Zap,
    title: "Active Treatment",
    description: "Advanced therapies including PRP injections, low-level laser therapy, and targeted nutritional supplements.",
  },
  {
    step: 4,
    icon: BarChart3,
    title: "Monitoring",
    description: "Regular follow-up appointments with progress photos and protocol adjustments to ensure optimal results.",
  },
];

const stats = [
  { value: 85, suffix: "%", label: "see visible improvement in 6 months" },
  { value: 60, suffix: "%", label: "of men affected by age 50" },
  { value: 95, suffix: "%", label: "patient satisfaction" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            start = Math.round(eased * target);
            setCount(start);
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          }

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function HairLossMale() {
  usePageMeta({
    title: "Male Hair Loss - Causes, Signs & Treatment",
    description: "Learn about male pattern baldness, its causes, warning signs, and effective treatment options at Roota Hair Clinic. 60% of Indian men experience hair loss by age 50.",
  });

  return (
    <div data-testid="page-hair-loss-male">
      <section className="relative py-10 md:py-14 overflow-hidden" data-testid="section-hero">
        <div className="absolute inset-0">
          <img
            src={maleHairLossImg}
            alt="Male hair loss treatment"
            className="w-full h-full object-cover"
            data-testid="img-hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <ScrollReveal variant="fadeUp">
            <div className="max-w-2xl">
              <Badge variant="secondary" className="mb-4" data-testid="badge-hero">
                Hair Loss in Men
              </Badge>
              <h1
                className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white"
                data-testid="text-hero-title"
              >
                Male Hair Loss
              </h1>
              <p
                className="text-lg md:text-xl text-white/80 max-w-xl mb-8"
                data-testid="text-hero-subtitle"
              >
                Over 60% of Indian men experience noticeable hair loss by age 50.
                Understanding the causes is the first step toward regaining control
                and confidence.
              </p>
              <Link href="/assessment">
                <Button size="lg" variant="secondary" data-testid="button-hero-cta">
                  Start Hair Diagnosis
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-understanding">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Understanding Male Pattern Baldness"
              subtitle="Androgenetic alopecia is the most common cause of hair loss in men, driven by a combination of genetic predisposition and the hormone DHT (dihydrotestosterone)."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <Card className="mb-12" data-testid="card-dht-explanation">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                    <Microscope className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-3">The DHT Mechanism</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Testosterone is converted to DHT by the enzyme 5-alpha reductase. In men
                      genetically predisposed to hair loss, DHT binds to androgen receptors in
                      susceptible hair follicles — primarily at the temples, crown, and frontal
                      scalp. This binding causes follicular miniaturization: each growth cycle
                      produces progressively thinner, shorter, and lighter hairs until the
                      follicle can no longer produce visible hair. The Norwood Scale classifies
                      the progressive stages of this pattern.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.15}>
            <h3
              className="font-serif text-2xl font-semibold text-center mb-8"
              data-testid="text-norwood-title"
            >
              The Norwood Scale
            </h3>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {norwoodStages.map((stage, i) => (
              <ScrollReveal key={stage.stage} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-norwood-stage-${stage.stage}`}>
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-primary">{stage.stage}</span>
                      </div>
                      <h4 className="font-serif font-semibold">{stage.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">{stage.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50" data-testid="section-causes">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Common Causes"
              subtitle="Male hair loss is rarely caused by a single factor. Understanding the contributing causes helps us design more effective treatment plans."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {commonCauses.map((cause, i) => (
              <ScrollReveal key={cause.title} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-cause-${i}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4">
                      <cause.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-3">{cause.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cause.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-warning-signs">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Warning Signs"
              subtitle="Early detection is key to effective treatment. Watch for these common signs of male pattern hair loss."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {warningSigns.map((sign, i) => (
              <ScrollReveal key={sign} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-warning-sign-${i}`}>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    </div>
                    <p className="text-sm font-medium" data-testid={`text-warning-sign-${i}`}>
                      {sign}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50" data-testid="section-treatment">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Our Treatment Approach"
              subtitle="A structured, evidence-based 4-step process tailored to your specific hair loss pattern and severity."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatmentSteps.map((step, i) => (
              <ScrollReveal key={step.title} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-treatment-step-${step.step}`}>
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                    <Badge variant="secondary" className="mb-3" data-testid={`badge-step-${step.step}`}>
                      Step {step.step}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold mb-2">{step.title}</h3>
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

      <section className="py-8 md:py-12" data-testid="section-statistics">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Results That Speak"
              subtitle="Our treatment protocols are backed by clinical outcomes and high patient satisfaction."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-stat-${i}`}>
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl md:text-5xl font-bold text-primary mb-3" data-testid={`text-stat-value-${i}`}>
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid={`text-stat-label-${i}`}>
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-card" data-testid="section-male-results">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Results for Male Hair Loss"
              subtitle="Real before-and-after transformations from male patients treated at Roota Hair Clinic."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
            {[
              { src: maleResult1, label: "Frontal Hair Restoration" },
              { src: maleResult2, label: "Crown Restoration" },
              { src: maleResult3, label: "Hairline Reconstruction" },
            ].map((img, i) => (
              <ScrollReveal key={img.label} variant="fadeUp" delay={0.1 * (i + 1)}>
                <div className="rounded-lg overflow-hidden border bg-card shadow-sm" data-testid={`card-male-result-${i}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img.src}
                      alt={`Male hair loss treatment — ${img.label}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      data-testid={`img-male-result-${i}`}
                    />
                  </div>
                  <p className="text-xs md:text-sm font-medium text-center py-2.5 px-2">{img.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/results">
              <Button variant="outline" size="sm" className="gap-2" data-testid="button-see-more-results-male">
                See More Results
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary" data-testid="section-cta">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <Shield className="w-12 h-12 text-primary-foreground/80 mx-auto mb-6" />
            <h2
              className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
              data-testid="text-cta-title"
            >
              Take the First Step
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto" data-testid="text-cta-subtitle">
              Hair loss is progressive — the sooner you act, the more hair you can
              save. Get a free, confidential assessment from our dermatologists.
            </p>
            <Link href="/assessment">
              <Button size="lg" variant="secondary" data-testid="button-cta-assessment">
                Book Hair Diagnosis
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-16" data-testid="section-disclaimer">
        <div className="container mx-auto px-4 max-w-4xl">
          <MedicalDisclaimer />
        </div>
      </section>
    </div>
  );
}
