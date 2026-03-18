import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import femaleHairLossImg from "@assets/female-hair-loss.webp";
import femaleResult1 from "@assets/image_(10)_1772104529825.webp";
import femaleResult2 from "@assets/image_(12)_1772104529823.webp";
import femaleResult3 from "@assets/7c3454fb-29ce-4ebb-ac34-ee3b6f41725a_1772104529825.webp";
import {
  Heart,
  Baby,
  Sun,
  Moon,
  Sparkles,
  Shield,
  Activity,
  AlertTriangle,
  ArrowRight,
  Leaf,
  Droplets,
  Wind,
  Eye,
  Clock,
  CheckCircle,
} from "lucide-react";

const ludwigGrades = [
  {
    grade: "Grade I",
    title: "Early Thinning",
    description: "Thinning on top of the scalp with minimal widening of the part line. Often unnoticed by others but felt by the individual.",
    severity: "Mild",
  },
  {
    grade: "Grade II",
    title: "Moderate Thinning",
    description: "Noticeable thinning with a wider part line and visibly reduced volume. The scalp may become slightly visible through the hair.",
    severity: "Moderate",
  },
  {
    grade: "Grade III",
    title: "Advanced Thinning",
    description: "Extensive thinning across the top of the scalp with a see-through appearance. May require coverage solutions or advanced treatments.",
    severity: "Advanced",
  },
];

const commonCauses = [
  {
    icon: Activity,
    title: "Hormonal Changes",
    description: "Conditions like PCOS, menopause, and thyroid disorders can disrupt the hair growth cycle, leading to diffuse thinning or excessive shedding.",
  },
  {
    icon: Baby,
    title: "Postpartum Hair Loss",
    description: "After pregnancy, dropping estrogen levels can trigger significant hair shedding known as telogen effluvium, typically 3-6 months after delivery.",
  },
  {
    icon: Leaf,
    title: "Nutritional Deficiencies",
    description: "Low levels of iron, vitamin D, and biotin are among the most common nutritional causes of hair loss in women, often easily correctable.",
  },
  {
    icon: Wind,
    title: "Stress & Emotional Factors",
    description: "Chronic stress, emotional trauma, and anxiety can push hair follicles into a resting phase prematurely, causing noticeable thinning.",
  },
  {
    icon: Sparkles,
    title: "Tight Hairstyles",
    description: "Traction alopecia results from sustained tension on hair follicles due to tight ponytails, braids, extensions, or other styling practices.",
  },
  {
    icon: Shield,
    title: "Autoimmune Conditions",
    description: "Conditions like alopecia areata cause the immune system to attack hair follicles, leading to patchy or widespread hair loss.",
  },
];

const lifeStages = [
  {
    icon: Sun,
    stage: "Teens",
    age: "13-19",
    description: "Hormonal fluctuations during puberty may cause early signs of thinning. Often accompanied by hormonal acne and changes in hair texture.",
  },
  {
    icon: Heart,
    stage: "20s-30s",
    age: "20-39",
    description: "Pregnancy, career stress, and styling damage are common triggers. Postpartum shedding and traction alopecia from tight styles may appear.",
  },
  {
    icon: Moon,
    stage: "40s",
    age: "40-49",
    description: "Perimenopause brings hormonal shifts that can cause progressive thinning. Hair may become finer and lose its former density.",
  },
  {
    icon: Droplets,
    stage: "50s+",
    age: "50+",
    description: "Menopause leads to significant hormonal changes. Many women experience noticeable thinning, texture changes, and reduced hair growth rate.",
  },
];

const approachItems = [
  {
    icon: Activity,
    title: "Hormone Panel Analysis",
    description: "Comprehensive blood work to identify hormonal imbalances contributing to hair loss.",
  },
  {
    icon: Leaf,
    title: "Nutritional Optimization",
    description: "Targeted supplementation and dietary guidance to restore essential nutrients for hair growth.",
  },
  {
    icon: Sparkles,
    title: "Scalp Treatments",
    description: "Advanced therapies including PRP (Platelet-Rich Plasma) and mesotherapy to stimulate follicles.",
  },
  {
    icon: Heart,
    title: "Stress Management Guidance",
    description: "Holistic support including stress reduction techniques that positively impact hair health.",
  },
  {
    icon: Eye,
    title: "Follow-up Monitoring",
    description: "Regular check-ins with progress tracking to adjust your treatment plan for optimal results.",
  },
];

const warningSigns = [
  "Your part line is visibly wider than it used to be",
  "Your ponytail feels noticeably thinner",
  "You're finding more hair in your brush or shower drain",
  "Your scalp is becoming visible through your hair",
  "You notice small bald patches or thinning spots",
];

export default function FemaleHairLoss() {
  usePageMeta({
    title: "Female Hair Loss",
    description: "Learn about female hair loss causes, the Ludwig Classification, and gentle treatment approaches at Roota Hair Clinic. Hair loss affects 1 in 3 women.",
  });

  return (
    <div data-testid="page-female-hair-loss">
      <section className="relative py-10 md:py-14 overflow-hidden" data-testid="section-hero">
        <div className="absolute inset-0">
          <img
            src={femaleHairLossImg}
            alt="Female hair loss awareness"
            className="w-full h-full object-cover"
            data-testid="img-hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <ScrollReveal variant="fadeUp">
            <div className="max-w-2xl">
              <h1
                className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white"
                data-testid="text-hero-title"
              >
                Female Hair Loss
              </h1>
              <p
                className="text-lg text-white/80 mb-4 leading-relaxed"
                data-testid="text-hero-subtitle"
              >
                Hair loss affects 1 in 3 women at some point in their lives. You are not alone, and there are effective solutions. Understanding the causes is the first step toward regaining your confidence.
              </p>
              <p className="text-white/70 mb-8">
                At Roota Hair Clinic, we specialize in gentle, evidence-based treatments designed specifically for women.
              </p>
              <Link href="/assessment">
                <Button size="lg" variant="secondary" data-testid="button-hero-cta">
                  Get Free Assessment
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-ludwig">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Understanding Female Hair Loss"
              subtitle="The Ludwig Classification is the standard system used to describe the pattern and severity of female hair loss. Unlike male pattern baldness, women typically experience diffuse thinning rather than a receding hairline."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {ludwigGrades.map((grade, i) => (
              <ScrollReveal key={grade.grade} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-ludwig-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      <Badge variant="secondary" data-testid={`badge-severity-${i}`}>
                        {grade.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{grade.grade}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-3">
                      {grade.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {grade.description}
                    </p>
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
              title="Common Causes in Women"
              subtitle="Female hair loss has many potential triggers, often interconnected. Identifying the root cause is essential for effective treatment."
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
                    <h3 className="font-serif text-lg font-semibold mb-3">
                      {cause.title}
                    </h3>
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

      <section className="py-8 md:py-12" data-testid="section-life-stages">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Life Stages & Hair Loss"
              subtitle="Hair changes throughout a woman's life. Understanding what to expect at each stage helps you take proactive steps."
            />
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-8">
              {lifeStages.map((stage, i) => (
                <ScrollReveal key={stage.stage} variant={i % 2 === 0 ? "slideRight" : "slideLeft"} delay={0.1 * (i + 1)}>
                  <div
                    className={`flex flex-col md:flex-row items-start gap-6 ${
                      i % 2 === 1 ? "md:flex-row-reverse" : ""
                    }`}
                    data-testid={`timeline-stage-${i}`}
                  >
                    <div className={`flex-1 ${i % 2 === 1 ? "md:text-right" : ""}`}>
                      <Card>
                        <CardContent className="p-6">
                          <div className={`flex items-center gap-3 mb-3 flex-wrap ${i % 2 === 1 ? "md:justify-end" : ""}`}>
                            <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                              <stage.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-serif text-lg font-semibold">{stage.stage}</h3>
                              <p className="text-xs text-muted-foreground">Ages {stage.age}</p>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {stage.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground shrink-0 z-10">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50" data-testid="section-approach">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Our Approach for Women"
              subtitle="We believe in gentle, holistic care that addresses the whole person — not just the symptoms. Every treatment plan is tailored to your unique needs."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {approachItems.map((item, i) => (
              <ScrollReveal key={item.title} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-approach-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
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

      <section className="py-8 md:py-12" data-testid="section-warning-signs">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="When to Seek Help"
              subtitle="If you're experiencing any of these signs, it may be time to consult a specialist. Early intervention leads to better outcomes."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <Card data-testid="card-warning-signs">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6 flex-wrap">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <h3 className="font-serif text-lg font-semibold">Warning Signs to Watch For</h3>
                </div>
                <ul className="space-y-4">
                  {warningSigns.map((sign, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3"
                      data-testid={`warning-sign-${i}`}
                    >
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{sign}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-card" data-testid="section-female-results">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Results for Female Hair Loss"
              subtitle="Real before-and-after transformations from female patients treated at Roota Hair Clinic."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
            {[
              { src: femaleResult1, label: "Diffuse Thinning Recovery" },
              { src: femaleResult2, label: "Part Line Restoration" },
              { src: femaleResult3, label: "Thickness Improvement" },
            ].map((img, i) => (
              <ScrollReveal key={img.label} variant="fadeUp" delay={0.1 * (i + 1)}>
                <div className="rounded-lg overflow-hidden border bg-card shadow-sm" data-testid={`card-female-result-${i}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img.src}
                      alt={`Female hair loss treatment — ${img.label}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      data-testid={`img-female-result-${i}`}
                    />
                  </div>
                  <p className="text-xs md:text-sm font-medium text-center py-2.5 px-2">{img.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/results">
              <Button variant="outline" size="sm" className="gap-2" data-testid="button-see-more-results-female">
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
            <Heart className="w-10 h-10 text-primary-foreground/60 mx-auto mb-4" />
            <h2
              className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
              data-testid="text-cta-title"
            >
              You're Not Alone
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto" data-testid="text-cta-subtitle">
              Millions of women experience hair loss, and effective help is available. Take the first step toward understanding your hair health with a personalized assessment.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-female-cta"
              >
                Book Your Free Assessment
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
