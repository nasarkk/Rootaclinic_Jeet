import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { ResultsLightbox } from "@/components/results-lightbox";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  Star,
  ArrowRight,
  Quote,
  Play,
  User,
  TrendingUp,
  Clock,
  CheckCircle,
  Search,
} from "lucide-react";
import type { Testimonial } from "@shared/schema";

const fallbackTestimonials: Partial<Testimonial>[] = [
  { id: 1, name: "Rahul S.", age: 32, gender: "Male", condition: "Male Pattern Baldness", quote: "I was skeptical about the at-home service, but Roota's technician was incredibly professional. After 6 months of treatment, I can see significant regrowth in my crown area.", rating: 5, featured: true },
  { id: 2, name: "Priya M.", age: 28, gender: "Female", condition: "Diffuse Hair Thinning", quote: "Post-pregnancy hair loss was devastating. Roota's doctor analyzed my samples and created a personalized plan. Within 4 months, shedding reduced dramatically.", rating: 5, featured: true },
  { id: 3, name: "Anil K.", age: 45, gender: "Male", condition: "Receding Hairline", quote: "What sets Roota apart is the scientific approach combined with the comfort of home visits. The treatment plan was clear and the results speak for themselves.", rating: 4, featured: true },
  { id: 4, name: "Sneha P.", age: 35, gender: "Female", condition: "Alopecia Areata", quote: "Living in a smaller city, I had limited access to good hair specialists. Roota brought expert dermatological care right to my doorstep.", rating: 5, featured: false },
  { id: 5, name: "Vikram R.", age: 38, gender: "Male", condition: "Stress-Related Hair Loss", quote: "The privacy of getting diagnosed at home was a huge plus for me. No waiting rooms, no judgments. Roota's treatment helped me tackle the root cause.", rating: 4, featured: false },
];

import img1 from "@assets/image_(3)_1772104529826.webp";
import img2 from "@assets/image_(4)_1772104529826.webp";
import img3 from "@assets/image_(7)_1772104529825.webp";
import img4 from "@assets/5993b2bd-7b04-44ff-b102-9ca9db9a56c5_1772104529827.webp";
import img5 from "@assets/image_(10)_1772104529825.webp";
import img6 from "@assets/image_(12)_1772104529823.webp";
import img7 from "@assets/image_(11)_1772104529824.webp";
import img8 from "@assets/f7a7cbf8-b84d-4411-b867-d2c9d676d191_1772104529827.webp";
import img9 from "@assets/7c3454fb-29ce-4ebb-ac34-ee3b6f41725a_1772104529825.webp";
import img10 from "@assets/image_(9)_1772104529825.webp";
import img11 from "@assets/image_(8)_1772104529825.webp";
import img12 from "@assets/8103fd63-7906-4638-97ac-2f1761eb743c_1772104529826.webp";
import img13 from "@assets/image_(1)_1772104529826.webp";
import img14 from "@assets/image_(2)_1772104529826.webp";
import img15 from "@assets/701c0701-5e25-4c15-a64c-e8dfe3dc4be7_1772104529826.webp";
import img16 from "@assets/image_(5)_1772104529826.webp";
import img17 from "@assets/image_(6)_1772104529825.webp";

type Category = "all" | "treatment" | "male" | "female" | "transplant";

const galleryImages: { src: string; alt: string; label: string; category: Category[] }[] = [
  { src: img1, alt: "Male frontal hair regrowth after treatment", label: "Frontal Hair Restoration", category: ["male", "treatment"] },
  { src: img3, alt: "Male crown thinning with dense regrowth", label: "Crown Restoration", category: ["male", "treatment"] },
  { src: img4, alt: "Male vertex baldness hair density improvement", label: "Crown Density Improvement", category: ["male", "treatment"] },
  { src: img5, alt: "Female diffuse thinning scalp coverage restored", label: "Female Diffuse Thinning", category: ["female", "treatment"] },
  { src: img6, alt: "Female hair thinning improved density along part line", label: "Part Line Recovery", category: ["female", "treatment"] },
  { src: img7, alt: "Male crown baldness visible regrowth", label: "Male Crown Regrowth", category: ["male", "treatment"] },
  { src: img8, alt: "Male crown thinning progressive recovery", label: "Progressive Crown Recovery", category: ["male", "treatment"] },
  { src: img9, alt: "Female diffuse hair loss thickness improvement", label: "Female Thickness Restoration", category: ["female", "treatment"] },
  { src: img10, alt: "Male scalp thinning improved coverage", label: "Scalp Coverage Improvement", category: ["male", "treatment"] },
  { src: img11, alt: "Female part line thinning density improvement", label: "Female Part Line Recovery", category: ["female", "treatment"] },
  { src: img14, alt: "Hair loss treatment 5 sessions result", label: "5-Session Treatment Result", category: ["male", "treatment"] },
  { src: img15, alt: "Female scalp thinning regrowth with clinical treatment", label: "Female Clinical Recovery", category: ["female", "treatment"] },
  { src: img17, alt: "Female frontal thinning hairline density improvement", label: "Frontal Density Gain", category: ["female", "treatment"] },
  { src: img2, alt: "Male receding hairline recovery after transplant", label: "Hairline Reconstruction", category: ["male", "transplant"] },
  { src: img12, alt: "Male advanced baldness dramatic transplant result", label: "Advanced Hair Transplant", category: ["male", "transplant"] },
  { src: img13, alt: "Hair transplant 8 months post-procedure result", label: "8-Month Transplant Result", category: ["male", "transplant"] },
  { src: img16, alt: "Male advanced baldness before and after", label: "Advanced Restoration", category: ["male", "transplant"] },
];

const caseStudyImages = [img1, img5, img2];

const caseStudies = [
  {
    id: 1,
    name: "Rahul M.",
    age: 32,
    gender: "Male",
    condition: "Male Pattern Baldness (Grade III)",
    duration: "8 months treatment",
    treatmentPlan: "Combination of minoxidil, finasteride, PRP therapy, and nutritional supplementation",
    results: "Significant regrowth in crown and temple areas. Hair density improved by approximately 60%.",
    timeline: [
      { month: 0, label: "Start", description: "Noticeable thinning at crown and temples" },
      { month: 3, label: "3 Months", description: "Shedding reduced, new vellus hairs visible" },
      { month: 6, label: "6 Months", description: "Visible regrowth, hair thickening across crown" },
    ],
    stats: { densityImprovement: 60, sheddingReduction: 75, satisfactionScore: 95 },
  },
  {
    id: 2,
    name: "Priya S.",
    age: 28,
    gender: "Female",
    condition: "Diffuse Hair Thinning",
    duration: "6 months treatment",
    treatmentPlan: "Iron supplementation, biotin complex, topical minoxidil, and scalp mesotherapy",
    results: "Noticeable improvement in hair volume and thickness. Shedding reduced by 80% within 3 months.",
    timeline: [
      { month: 0, label: "Start", description: "Significant daily shedding, visible scalp" },
      { month: 3, label: "3 Months", description: "Shedding reduced by 80%, improved texture" },
      { month: 6, label: "6 Months", description: "Full volume restored, healthy growth cycle" },
    ],
    stats: { densityImprovement: 55, sheddingReduction: 80, satisfactionScore: 98 },
  },
  {
    id: 3,
    name: "Amit K.",
    age: 45,
    gender: "Male",
    condition: "Advanced Receding Hairline",
    duration: "12 months treatment",
    treatmentPlan: "PRP therapy, low-level laser therapy, topical DHT blockers, and lifestyle optimization",
    results: "Hairline stabilized and moderate regrowth observed. Overall hair quality improved significantly.",
    timeline: [
      { month: 0, label: "Start", description: "Significantly receded hairline, thin coverage" },
      { month: 3, label: "3 Months", description: "Hairline stabilized, no further recession" },
      { month: 6, label: "6 Months", description: "New growth along hairline, improved density" },
    ],
    stats: { densityImprovement: 45, sheddingReduction: 70, satisfactionScore: 92 },
  },
];

const categoryTabs: { value: Category; label: string }[] = [
  { value: "all", label: "All Results" },
  { value: "treatment", label: "Treatment Results" },
  { value: "male", label: "Male Hair Loss" },
  { value: "female", label: "Female Hair Loss" },
  { value: "transplant", label: "Hair Transplant" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" data-testid="display-star-rating">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating
              ? "fill-amber-400 text-amber-400 dark:fill-amber-300 dark:text-amber-300"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

function getEmbedUrl(url: string): string | null {
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card data-testid={`card-testimonial-${testimonial.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="font-medium" data-testid={`text-testimonial-name-${testimonial.id}`}>
                {testimonial.name}
              </h3>
              {testimonial.featured && (
                <Badge variant="secondary" className="text-xs">Featured</Badge>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap text-sm text-muted-foreground">
              {testimonial.age && <span>Age {testimonial.age}</span>}
              {testimonial.gender && (
                <>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
                  <span>{testimonial.gender}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <StarRating rating={testimonial.rating} />

        <div className="mt-4 relative">
          <Quote className="w-4 h-4 text-primary/30 absolute -top-1 -left-1" />
          <p
            className="text-sm text-muted-foreground leading-relaxed pl-4 italic"
            data-testid={`text-testimonial-quote-${testimonial.id}`}
          >
            {testimonial.quote}
          </p>
        </div>

        {testimonial.condition && (
          <div className="mt-4 pt-3 border-t">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Condition:</span>{" "}
              {testimonial.condition}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function TestimonialSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Skeleton className="w-10 h-10 rounded-full" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
        <Skeleton className="h-3 w-20 mb-4" />
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
        </div>
      </CardContent>
    </Card>
  );
}

export default function Results() {
  usePageMeta({
    title: "Real Results & Patient Testimonials",
    description: "See real before-and-after results from Roota Hair Clinic patients. Verified testimonials and case studies showing measurable hair restoration outcomes.",
  });

  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const effectiveTestimonials = testimonials && testimonials.length > 0
    ? testimonials
    : fallbackTestimonials as Testimonial[];
  const featuredTestimonials = effectiveTestimonials.filter((t) => t.featured);
  const allTestimonials = effectiveTestimonials;
  const videoTestimonials = allTestimonials.filter((t) => t.videoUrl);

  const [activeCategory, setActiveCategory] = useState<Category>("treatment");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = activeCategory === "all"
    ? galleryImages
    : galleryImages.filter((img) => img.category.includes(activeCategory));

  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
    setLightboxIndex(0);
  };

  const openLightbox = (filteredIdx: number) => {
    setLightboxIndex(filteredIdx);
    setLightboxOpen(true);
  };

  return (
    <div data-testid="page-results">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6"
              data-testid="text-results-title"
            >
              Real Results, Real People
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See the transformations our patients have experienced. Every
              journey is unique, but the results speak for themselves.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12" data-testid="section-photo-gallery">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Patient Transformations"
              subtitle="Before-and-after results from patients treated at Roota Hair Clinic. Click any image for a closer look."
            />
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.05}>
            <p className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
              Most hair conditions can be treated through clinical therapies before considering surgical options.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div className="flex justify-center gap-2 mb-8 flex-wrap" data-testid="filter-tabs">
              {categoryTabs.map((tab) => (
                <Button
                  key={tab.value}
                  variant={activeCategory === tab.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(tab.value)}
                  data-testid={`button-filter-${tab.value}`}
                >
                  {tab.label}
                  {tab.value !== "all" && (
                    <span className="ml-1.5 text-xs opacity-70">
                      ({galleryImages.filter((img) => img.category.includes(tab.value as Exclude<Category, "all">)).length})
                    </span>
                  )}
                </Button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {filteredImages.map((img, i) => (
              <ScrollReveal key={img.label + activeCategory} variant="fadeUp" delay={0.03 * i}>
                <div
                  className="group cursor-pointer rounded-lg overflow-hidden border bg-card shadow-sm hover:shadow-md transition-all duration-300"
                  onClick={() => openLightbox(i)}
                  data-testid={`card-gallery-${i}`}
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      data-testid={`img-gallery-${i}`}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <Search className="w-6 h-6 text-white opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 h-[40%] w-px bg-white/40" data-testid={`divider-before-after-${i}`} />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none">
                      <div className="flex items-center justify-between px-3 pb-2 pt-4">
                        <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/80 drop-shadow-md" data-testid={`label-before-${i}`}>Before</span>
                        <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/80 drop-shadow-md" data-testid={`label-after-${i}`}>After</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-3 py-2.5">
                    <p className="text-xs md:text-sm font-medium truncate" data-testid={`text-gallery-label-${i}`}>
                      {img.label}
                    </p>
                    <div className="flex gap-1 mt-1">
                      {img.category.map((cat) => (
                        <Badge key={cat} variant="secondary" className="text-[10px] px-1.5 py-0 no-default-hover-elevate">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="text-xs text-muted-foreground text-center mt-6 italic">
            Results may vary. Images show actual patient outcomes with consent.
          </p>

          <ScrollReveal variant="fadeUp" delay={0.2}>
            <div className="mt-12 text-center bg-accent/30 dark:bg-accent/50 rounded-xl p-8">
              <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3">
                Book a Diagnostic Hair Assessment
              </h3>
              <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                Get a personalized diagnosis and treatment plan from our expert dermatologists.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/assessment">
                  <Button size="lg" data-testid="button-gallery-cta-assessment">
                    Book Hair Diagnosis
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/assessment">
                  <Button size="lg" variant="outline" data-testid="button-gallery-cta-upload">
                    Upload Hair Photos for Analysis
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ResultsLightbox
        images={filteredImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Case Studies"
              subtitle="Detailed look at treatment journeys and outcomes from our clinic."
            />
          </ScrollReveal>

          <div className="space-y-8">
            {caseStudies.map((study, i) => (
              <ScrollReveal key={study.id} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-case-study-${study.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-5 flex-wrap">
                      <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold" data-testid={`text-case-study-name-${study.id}`}>
                          {study.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {study.gender}, Age {study.age}
                        </p>
                      </div>
                      <div className="flex gap-2 flex-wrap ml-auto">
                        <Badge variant="outline">{study.condition}</Badge>
                        <Badge variant="secondary">{study.duration}</Badge>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div className="rounded-lg overflow-hidden border">
                        <img
                          src={caseStudyImages[i]}
                          alt={`${study.name} — before and after ${study.condition} treatment`}
                          className="w-full aspect-[4/3] object-cover"
                          loading="lazy"
                          data-testid={`img-case-study-${study.id}`}
                        />
                        <div className="text-center py-2 bg-muted/30 dark:bg-muted/20 text-xs text-muted-foreground">
                          Before & After — {study.duration}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium mb-1">Treatment Plan</p>
                          <p className="text-sm text-muted-foreground">
                            {study.treatmentPlan}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium mb-1">Results</p>
                          <p className="text-sm text-muted-foreground">
                            {study.results}
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-2">
                          <div className="text-center p-3 rounded-md bg-accent/50 dark:bg-accent/30" data-testid={`stat-density-${study.id}`}>
                            <TrendingUp className="w-4 h-4 mx-auto mb-1 text-primary" />
                            <p className="text-lg font-bold">{study.stats.densityImprovement}%</p>
                            <p className="text-xs text-muted-foreground">Density Gain</p>
                          </div>
                          <div className="text-center p-3 rounded-md bg-accent/50 dark:bg-accent/30" data-testid={`stat-shedding-${study.id}`}>
                            <CheckCircle className="w-4 h-4 mx-auto mb-1 text-primary" />
                            <p className="text-lg font-bold">{study.stats.sheddingReduction}%</p>
                            <p className="text-xs text-muted-foreground">Less Shedding</p>
                          </div>
                          <div className="text-center p-3 rounded-md bg-accent/50 dark:bg-accent/30" data-testid={`stat-satisfaction-${study.id}`}>
                            <Star className="w-4 h-4 mx-auto mb-1 text-primary" />
                            <p className="text-lg font-bold">{study.stats.satisfactionScore}%</p>
                            <p className="text-xs text-muted-foreground">Satisfaction</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-5" data-testid={`timeline-case-study-${study.id}`}>
                      <p className="text-sm font-medium mb-4 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        Treatment Timeline
                      </p>
                      <div className="relative flex items-start justify-between gap-2">
                        <div className="absolute top-4 left-0 right-0 h-0.5 bg-muted dark:bg-muted/60" />
                        {study.timeline.map((point, idx) => (
                          <div key={idx} className="relative flex flex-col items-center text-center flex-1" data-testid={`timeline-point-${study.id}-${idx}`}>
                            <div className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/20 border-2 border-primary flex items-center justify-center z-10 mb-2">
                              <span className="text-xs font-bold text-primary">{point.month}</span>
                            </div>
                            <p className="text-xs font-medium">{point.label}</p>
                            <p className="text-xs text-muted-foreground mt-1 max-w-[140px]">
                              {point.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {featuredTestimonials.length > 0 && (
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4 max-w-5xl">
            <ScrollReveal variant="fadeUp">
              <SectionHeading
                title="Featured Testimonials"
                subtitle="Hear from patients who've experienced life-changing results with Roota Hair Clinic."
              />
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTestimonials.map((t, i) => (
                <ScrollReveal key={t.id} variant="fadeUp" delay={0.1 * (i + 1)}>
                  <TestimonialCard testimonial={t} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {videoTestimonials.length > 0 && (
        <section className="py-8 md:py-12 bg-card" data-testid="section-video-testimonials">
          <div className="container mx-auto px-4 max-w-5xl">
            <ScrollReveal variant="fadeUp">
              <SectionHeading
                title="Video Testimonials"
                subtitle="Watch our patients share their experience in their own words."
              />
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoTestimonials.map((video, i) => {
                const embedUrl = video.videoUrl ? getEmbedUrl(video.videoUrl) : null;
                return (
                  <ScrollReveal key={video.id} variant="fadeUp" delay={0.1 * (i + 1)}>
                    <Card data-testid={`card-video-testimonial-${video.id}`}>
                      <CardContent className="p-0">
                        <div className="aspect-video rounded-t-xl relative overflow-hidden" data-testid={`video-embed-${video.id}`}>
                          {embedUrl ? (
                            <iframe
                              src={embedUrl}
                              className="w-full h-full absolute inset-0"
                              frameBorder="0"
                              allow={embedUrl.includes("youtube.com") ? "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" : "autoplay; fullscreen; picture-in-picture"}
                              allowFullScreen
                              title={`Video testimonial from ${video.name}`}
                            />
                          ) : (
                            <a
                              href={video.videoUrl!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full h-full flex items-center justify-center bg-muted/50"
                              data-testid={`link-video-${video.id}`}
                            >
                              <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center">
                                <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
                              </div>
                            </a>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-medium mb-1" data-testid={`text-video-name-${video.id}`}>{video.name}</h3>
                          {video.condition && (
                            <p className="text-xs text-muted-foreground mb-2" data-testid={`text-video-condition-${video.id}`}>
                              {video.condition}
                            </p>
                          )}
                          <p className="text-sm text-muted-foreground italic mb-3" data-testid={`text-video-quote-${video.id}`}>
                            "{video.quote}"
                          </p>
                          <StarRating rating={video.rating} />
                        </div>
                      </CardContent>
                    </Card>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="All Testimonials"
              subtitle="Every patient story matters to us."
            />
          </ScrollReveal>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <TestimonialSkeleton key={i} />
              ))}
            </div>
          ) : allTestimonials.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTestimonials.map((t, i) => (
                <ScrollReveal key={t.id} variant="fadeUp" delay={0.05 * (i + 1)}>
                  <TestimonialCard testimonial={t} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Testimonials will be displayed here soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Start Your Transformation
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of patients who have regained their confidence
              with Roota Hair Clinic.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-results-cta"
              >
                Book Hair Diagnosis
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
