import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { PageFaqSection } from '@/components/page-faq';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import hairTransplantImg from "@assets/hair-transplant.webp";
import transplantResult1 from "@assets/8103fd63-7906-4638-97ac-2f1761eb743c_1772104529826.webp";
import transplantResult2 from "@assets/image_(1)_1772104529826.webp";
import transplantResult3 from "@assets/image_(5)_1772104529826.webp";
import {
  Scissors,
  Clock,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  TrendingUp,
  Star,
  ArrowRight,
  Users,
  Home,
  DollarSign,
  Stethoscope,
  Target,
  Syringe,
  HeartPulse,
  XCircle,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const fueFeatures = [
  "Individual follicle extraction",
  "Minimal scarring",
  "Faster recovery",
  "Ideal for small/medium areas",
  "Natural results",
];

const futFeatures = [
  "Strip method extraction",
  "Higher graft yield per session",
  "Linear scar (easily hidden)",
  "Ideal for large areas",
  "Cost-effective option",
];

const comparisonData = [
  { label: "Recovery Time", fue: "5-7 days", fut: "10-14 days" },
  { label: "Scarring", fue: "Tiny dot scars (barely visible)", fut: "Linear scar (hidden by hair)" },
  { label: "Pain Level", fue: "Minimal", fut: "Moderate" },
  { label: "Cost Range", fue: "Higher per graft", fut: "Lower per graft" },
  { label: "Best For", fue: "Small to medium areas", fut: "Large coverage areas" },
  { label: "Session Duration", fue: "6-8 hours", fut: "4-6 hours" },
];

const idealCandidates = [
  "Sufficient donor hair density",
  "Stable hair loss pattern",
  "Realistic expectations about results",
  "Good overall health",
  "Age 25 or older",
];

const notIdealCandidates = [
  "Active or rapidly progressing hair loss",
  "Insufficient donor area",
  "Certain medical conditions (uncontrolled diabetes, blood disorders)",
];

const procedureSteps = [
  {
    icon: Stethoscope,
    title: "Consultation & Planning",
    description: "Detailed scalp analysis, hairline design, and personalized treatment plan creation with your surgeon.",
  },
  {
    icon: Target,
    title: "Donor Area Preparation",
    description: "The donor area is trimmed and locally anesthetized for a comfortable, pain-free experience.",
  },
  {
    icon: Scissors,
    title: "Graft Extraction",
    description: "Individual follicular units are carefully extracted using precision micro-punch tools.",
  },
  {
    icon: Syringe,
    title: "Recipient Site Creation",
    description: "Tiny incisions are made in the recipient area following the natural hair growth angle and direction.",
  },
  {
    icon: HeartPulse,
    title: "Graft Placement",
    description: "Each graft is meticulously placed into the recipient sites to ensure natural density and coverage.",
  },
  {
    icon: Shield,
    title: "Post-Op Care",
    description: "Detailed aftercare instructions, medications, and scheduled follow-up visits to monitor your progress.",
  },
];

const recoveryTimeline = [
  { period: "Day 1-3", title: "Initial Recovery", description: "Rest at home, mild swelling and redness in treated areas. Pain is minimal with prescribed medication.", color: "bg-red-100 dark:bg-red-900/30", dot: "bg-red-500" },
  { period: "Week 1", title: "Early Healing", description: "Small scabs form around transplanted grafts. Avoid touching or scratching the area.", color: "bg-orange-100 dark:bg-orange-900/30", dot: "bg-orange-500" },
  { period: "Week 2-3", title: "Scabs Resolve", description: "Scabs naturally fall off. You can gently wash your hair. Most people return to normal activities.", color: "bg-yellow-100 dark:bg-yellow-900/30", dot: "bg-yellow-500" },
  { period: "Month 1-3", title: "Shedding Phase", description: "Transplanted hair sheds — this is completely normal and expected. New follicles are establishing themselves.", color: "bg-blue-100 dark:bg-blue-900/30", dot: "bg-blue-500" },
  { period: "Month 4-6", title: "New Growth Begins", description: "New hair starts growing from transplanted follicles. You'll notice thin, fine hair appearing.", color: "bg-emerald-100 dark:bg-emerald-900/30", dot: "bg-emerald-500" },
  { period: "Month 8-12", title: "Full Results Visible", description: "Hair thickens and matures to its final texture and density. Full results are typically visible by 12 months.", color: "bg-primary/10 dark:bg-primary/20", dot: "bg-primary" },
];

const whyChooseRoota = [
  { icon: Users, title: "Expert Surgeons", description: "Board-certified hair restoration specialists with thousands of successful procedures." },
  { icon: Scissors, title: "Advanced FUE Technology", description: "State-of-the-art micro-punch extraction tools for maximum graft survival rates." },
  { icon: Target, title: "Natural Hairline Design", description: "Artistic hairline design that complements your facial structure and age." },
  { icon: Home, title: "Home-Based Follow-Ups", description: "Convenient post-procedure check-ups at your home for a comfortable recovery." },
  { icon: DollarSign, title: "Transparent Pricing", description: "Clear, upfront pricing with no hidden costs. Flexible payment plans available." },
];

const faqItems = [
  { question: "How long does the procedure take?", answer: "A typical FUE hair transplant takes 6-8 hours depending on the number of grafts. FUT procedures are usually 4-6 hours. The procedure is performed under local anesthesia, and you'll be comfortable throughout." },
  { question: "Is it painful?", answer: "The procedure itself is virtually painless thanks to local anesthesia. You may feel mild discomfort during the numbing injections. Post-procedure, most patients report minimal pain that is easily managed with prescribed medication." },
  { question: "How many grafts will I need?", answer: "The number of grafts depends on the area of hair loss, desired density, and your donor hair availability. During your consultation, our surgeon will provide an exact estimate. Typical procedures range from 1,500 to 4,000 grafts." },
  { question: "When will I see results?", answer: "Initial growth begins around month 4-6. The transplanted hair will continue to thicken and mature, with full results typically visible at 10-12 months post-procedure." },
  { question: "Will it look natural?", answer: "Absolutely. Our surgeons design hairlines that match your facial proportions and follow natural growth patterns. Individual follicle placement ensures the most natural-looking results possible." },
  { question: "What about maintenance?", answer: "Transplanted hair is permanent and grows like your natural hair — you can cut, style, and color it normally. Some patients may benefit from supplementary treatments like PRP or minoxidil to maintain non-transplanted hair." },
];

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Card data-testid={`card-faq-${index}`}>
      <CardContent className="p-0">
        <button
          className="w-full flex items-center justify-between gap-4 p-6 text-left"
          onClick={() => setOpen(!open)}
          data-testid={`button-faq-toggle-${index}`}
        >
          <span className="font-serif text-lg font-semibold">{question}</span>
          <ChevronDown className={`w-5 h-5 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <div className="px-6 pb-6 pt-0">
            <p className="text-muted-foreground leading-relaxed" data-testid={`text-faq-answer-${index}`}>{answer}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function HairTransplant() {
  usePageMeta({
    title: "Hair Transplant - FUE & FUT Procedures",
    description: "Learn about hair transplant options at Roota Hair Clinic. Compare FUE vs FUT procedures, understand the process, recovery timeline, and start your consultation.",
  });

  return (
    <div data-testid="page-hair-transplant">
      <section className="relative py-10 md:py-14 overflow-hidden" data-testid="section-hero">
        <div className="absolute inset-0">
          <img
            src={hairTransplantImg}
            alt="Hair transplant procedure at Roota Hair Clinic"
            className="w-full h-full object-cover"
            data-testid="img-hero"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <ScrollReveal variant="fadeUp">
            <div className="max-w-2xl">
              <Badge variant="secondary" className="mb-4" data-testid="badge-hero">
                Permanent Solution
              </Badge>
              <h1
                className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white"
                data-testid="text-hero-title"
              >
                Hair Transplant
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-xl mb-8" data-testid="text-hero-subtitle">
                Restore your hair permanently with natural-looking results. Our advanced transplant techniques deliver
                density, coverage, and confidence that lasts a lifetime.
              </p>
              <Link href="/assessment">
                <Button size="lg" variant="secondary" data-testid="button-hero-cta">
                  Book Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-comparison">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="FUE vs FUT Comparison"
              subtitle="Two proven techniques, each with unique advantages. Our surgeons will recommend the best approach based on your specific needs."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <ScrollReveal variant="fadeUp" delay={0.1}>
              <Card data-testid="card-fue">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                      <Scissors className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold">FUE</h3>
                      <p className="text-xs text-muted-foreground">Follicular Unit Extraction</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {fueFeatures.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.2}>
              <Card data-testid="card-fut">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold">FUT</h3>
                      <p className="text-xs text-muted-foreground">Follicular Unit Transplantation</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {futFeatures.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fadeUp" delay={0.3}>
            <Card data-testid="card-comparison-table">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full" data-testid="table-comparison">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4 font-serif font-semibold">Feature</th>
                        <th className="text-left p-4 font-serif font-semibold">FUE</th>
                        <th className="text-left p-4 font-serif font-semibold">FUT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonData.map((row, i) => (
                        <tr key={row.label} className={i < comparisonData.length - 1 ? "border-b" : ""} data-testid={`row-comparison-${i}`}>
                          <td className="p-4 font-medium text-sm">{row.label}</td>
                          <td className="p-4 text-sm text-muted-foreground">{row.fue}</td>
                          <td className="p-4 text-sm text-muted-foreground">{row.fut}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50" data-testid="section-candidate">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Am I a Candidate?"
              subtitle="Hair transplant surgery is highly effective for the right candidates. Here's how to know if you qualify."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            <ScrollReveal variant="fadeUp" delay={0.1}>
              <Card data-testid="card-ideal-candidate">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-md bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold">Ideal Candidates</h3>
                  </div>
                  <ul className="space-y-3">
                    {idealCandidates.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.2}>
              <Card data-testid="card-not-ideal-candidate">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-md bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold">May Not Be Ideal</h3>
                  </div>
                  <ul className="space-y-3">
                    {notIdealCandidates.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <XCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-muted-foreground">
                    A consultation with our specialists can determine if alternative treatments may be more suitable for you.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-procedure">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="The Procedure"
              subtitle="A step-by-step look at what happens during your hair transplant, from initial consultation to post-operative care."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {procedureSteps.map((step, i) => (
              <ScrollReveal key={step.title} variant="fadeUp" delay={0.08 * (i + 1)}>
                <Card data-testid={`card-procedure-step-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                        <step.icon className="w-5 h-5 text-primary" />
                      </div>
                      <Badge variant="outline" className="no-default-hover-elevate no-default-active-elevate" data-testid={`badge-step-number-${i}`}>
                        Step {i + 1}
                      </Badge>
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50" data-testid="section-recovery">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Recovery Timeline"
              subtitle="Here's what to expect after your hair transplant procedure. Every patient's journey is unique, but this is the typical progression."
            />
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-border" />
            <div className="space-y-6">
              {recoveryTimeline.map((item, i) => (
                <ScrollReveal key={item.period} variant="fadeUp" delay={0.1 * (i + 1)}>
                  <div className="relative pl-12 md:pl-16" data-testid={`timeline-item-${i}`}>
                    <div className={`absolute left-2.5 md:left-4.5 top-6 w-3 h-3 rounded-full ${item.dot} ring-4 ring-background`} />
                    <Card>
                      <CardContent className="p-5">
                        <Badge variant="secondary" className="mb-2 no-default-hover-elevate no-default-active-elevate" data-testid={`badge-timeline-period-${i}`}>
                          <Calendar className="w-3 h-3 mr-1" />
                          {item.period}
                        </Badge>
                        <h3 className="font-serif text-lg font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-why-roota">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Why Choose Roota"
              subtitle="What sets Roota Hair Clinic apart in hair transplant care."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseRoota.map((item, i) => (
              <ScrollReveal key={item.title} variant="fadeUp" delay={0.08 * (i + 1)}>
                <Card data-testid={`card-why-roota-${i}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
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
              title="Frequently Asked Questions"
              subtitle="Get answers to the most common questions about hair transplant procedures."
            />
          </ScrollReveal>

          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <ScrollReveal key={item.question} variant="fadeUp" delay={0.05 * (i + 1)}>
                <FAQItem question={item.question} answer={item.answer} index={i} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-card" data-testid="section-transplant-results">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Hair Transplant Results"
              subtitle="Real before-and-after transformations from patients who underwent hair transplant at Roota Hair Clinic."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
            {[
              { src: transplantResult1, label: "Advanced Transplant" },
              { src: transplantResult2, label: "8-Month Post-Procedure" },
              { src: transplantResult3, label: "Full Restoration" },
            ].map((img, i) => (
              <ScrollReveal key={img.label} variant="fadeUp" delay={0.1 * (i + 1)}>
                <div className="rounded-lg overflow-hidden border bg-card shadow-sm" data-testid={`card-transplant-result-${i}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img.src}
                      alt={`Hair transplant result — ${img.label}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      data-testid={`img-transplant-result-${i}`}
                    />
                  </div>
                  <p className="text-xs md:text-sm font-medium text-center py-2.5 px-2">{img.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/results">
              <Button variant="outline" size="sm" className="gap-2" data-testid="button-see-more-results-transplant">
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
            <Star className="w-10 h-10 text-primary-foreground/60 mx-auto mb-4" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4" data-testid="text-cta-title">
              Start Your Consultation
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto" data-testid="text-cta-subtitle">
              Take the first step toward permanent hair restoration. Our specialists will create a personalized plan tailored to your needs.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-cta-assessment"
              >
                Book Free Assessment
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

      <PageFaqSection category='transplant' />
    </div>
  );
}
