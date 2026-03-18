import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Droplets,
  Leaf,
  Microscope,
  Pill,
  ArrowRight,
  CircleDot,
  TrendingDown,
  ShieldCheck,
  Salad,
  Brain,
  Moon,
  Dumbbell,
} from "lucide-react";

const hairCyclePhases = [
  {
    name: "Anagen",
    subtitle: "Growth Phase",
    duration: "2-7 years",
    description:
      "Active growth phase where hair follicle cells rapidly divide. About 85-90% of hair is in this phase at any time.",
    color: "bg-primary/10 dark:bg-primary/20",
    iconColor: "text-primary",
    widthPercent: 70,
  },
  {
    name: "Catagen",
    subtitle: "Transition Phase",
    duration: "2-3 weeks",
    description:
      "The follicle shrinks and detaches from the blood supply. Hair growth slows and the outer root sheath shrinks.",
    color: "bg-accent",
    iconColor: "text-muted-foreground",
    widthPercent: 10,
  },
  {
    name: "Telogen",
    subtitle: "Resting Phase",
    duration: "3-4 months",
    description:
      "Hair rests while new hair begins to form underneath. At the end of this phase, the old hair sheds naturally.",
    color: "bg-muted",
    iconColor: "text-muted-foreground",
    widthPercent: 20,
  },
];

const dhtFactors = [
  {
    icon: Microscope,
    title: "What is DHT?",
    description:
      "Dihydrotestosterone (DHT) is a hormone derived from testosterone via the enzyme 5-alpha reductase. It binds to receptors in hair follicles, causing them to miniaturize over time.",
  },
  {
    icon: TrendingDown,
    title: "Follicle Miniaturization",
    description:
      "DHT causes susceptible hair follicles to progressively shrink. Each growth cycle produces thinner, shorter hair until the follicle can no longer produce visible hair.",
  },
  {
    icon: ShieldCheck,
    title: "Genetic Sensitivity",
    description:
      "Not all follicles are equally sensitive to DHT. Hair at the temples and crown tends to be most susceptible, while hair at the back of the head is usually resistant.",
  },
];

const nutritionFactors = [
  {
    icon: Salad,
    title: "Iron & Ferritin",
    description:
      "Iron deficiency is one of the most common nutritional causes of hair loss, particularly in women. Ferritin stores are essential for healthy follicle function.",
  },
  {
    icon: Leaf,
    title: "Biotin & B-Vitamins",
    description:
      "B-vitamins play a critical role in keratin production. Biotin deficiency can lead to hair thinning and brittle nails.",
  },
  {
    icon: Droplets,
    title: "Zinc & Selenium",
    description:
      "These trace minerals support hair tissue growth and repair. Deficiency can disrupt the hair cycle and increase shedding.",
  },
  {
    icon: Brain,
    title: "Omega-3 Fatty Acids",
    description:
      "Essential fats nourish hair follicles and support scalp health. They also reduce inflammation that can contribute to hair loss.",
  },
  {
    icon: Moon,
    title: "Vitamin D",
    description:
      "Vitamin D receptors in hair follicles play a role in the anagen phase. Low levels are linked to alopecia and increased hair shedding.",
  },
  {
    icon: Dumbbell,
    title: "Protein",
    description:
      "Hair is primarily made of keratin protein. Insufficient protein intake can cause hair to enter the telogen phase prematurely.",
  },
];

const treatmentApproaches = [
  {
    title: "Topical Treatments",
    items: [
      "Minoxidil solutions and foams",
      "DHT-blocking serums",
      "Growth peptide treatments",
      "Scalp nourishing oils",
    ],
  },
  {
    title: "Oral Treatments",
    items: [
      "Finasteride (prescription)",
      "Nutritional supplements",
      "Biotin and vitamin complexes",
      "Anti-inflammatory agents",
    ],
  },
  {
    title: "Advanced Therapies",
    items: [
      "PRP (Platelet-Rich Plasma)",
      "Low-level laser therapy",
      "Microneedling with growth factors",
      "Mesotherapy injections",
    ],
  },
  {
    title: "Lifestyle Interventions",
    items: [
      "Stress management protocols",
      "Dietary optimization plans",
      "Sleep hygiene improvement",
      "Scalp care routines",
    ],
  },
];

export default function Science() {
  usePageMeta({
    title: "The Science Behind Hair Health",
    description: "Learn about hair growth cycles, DHT-mediated hair loss, and the clinical research backing Roota Hair Clinic's treatment protocols.",
  });

  return (
    <div data-testid="page-science">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6"
              data-testid="text-science-title"
            >
              The Science of Hair Health
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Understanding the biology behind hair growth and loss is the first
              step toward effective treatment. Our approach is rooted in
              dermatological science and clinical evidence.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="The Hair Growth Cycle"
              subtitle="Every strand of hair goes through a continuous cycle of growth, transition, and rest. Disruptions at any phase can lead to hair loss."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div
              className="flex rounded-md overflow-hidden mb-10"
              data-testid="diagram-hair-cycle-bar"
            >
              {hairCyclePhases.map((phase) => (
                <div
                  key={phase.name}
                  className={`${phase.color} py-3 text-center text-sm font-medium`}
                  style={{ width: `${phase.widthPercent}%` }}
                >
                  <span className="hidden sm:inline">{phase.name}</span>
                  <span className="sm:hidden text-xs">{phase.name.charAt(0)}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {hairCyclePhases.map((phase, i) => (
              <ScrollReveal key={phase.name} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-phase-${phase.name.toLowerCase()}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-md ${phase.color} flex items-center justify-center`}
                      >
                        <CircleDot className={`w-5 h-5 ${phase.iconColor}`} />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold">
                          {phase.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {phase.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {phase.description}
                    </p>
                    <p className="text-xs font-medium text-primary">
                      Duration: {phase.duration}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="DHT & Hair Loss"
              subtitle="Androgenetic alopecia, the most common form of hair loss, is driven by the hormone DHT. Understanding this mechanism is key to effective treatment."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {dhtFactors.map((factor, i) => (
              <ScrollReveal key={factor.title} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-dht-${i}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4">
                      <factor.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-3">
                      {factor.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {factor.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Nutrition & Hair Health"
              subtitle="What you eat directly impacts your hair. Nutritional deficiencies are a leading cause of preventable hair loss."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nutritionFactors.map((factor, i) => (
              <ScrollReveal key={factor.title} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-nutrition-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                        <factor.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">{factor.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {factor.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Treatment Approaches"
              subtitle="Modern hair restoration combines multiple approaches for the best results. Our doctors create personalized treatment plans based on your specific condition."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {treatmentApproaches.map((approach, i) => (
              <ScrollReveal key={approach.title} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-treatment-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Pill className="w-5 h-5 text-primary" />
                      <h3 className="font-serif text-lg font-semibold">
                        {approach.title}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {approach.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Get a Personalized Assessment
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Our dermatologists will analyze your specific condition and
              create a treatment plan backed by science.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-science-cta"
              >
                Book Free Assessment
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <MedicalDisclaimer />
        </div>
      </section>
    </div>
  );
}
