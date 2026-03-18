import { useState } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import hairDiseasesImg from "@assets/hair-diseases.webp";
import {
  Microscope,
  AlertTriangle,
  Shield,
  Search,
  Stethoscope,
  Activity,
  ArrowRight,
  Eye,
  FlaskConical,
  Hand,
  Clock,
  CalendarCheck,
  Siren,
} from "lucide-react";

type Category = "All" | "Hair Loss" | "Scalp Conditions" | "Infections" | "Inflammatory";

const categories: Category[] = ["All", "Hair Loss", "Scalp Conditions", "Infections", "Inflammatory"];

interface Disease {
  name: string;
  medicalName: string;
  category: Category;
  description: string;
  symptoms: string[];
  causes: string;
  whoItAffects: string;
  treatmentAtRoota: string;
}

const diseases: Disease[] = [
  {
    name: "Androgenetic Alopecia",
    medicalName: "Male/Female Pattern Baldness",
    category: "Hair Loss",
    description:
      "The most common form of hair loss, caused by genetic sensitivity to DHT. It leads to progressive thinning following a predictable pattern — receding hairline and crown thinning in men, diffuse thinning along the part line in women.",
    symptoms: [
      "Gradual thinning on top of head",
      "Receding hairline (men)",
      "Widening part line (women)",
      "Miniaturized, fine hairs",
    ],
    causes: "Genetic predisposition combined with hormonal (DHT) activity on susceptible follicles.",
    whoItAffects: "Up to 50% of men by age 50 and 40% of women by menopause.",
    treatmentAtRoota: "Personalized DHT-blocking protocols, PRP therapy, minoxidil programs, and hair transplant evaluation.",
  },
  {
    name: "Alopecia Areata",
    medicalName: "Autoimmune Patchy Loss",
    category: "Hair Loss",
    description:
      "An autoimmune condition where the immune system mistakenly attacks hair follicles, causing sudden, round patches of hair loss. It can affect the scalp, beard, eyebrows, or any hair-bearing area.",
    symptoms: [
      "Smooth, round bald patches",
      "Exclamation-mark hairs at patch edges",
      "Nail pitting or ridging",
      "Sudden onset of hair loss",
    ],
    causes: "Autoimmune response triggered by stress, genetics, or environmental factors.",
    whoItAffects: "Affects about 2% of the population, often appearing before age 30.",
    treatmentAtRoota: "Immunomodulatory therapy, corticosteroid injections, topical immunotherapy, and PRP treatments.",
  },
  {
    name: "Telogen Effluvium",
    medicalName: "Stress-Related Shedding",
    category: "Hair Loss",
    description:
      "A temporary but distressing form of diffuse hair shedding triggered by physical or emotional stress. A large number of hairs simultaneously enter the resting (telogen) phase and fall out 2-3 months after the triggering event.",
    symptoms: [
      "Excessive daily hair shedding",
      "Diffuse thinning across the scalp",
      "Hair coming out in clumps when washing",
      "No distinct bald patches",
    ],
    causes: "Major stress, surgery, illness, crash dieting, childbirth, medication changes, or hormonal shifts.",
    whoItAffects: "Most common in women aged 30-60, though anyone can be affected after a triggering event.",
    treatmentAtRoota: "Comprehensive blood work, nutritional optimization, stress management, and growth-stimulating therapies.",
  },
  {
    name: "Scalp Psoriasis",
    medicalName: "Chronic Inflammatory Dermatosis",
    category: "Inflammatory",
    description:
      "A chronic autoimmune skin condition that causes rapid skin cell turnover on the scalp, resulting in thick, silvery scales and inflamed, red patches. It can extend beyond the hairline onto the forehead, neck, and ears.",
    symptoms: [
      "Thick, silvery-white scales",
      "Red, inflamed patches",
      "Intense itching and burning",
      "Temporary hair loss in affected areas",
    ],
    causes: "Immune system dysfunction causing accelerated skin cell production, worsened by stress and infections.",
    whoItAffects: "Affects 2-3% of the global population; scalp involvement occurs in about 50% of psoriasis cases.",
    treatmentAtRoota: "Medicated scalp treatments, phototherapy referrals, anti-inflammatory protocols, and scalp care regimens.",
  },
  {
    name: "Seborrheic Dermatitis",
    medicalName: "Dandruff / Chronic Flaking",
    category: "Scalp Conditions",
    description:
      "A common chronic condition causing flaky, scaly patches on the scalp along with redness and itching. It is linked to an overgrowth of Malassezia yeast on the skin and excess sebum production.",
    symptoms: [
      "White or yellowish flakes",
      "Greasy, scaly patches",
      "Redness and irritation",
      "Persistent itching",
    ],
    causes: "Malassezia yeast overgrowth, excess oil production, stress, cold weather, and immune factors.",
    whoItAffects: "Affects up to 5% of the general population; more common in men and those with oily skin.",
    treatmentAtRoota: "Antifungal scalp treatments, medicated shampoo protocols, sebum regulation, and maintenance plans.",
  },
  {
    name: "Tinea Capitis",
    medicalName: "Fungal Scalp Infection",
    category: "Infections",
    description:
      "A contagious fungal infection of the scalp and hair shafts caused by dermatophyte fungi. It can cause patchy hair loss, scaling, and in severe cases, a painful, swollen mass called a kerion.",
    symptoms: [
      "Scaly, itchy patches on the scalp",
      "Black-dot appearance (broken hair shafts)",
      "Swollen, pus-filled areas (kerion)",
      "Enlarged lymph nodes",
    ],
    causes: "Dermatophyte fungi (Trichophyton, Microsporum) spread through direct contact or contaminated items.",
    whoItAffects: "Most common in children aged 3-14, but can affect adults, especially immunocompromised individuals.",
    treatmentAtRoota: "Fungal culture diagnosis, systemic antifungal therapy guidance, scalp decontamination, and follow-up monitoring.",
  },
  {
    name: "Folliculitis",
    medicalName: "Hair Follicle Infection",
    category: "Infections",
    description:
      "An infection or inflammation of hair follicles, appearing as small red bumps or white-headed pimples around follicles. It can be caused by bacteria, fungi, or irritation from shaving and tight hairstyles.",
    symptoms: [
      "Small red or white bumps around follicles",
      "Itching or burning sensation",
      "Tender, painful skin",
      "Crusty sores that don't heal",
    ],
    causes: "Bacterial (Staphylococcus), fungal, or viral infection; friction, shaving, tight clothing, or blocked follicles.",
    whoItAffects: "Anyone can develop folliculitis; higher risk with shaving, hot tub use, or compromised immunity.",
    treatmentAtRoota: "Culture-guided antimicrobial therapy, scalp hygiene protocols, and prevention strategies for recurrence.",
  },
  {
    name: "Lichen Planopilaris",
    medicalName: "Scarring Alopecia",
    category: "Inflammatory",
    description:
      "A form of scarring (cicatricial) alopecia where inflammatory cells destroy hair follicles and replace them with scar tissue. Early detection is critical as the hair loss is permanent once scarring occurs.",
    symptoms: [
      "Patchy hair loss with smooth, shiny skin",
      "Redness and scaling around follicles",
      "Burning or tenderness on the scalp",
      "Loss of follicular openings",
    ],
    causes: "Autoimmune-mediated inflammation targeting hair follicles; exact trigger is unknown.",
    whoItAffects: "More common in women aged 40-60; rare but can affect any age or gender.",
    treatmentAtRoota: "Early intervention with anti-inflammatory agents, immunosuppressive therapy, and ongoing scalp monitoring.",
  },
  {
    name: "Traction Alopecia",
    medicalName: "Styling Damage Alopecia",
    category: "Hair Loss",
    description:
      "Hair loss caused by repeated mechanical stress on follicles from tight hairstyles such as braids, ponytails, buns, or extensions. It typically affects the hairline and temples and is reversible if caught early.",
    symptoms: [
      "Thinning along the hairline and temples",
      "Small bumps on the scalp",
      "Redness and tenderness",
      "Broken hairs of varying lengths",
    ],
    causes: "Chronic tension from tight hairstyles, hair extensions, weaves, chemical relaxers, or heat styling.",
    whoItAffects: "Common in women of all backgrounds who wear tight hairstyles; especially prevalent in certain cultural practices.",
    treatmentAtRoota: "Hairstyle modification counseling, scalp recovery treatments, PRP for follicle regeneration, and growth protocols.",
  },
  {
    name: "Cicatricial Alopecia",
    medicalName: "Scarring Hair Loss",
    category: "Hair Loss",
    description:
      "A group of rare disorders that destroy hair follicles and replace them with scar tissue, causing permanent hair loss. Includes conditions like frontal fibrosing alopecia and central centrifugal cicatricial alopecia.",
    symptoms: [
      "Progressive, permanent hair loss",
      "Smooth, scarred skin in affected areas",
      "Itching, burning, or pain",
      "Absence of visible hair follicles",
    ],
    causes: "Autoimmune destruction, chronic inflammation, infections, or physical trauma to the scalp.",
    whoItAffects: "Affects both men and women; some subtypes are more common in specific ethnic groups.",
    treatmentAtRoota: "Scalp biopsy for accurate diagnosis, aggressive anti-inflammatory treatment, and long-term management plans.",
  },
];

const urgencyLevels = [
  {
    level: "Mild",
    icon: Clock,
    color: "bg-emerald-500/10 dark:bg-emerald-500/20",
    textColor: "text-emerald-700 dark:text-emerald-400",
    badgeVariant: "secondary" as const,
    action: "Monitor at Home",
    description: "Mild dandruff, occasional itching, or slight increase in hair shedding without visible thinning.",
    tips: [
      "Use gentle, sulfate-free shampoos",
      "Maintain a balanced diet rich in iron and biotin",
      "Avoid excessive heat styling",
      "Monitor for any changes over 4-6 weeks",
    ],
  },
  {
    level: "Moderate",
    icon: CalendarCheck,
    color: "bg-amber-500/10 dark:bg-amber-500/20",
    textColor: "text-amber-700 dark:text-amber-400",
    badgeVariant: "secondary" as const,
    action: "Schedule a Consultation",
    description: "Noticeable thinning, persistent flaking, recurrent scalp irritation, or patchy hair loss developing.",
    tips: [
      "Book a dermatologist consultation",
      "Document changes with photos",
      "Note any recent stress, medication, or diet changes",
      "Don't self-medicate with prescription treatments",
    ],
  },
  {
    level: "Urgent",
    icon: Siren,
    color: "bg-red-500/10 dark:bg-red-500/20",
    textColor: "text-red-700 dark:text-red-400",
    badgeVariant: "destructive" as const,
    action: "Seek Immediate Help",
    description: "Rapid hair loss, painful scalp lesions, pus-filled sores, spreading bald patches, or scarring on the scalp.",
    tips: [
      "Seek medical attention promptly",
      "Avoid scratching or picking at affected areas",
      "Do not apply unverified home remedies",
      "Early treatment can prevent permanent damage",
    ],
  },
];

const diagnosticSteps = [
  {
    icon: Stethoscope,
    title: "Clinical Examination",
    description: "Thorough visual and physical examination of the scalp, hair density, and pattern of loss by our dermatologists.",
  },
  {
    icon: Microscope,
    title: "Trichoscopy",
    description: "Non-invasive dermoscopic examination of hair and scalp at high magnification to assess follicle health and activity.",
  },
  {
    icon: FlaskConical,
    title: "Blood Tests",
    description: "Comprehensive blood panel including iron, ferritin, thyroid function, hormones, and vitamin levels to identify underlying causes.",
  },
  {
    icon: Search,
    title: "Scalp Biopsy",
    description: "When needed, a small tissue sample is analyzed to differentiate between scarring and non-scarring forms of alopecia.",
  },
  {
    icon: Hand,
    title: "Pull Test",
    description: "A gentle traction test on hair in different scalp zones to assess the activity and severity of hair shedding.",
  },
];

export default function HairDiseases() {
  usePageMeta({
    title: "Hair & Scalp Diseases",
    description:
      "Learn about common hair and scalp conditions including androgenetic alopecia, alopecia areata, scalp psoriasis, and more. Understand symptoms, causes, and treatments at Roota Hair Clinic.",
  });

  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredDiseases =
    activeCategory === "All"
      ? diseases
      : diseases.filter((d) => d.category === activeCategory);

  return (
    <div data-testid="page-hair-diseases">
      <section className="relative py-10 md:py-14 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={hairDiseasesImg}
            alt="Hair and scalp conditions"
            className="w-full h-full object-cover"
            data-testid="img-hero-hair-diseases"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white"
              data-testid="text-hair-diseases-title"
            >
              Hair & Scalp Diseases
            </h1>
            <p
              className="text-lg text-white/80 max-w-2xl mx-auto mb-8"
              data-testid="text-hair-diseases-subtitle"
            >
              Understanding your condition is the first step toward effective
              treatment. Explore common hair and scalp diseases, their symptoms,
              and how Roota Hair Clinic can help.
            </p>
            <Link href="/assessment">
              <Button size="lg" variant="secondary" data-testid="button-hero-cta">
                Get Expert Diagnosis
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Common Conditions"
              subtitle="Browse hair and scalp conditions by category. Each condition includes symptoms, causes, and our treatment approach."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div
              className="flex flex-wrap justify-center gap-2 mb-10"
              data-testid="filter-categories"
            >
              {categories.map((cat) => (
                <Badge
                  key={cat}
                  className={`cursor-pointer toggle-elevate ${activeCategory === cat ? "toggle-elevated" : ""}`}
                  variant={activeCategory === cat ? "default" : "outline"}
                  onClick={() => setActiveCategory(cat)}
                  data-testid={`badge-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {cat}
                </Badge>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredDiseases.map((disease, i) => (
              <ScrollReveal key={disease.name} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-disease-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
                      <div>
                        <h3 className="font-serif text-lg font-semibold" data-testid={`text-disease-name-${i}`}>
                          {disease.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{disease.medicalName}</p>
                      </div>
                      <Badge variant="secondary" data-testid={`badge-disease-category-${i}`}>
                        {disease.category}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4" data-testid={`text-disease-desc-${i}`}>
                      {disease.description}
                    </p>

                    <div className="mb-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Key Symptoms
                      </p>
                      <ul className="space-y-1">
                        {disease.symptoms.map((s) => (
                          <li
                            key={s}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Causes: </span>
                        <span className="text-muted-foreground">{disease.causes}</span>
                      </div>
                      <div>
                        <span className="font-medium">Who it affects: </span>
                        <span className="text-muted-foreground">{disease.whoItAffects}</span>
                      </div>
                      <div>
                        <span className="font-medium">Treatment at Roota: </span>
                        <span className="text-muted-foreground">{disease.treatmentAtRoota}</span>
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
              title="When to Seek Help"
              subtitle="Not sure if your symptoms warrant a visit? Use this guide to assess the urgency of your condition."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {urgencyLevels.map((level, i) => (
              <ScrollReveal key={level.level} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-urgency-${level.level.toLowerCase()}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-md ${level.color} flex items-center justify-center`}
                      >
                        <level.icon className={`w-5 h-5 ${level.textColor}`} />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold">{level.level}</h3>
                        <Badge variant={level.badgeVariant} data-testid={`badge-urgency-${level.level.toLowerCase()}`}>
                          {level.action}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {level.description}
                    </p>
                    <ul className="space-y-2">
                      {level.tips.map((tip) => (
                        <li
                          key={tip}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <Activity className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
                          {tip}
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

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Our Diagnostic Process"
              subtitle="Accurate diagnosis is the foundation of effective treatment. Here's how our dermatologists identify your condition."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {diagnosticSteps.map((step, i) => (
              <ScrollReveal key={step.title} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-diagnostic-${i}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2">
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

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <Shield className="w-12 h-12 text-primary-foreground/80 mx-auto mb-6" />
            <h2
              className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
              data-testid="text-cta-title"
            >
              Get Your Condition Diagnosed Accurately
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Don't guess — let our expert dermatologists identify your
              condition and create a personalized treatment plan.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-diseases-cta"
              >
                Start Free Assessment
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
