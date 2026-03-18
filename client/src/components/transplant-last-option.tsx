import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope,
  Pill,
  TrendingUp,
  Scissors,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

const funnelSteps = [
  {
    step: 1,
    icon: Stethoscope,
    title: "Diagnose",
    description:
      "Comprehensive microscopic scalp analysis and medical evaluation to identify the exact cause of hair loss — hormonal, nutritional, autoimmune, or structural.",
    percentage: "40%",
    percentageLabel: "of patients resolve here",
    color: "#1F6F66",
    bgColor: "#E8F5F3",
  },
  {
    step: 2,
    icon: Pill,
    title: "Treat Medically",
    description:
      "Personalized clinical treatment with FDA-approved medications, PRP therapy, and targeted scalp treatments based on your diagnosis.",
    percentage: "30%",
    percentageLabel: "of patients resolve here",
    color: "hsl(200, 60%, 50%)",
    bgColor: "hsl(200, 60%, 93%)",
  },
  {
    step: 3,
    icon: TrendingUp,
    title: "Evaluate Regrowth",
    description:
      "Track measurable progress with follow-up microscopic analysis. Most patients see significant improvement within 3–6 months of clinical treatment.",
    percentage: "15%",
    percentageLabel: "of patients resolve here",
    color: "hsl(260, 50%, 55%)",
    bgColor: "hsl(260, 50%, 93%)",
  },
  {
    step: 4,
    icon: Scissors,
    title: "Only Then Consider Transplant",
    description:
      "For the remaining cases where medical treatment alone isn't sufficient, hair transplant is recommended as a final, well-informed option — not a first resort.",
    percentage: "15%",
    percentageLabel: "actually need transplant",
    color: "hsl(35, 80%, 50%)",
    bgColor: "hsl(35, 80%, 93%)",
  },
];

export function TransplantLastOption() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      className="py-10 md:py-14 px-4 md:px-6"
      data-testid="section-transplant-last-option"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Why Transplant Is the Last Option"
            subtitle="85% of hair loss conditions respond to clinical treatment without surgery. We follow a responsible, diagnosis-first approach."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <ScrollReveal delay={0.1}>
            <div className="space-y-3">
              {funnelSteps.map((item, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={item.step}
                    onClick={() => setActiveStep(index)}
                    className={`w-full text-left rounded-xl p-4 transition-all duration-300 border ${
                      isActive
                        ? "border-primary/30 bg-primary/5 shadow-md"
                        : "border-border/50 bg-card hover:border-primary/20 hover:bg-muted/50"
                    }`}
                    data-testid={`btn-funnel-step-${item.step}`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300"
                        style={{
                          backgroundColor: isActive ? item.color : item.bgColor,
                          color: isActive ? "white" : item.color,
                        }}
                      >
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            Step {item.step}
                          </span>
                          {index < 3 && (
                            <ArrowRight className="w-3 h-3 text-muted-foreground/50" />
                          )}
                        </div>
                        <h3 className="font-semibold text-base">{item.title}</h3>
                      </div>
                      <div className="text-right shrink-0">
                        <span
                          className="text-lg font-bold"
                          style={{ color: item.color }}
                        >
                          {item.percentage}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col justify-between h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="rounded-xl border border-border/50 bg-card p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: funnelSteps[activeStep].color,
                        color: "white",
                      }}
                    >
                      {(() => {
                        const Icon = funnelSteps[activeStep].icon;
                        return <Icon className="w-5 h-5" />;
                      })()}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Step {funnelSteps[activeStep].step} of 4
                      </p>
                      <h3 className="font-semibold text-xl">
                        {funnelSteps[activeStep].title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {funnelSteps[activeStep].description}
                  </p>

                  <div
                    className="rounded-lg p-4"
                    style={{
                      backgroundColor: funnelSteps[activeStep].bgColor,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-5 h-5 shrink-0"
                        style={{ color: funnelSteps[activeStep].color }}
                      />
                      <span className="text-sm font-medium">
                        <span
                          className="font-bold"
                          style={{ color: funnelSteps[activeStep].color }}
                        >
                          {funnelSteps[activeStep].percentage}
                        </span>{" "}
                        {funnelSteps[activeStep].percentageLabel}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 rounded-xl border border-border/50 bg-muted/30 p-5">
                <p className="text-sm text-muted-foreground leading-relaxed mb-1">
                  <span className="font-semibold text-foreground">
                    Responsible Medicine:
                  </span>{" "}
                  We're not anti-transplant — we believe in exhausting
                  non-surgical options first. When transplant is truly needed, we
                  ensure patients are fully informed and medically prepared.
                </p>
              </div>

              <div className="mt-4 text-center">
                <Link href="/assessment">
                  <Button size="lg" className="gap-2">
                    Get Your Diagnosis First <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
