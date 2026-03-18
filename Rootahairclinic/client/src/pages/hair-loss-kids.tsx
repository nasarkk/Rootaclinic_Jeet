import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import kidsHairLossImg from "@assets/kids-hair-loss.webp";
import {
  Baby,
  Heart,
  Shield,
  Smile,
  AlertTriangle,
  BookOpen,
  Stethoscope,
  ArrowRight,
  CircleDot,
  Bug,
  Hand,
  Wind,
  Ribbon,
  Apple,
  Home,
  Microscope,
  Gamepad2,
  GraduationCap,
  Sparkles,
  Activity,
} from "lucide-react";

const conditions = [
  {
    icon: CircleDot,
    title: "Alopecia Areata",
    description:
      "An autoimmune condition causing round, smooth bald patches. The immune system mistakenly attacks hair follicles, but the follicles remain alive.",
    ageRange: "Ages 2-16",
    outlook: "Often self-resolving",
    outlookColor: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
  },
  {
    icon: Bug,
    title: "Tinea Capitis",
    description:
      "A fungal infection of the scalp that causes scaly, itchy patches and broken hair shafts. Highly treatable once properly diagnosed.",
    ageRange: "Ages 3-14",
    outlook: "Treatable with antifungals",
    outlookColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
  },
  {
    icon: Hand,
    title: "Trichotillomania",
    description:
      "A stress-related hair-pulling habit where children repeatedly pull or twist their hair. Often linked to anxiety or emotional distress.",
    ageRange: "Ages 6-12",
    outlook: "Behavioral therapy",
    outlookColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300",
  },
  {
    icon: Wind,
    title: "Telogen Effluvium",
    description:
      "Temporary hair shedding that occurs after illness, fever, surgery, or emotional stress. Hair follicles enter the resting phase simultaneously.",
    ageRange: "All ages",
    outlook: "Self-resolving",
    outlookColor: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
  },
  {
    icon: Ribbon,
    title: "Traction Alopecia",
    description:
      "Gradual hair loss caused by tight hairstyles such as ponytails, braids, or buns that pull on the hair over time. Completely preventable with gentle styling.",
    ageRange: "All ages",
    outlook: "Preventable",
    outlookColor: "bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300",
  },
  {
    icon: Apple,
    title: "Nutritional Deficiency",
    description:
      "Hair loss due to inadequate iron, zinc, or biotin in a child's diet. Growing children have higher nutritional demands that can affect hair health.",
    ageRange: "All ages",
    outlook: "Dietary correction",
    outlookColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
  },
];

const warningSignsData = [
  { icon: CircleDot, text: "Sudden bald patches appearing without explanation" },
  { icon: AlertTriangle, text: "Scalp redness, scaling, or flaking" },
  { icon: Activity, text: "Pain, itching, or burning on the scalp" },
  { icon: Stethoscope, text: "Hair loss accompanied by other symptoms like fatigue or weight changes" },
  { icon: Microscope, text: "Broken hair shafts or black dots on the scalp" },
  { icon: Heart, text: "Emotional distress or anxiety related to hair loss" },
];

const gentleApproach = [
  {
    icon: Home,
    title: "Home Visits",
    description: "No scary clinic visits. Our specialists come to your home so your child feels safe and comfortable.",
  },
  {
    icon: Microscope,
    title: "Non-Invasive Testing",
    description: "Gentle examination techniques designed specifically for young patients, with no painful procedures.",
  },
  {
    icon: Gamepad2,
    title: "Play-Friendly Environment",
    description: "We make appointments feel like a friendly visit, using age-appropriate language and a calm approach.",
  },
  {
    icon: GraduationCap,
    title: "Parent Education",
    description: "We empower you with knowledge about your child's condition, treatment options, and what to expect.",
  },
  {
    icon: Sparkles,
    title: "Gentle Treatments",
    description: "Child-safe, evidence-based treatments with minimal side effects. We prioritize your child's comfort always.",
  },
  {
    icon: Activity,
    title: "Regular Monitoring",
    description: "Ongoing follow-ups to track progress and adjust treatment plans as your child grows and responds.",
  },
];

const faqItems = [
  {
    question: "Is hair loss in children common?",
    answer:
      "Hair loss in children is more common than many parents realize. It affects approximately 3% of all pediatric visits. While it can be alarming, most causes of childhood hair loss are treatable and many resolve on their own with time and proper care.",
  },
  {
    question: "Will my child's hair grow back?",
    answer:
      "In the majority of cases, yes. Conditions like telogen effluvium and many cases of alopecia areata resolve naturally. Fungal infections respond well to treatment, and nutritional causes can be corrected with dietary changes. Our specialists will give you an honest assessment of your child's specific situation.",
  },
  {
    question: "Are treatments safe for children?",
    answer:
      "Absolutely. We only recommend treatments that have been proven safe for pediatric patients. Our approach prioritizes gentle, non-invasive methods first. Any treatment plan is carefully tailored to your child's age, condition, and overall health, and we always discuss options thoroughly with parents.",
  },
  {
    question: "How can I help at home?",
    answer:
      "You can support your child by ensuring a balanced, nutrient-rich diet, using gentle hair care products, avoiding tight hairstyles, and creating a stress-free environment. Most importantly, be reassuring and avoid drawing excessive attention to the hair loss, as emotional wellbeing plays a significant role in recovery.",
  },
  {
    question: "When should I worry?",
    answer:
      "Seek professional advice if hair loss is sudden or widespread, if you notice scalp redness or scaling, if your child complains of pain or itching, if hair loss is accompanied by other symptoms, or if your child is showing signs of emotional distress. Early evaluation helps rule out underlying conditions and provides peace of mind.",
  },
];

export default function HairLossKids() {
  usePageMeta({
    title: "Hair Loss in Children",
    description:
      "Compassionate care for children experiencing hair loss. Learn about common causes, when to see a doctor, and our gentle, child-friendly approach at Roota Hair Clinic.",
  });

  return (
    <div data-testid="page-hair-loss-kids">
      <section className="relative py-10 md:py-14 overflow-hidden" data-testid="section-hero">
        <div className="absolute inset-0">
          <img
            src={kidsHairLossImg}
            alt="Caring for children with hair loss"
            className="w-full h-full object-cover"
            data-testid="img-hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <ScrollReveal variant="fadeUp">
            <Badge className="mb-4 no-default-hover-elevate no-default-active-elevate" data-testid="badge-hero">
              <Baby className="w-3 h-3 mr-1" />
              Pediatric Hair Care
            </Badge>
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white"
              data-testid="text-hero-title"
            >
              Hair Loss in Children
            </h1>
            <p
              className="text-lg text-white/80 max-w-2xl mx-auto mb-8"
              data-testid="text-hero-subtitle"
            >
              Seeing your child lose hair can be frightening, but you are not
              alone. Most childhood hair loss is treatable, and we are here to
              guide your family with compassion and expertise every step of the
              way.
            </p>
            <Link href="/assessment">
              <Button size="lg" variant="secondary" data-testid="button-hero-cta">
                Book a Gentle Assessment
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-conditions">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Common Conditions"
              subtitle="Understanding the cause of your child's hair loss is the first step toward effective treatment. Here are the most common conditions we see in young patients."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {conditions.map((condition, i) => (
              <ScrollReveal key={condition.title} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-condition-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                        <condition.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold" data-testid={`text-condition-title-${i}`}>
                          {condition.title}
                        </h3>
                        <Badge variant="outline" className="mt-1 text-xs no-default-hover-elevate no-default-active-elevate" data-testid={`badge-age-range-${i}`}>
                          {condition.ageRange}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3" data-testid={`text-condition-desc-${i}`}>
                      {condition.description}
                    </p>
                    <span
                      className={`inline-block text-xs font-medium px-2 py-1 rounded-md ${condition.outlookColor}`}
                      data-testid={`badge-outlook-${i}`}
                    >
                      {condition.outlook}
                    </span>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50" data-testid="section-warning-signs">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="When to See a Doctor"
              subtitle="While many causes of childhood hair loss are harmless, certain signs warrant prompt professional attention. Trust your instincts as a parent."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {warningSignsData.map((sign, i) => (
              <ScrollReveal key={i} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-warning-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-md bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                        <sign.icon className="w-5 h-5 text-amber-700 dark:text-amber-400" />
                      </div>
                      <p className="text-sm leading-relaxed pt-2" data-testid={`text-warning-${i}`}>
                        {sign.text}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-gentle-approach">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Our Gentle Approach"
              subtitle="Children are not small adults. Our pediatric hair care process is designed to be comforting, non-threatening, and effective for young patients."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gentleApproach.map((item, i) => (
              <ScrollReveal key={item.title} variant="fadeUp" delay={0.05 * (i + 1)}>
                <Card data-testid={`card-approach-${i}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2" data-testid={`text-approach-title-${i}`}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-approach-desc-${i}`}>
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50" data-testid="section-faq">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Parent FAQ"
              subtitle="We understand you have questions. Here are answers to the concerns we hear most often from parents."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} data-testid={`accordion-faq-${i}`}>
                  <AccordionTrigger className="text-left font-medium" data-testid={`trigger-faq-${i}`}>
                    <span className="flex items-center gap-3">
                      <BookOpen className="w-4 h-4 text-primary shrink-0" />
                      {item.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent data-testid={`content-faq-${i}`}>
                    <p className="text-sm text-muted-foreground leading-relaxed pl-7">
                      {item.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary" data-testid="section-cta">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <Heart className="w-10 h-10 text-primary-foreground/80 mx-auto mb-4" />
            <h2
              className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4"
              data-testid="text-cta-title"
            >
              Your Child's Comfort Comes First
            </h2>
            <p
              className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto"
              data-testid="text-cta-subtitle"
            >
              Our compassionate team specializes in making young patients feel
              safe and cared for. Let us help your family find answers and peace
              of mind.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-kids-cta"
              >
                Book a Gentle Assessment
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
