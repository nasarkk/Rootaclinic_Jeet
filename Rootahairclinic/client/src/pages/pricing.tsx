import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Check, ArrowRight } from "lucide-react";
import { PageFaqSection } from '@/components/page-faq';
import type { TreatmentPlan } from "@shared/schema";

function formatPrice(price: number): string {
  return price.toLocaleString("en-IN");
}

const fallbackPlans: Omit<TreatmentPlan, "id" | "createdAt" | "updatedAt" | "deletedAt" | "tenantId">[] = [
  { name: "Basic Care", description: "Essential hair health maintenance for early-stage hair concerns.", durationMonths: 3, price: 4999, features: ["Monthly scalp treatment", "DHT-blocking supplements", "Diet consultation", "WhatsApp support", "Monthly progress check-in"], recommendedFor: "Mild hair thinning", popularityRank: 3 },
  { name: "Advanced Restoration", description: "Comprehensive treatment protocol for moderate hair loss.", durationMonths: 6, price: 12999, features: ["Bi-weekly scalp treatments", "Custom supplement stack", "PRP therapy sessions", "Dermatologist consultations", "Monthly progress photos", "Priority WhatsApp support", "Diet & lifestyle plan"], recommendedFor: "Moderate hair loss", popularityRank: 1 },
  { name: "Premium Complete", description: "Our most advanced treatment plan with all-inclusive care.", durationMonths: 12, price: 24999, features: ["Weekly scalp treatments", "Advanced PRP + GFC therapy", "Custom compounded medications", "Dedicated dermatologist", "Weekly progress tracking", "24/7 WhatsApp support", "Full nutrition coaching", "Hair care product kit", "Quarterly blood work"], recommendedFor: "Significant hair loss", popularityRank: 2 },
  { name: "Custom Plan", description: "Tailored treatment designed by our dermatologist based on your specific condition.", durationMonths: 0, price: 0, features: ["Personalized treatment protocol", "Flexible duration", "Doctor-designed regimen", "Custom supplement plan", "Ongoing monitoring", "Priority support"], recommendedFor: "Complex cases", popularityRank: 4 },
];

export default function Pricing() {
  usePageMeta({
    title: "Treatment Plans & Pricing",
    description:
      "Explore Roota Hair Clinic's treatment plans. Transparent pricing, personalized care, and clinically proven protocols for every stage of hair loss.",
  });

  const { data: plans, isLoading } = useQuery<TreatmentPlan[]>({
    queryKey: ["/api/treatment-plans"],
  });

  return (
    <div data-testid="page-pricing">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6"
              data-testid="text-pricing-title"
            >
              Treatment Plans
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Clinically designed treatment protocols with transparent pricing.
              Choose the plan that fits your hair restoration journey.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Compare Plans"
              subtitle="Each plan includes doctor consultation, personalized diagnosis, and ongoing progress tracking."
            />
          </ScrollReveal>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="loading-plans">
              {Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="relative overflow-hidden">
                  <CardContent className="p-6">
                    <Skeleton className="h-6 w-2/3 mb-2" data-testid={`skeleton-title-${i}`} />
                    <Skeleton className="h-4 w-full mb-1" data-testid={`skeleton-desc-line1-${i}`} />
                    <Skeleton className="h-4 w-3/4 mb-6" data-testid={`skeleton-desc-line2-${i}`} />
                    <Skeleton className="h-10 w-1/2 mb-6" data-testid={`skeleton-price-${i}`} />
                    <div className="space-y-3 mb-6">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <Skeleton className="h-4 w-4 rounded-full" data-testid={`skeleton-feature-icon-${i}-${j}`} />
                          <Skeleton className="h-4 flex-1" data-testid={`skeleton-feature-text-${i}-${j}`} />
                        </div>
                      ))}
                    </div>
                    <Skeleton className="h-4 w-full mb-4" data-testid={`skeleton-duration-${i}`} />
                    <Skeleton className="h-10 w-full rounded-md" data-testid={`skeleton-button-${i}`} />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(plans && plans.length > 0 ? plans : fallbackPlans.map((p, i) => ({ ...p, id: i + 1 })))
                .sort((a, b) => a.popularityRank - b.popularityRank)
                .map((plan, index) => {
                  const isMostPopular = plan.popularityRank === 1;
                  const isCustom = plan.price === 0;

                  return (
                    <ScrollReveal
                      key={plan.id}
                      variant="fadeUp"
                      delay={index * 0.1}
                    >
                      <Card
                        className={`h-full relative ${isMostPopular ? "border-primary border-2" : ""}`}
                        data-testid={`card-plan-${plan.id}`}
                      >
                        {isMostPopular && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                            <Badge
                              className="no-default-hover-elevate"
                              data-testid={`badge-popular-${plan.id}`}
                            >
                              Most Popular
                            </Badge>
                          </div>
                        )}
                        <CardContent className="p-6 flex flex-col h-full">
                          <div className="text-center mb-6">
                            <h3
                              className="font-serif text-xl font-semibold mb-2"
                              data-testid={`text-plan-name-${plan.id}`}
                            >
                              {plan.name}
                            </h3>
                            <p
                              className="text-sm text-muted-foreground mb-4 leading-relaxed"
                              data-testid={`text-plan-description-${plan.id}`}
                            >
                              {plan.description}
                            </p>
                            <div
                              className="mb-2"
                              data-testid={`text-plan-price-${plan.id}`}
                            >
                              {isCustom ? (
                                <span className="font-serif text-2xl font-bold">
                                  Contact Us
                                </span>
                              ) : (
                                <span className="font-serif text-3xl font-bold">
                                  ₹{formatPrice(plan.price)}
                                </span>
                              )}
                            </div>
                            <p
                              className="text-sm text-muted-foreground"
                              data-testid={`text-plan-duration-${plan.id}`}
                            >
                              {plan.durationMonths} month
                              {plan.durationMonths !== 1 ? "s" : ""}
                            </p>
                          </div>

                          {plan.recommendedFor && (
                            <div className="mb-4 flex justify-center">
                              <Badge
                                variant="secondary"
                                className="text-xs no-default-hover-elevate"
                                data-testid={`badge-recommended-${plan.id}`}
                              >
                                {plan.recommendedFor}
                              </Badge>
                            </div>
                          )}

                          <ul className="space-y-2.5 mb-6 flex-1">
                            {plan.features.map((feature, fIdx) => (
                              <li
                                key={fIdx}
                                className="flex items-start gap-2 text-sm"
                                data-testid={`text-feature-${plan.id}-${fIdx}`}
                              >
                                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>

                          <Link href="/assessment">
                            <Button
                              className="w-full"
                              variant={isMostPopular ? "default" : "outline"}
                              data-testid={`button-enquire-${plan.id}`}
                            >
                              Enquire Now
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    </ScrollReveal>
                  );
                })}
            </div>
          )}
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Not Sure Which Plan Is Right?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Take our free assessment and our doctors will recommend the best
              treatment plan based on your hair health profile.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-pricing-cta"
              >
                Start Free Assessment
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <PageFaqSection category='pricing' />
    </div>
  );
}