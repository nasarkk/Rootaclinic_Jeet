import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Microscope,
  Pill,
  ShieldCheck,
  Sprout,
  CalendarCheck,
} from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

const phases = [
  {
    icon: Microscope,
    title: "Diagnosis",
    duration: "Week 1–2",
    description:
      "Comprehensive scalp analysis using microscopic imaging, blood work review, and medical history evaluation to identify the exact root cause of hair loss.",
    results:
      "Complete understanding of your hair condition with a detailed diagnostic report and personalized treatment roadmap.",
  },
  {
    icon: Pill,
    title: "Treatment Month 1",
    duration: "Month 1–2",
    description:
      "Your customized treatment protocol begins — including topical medications, oral supplements, and lifestyle modifications tailored to your diagnosis.",
    results:
      "Reduced hair fall, decreased scalp inflammation, and improved follicle environment as treatment takes effect.",
  },
  {
    icon: ShieldCheck,
    title: "Hair Stabilization",
    duration: "Month 2–4",
    description:
      "Hair fall slows significantly as follicles respond to treatment. Regular monitoring ensures the protocol is optimized for your progress.",
    results:
      "Hair shedding normalizes, existing hair appears thicker, and early signs of new growth become visible.",
  },
  {
    icon: Sprout,
    title: "Regrowth Phase",
    duration: "Month 4–8",
    description:
      "Active regrowth begins as dormant follicles reactivate. Visible new hair growth across thinning areas with improved density.",
    results:
      "Noticeable increase in hair density, stronger hair shaft quality, and visible coverage improvement.",
  },
  {
    icon: CalendarCheck,
    title: "Maintenance",
    duration: "Month 8+",
    description:
      "Transition to a lighter maintenance protocol to sustain results long-term. Periodic check-ins ensure lasting hair health.",
    results:
      "Sustained hair density, healthy scalp condition, and a simple routine to maintain your transformation.",
  },
];

export function TreatmentTimeline() {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <section
      className="py-10 md:py-14 px-4 md:px-6 bg-muted/30"
      data-testid="section-treatment-timeline"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Your Treatment Journey"
            subtitle="A step-by-step timeline of what to expect from diagnosis to lasting results."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="hidden md:flex items-center justify-between mb-10 relative">
            <div
              className="absolute top-6 left-[10%] right-[10%] h-[3px] bg-border rounded-full"
              aria-hidden="true"
            />
            <div
              className="absolute top-6 left-[10%] h-[3px] bg-primary rounded-full transition-all duration-500"
              style={{
                width: `${(activePhase / (phases.length - 1)) * 80}%`,
              }}
              aria-hidden="true"
            />

            {phases.map((phase, index) => {
              const isActive = index === activePhase;
              const isCompleted = index < activePhase;
              return (
                <button
                  key={phase.title}
                  onClick={() => setActivePhase(index)}
                  className="relative z-10 flex flex-col items-center gap-2 group"
                  data-testid={`timeline-step-${index}`}
                  aria-label={`Phase ${index + 1}: ${phase.title}`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-primary text-primary-foreground scale-110 shadow-lg"
                        : isCompleted
                          ? "bg-primary/80 text-primary-foreground"
                          : "bg-card border-2 border-border text-muted-foreground group-hover:border-primary/50"
                    }`}
                  >
                    <phase.icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-primary"
                        : isCompleted
                          ? "text-primary/70"
                          : "text-muted-foreground"
                    }`}
                  >
                    {phase.title}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex md:hidden flex-col gap-3 mb-8">
            {phases.map((phase, index) => {
              const isActive = index === activePhase;
              return (
                <button
                  key={phase.title}
                  onClick={() => setActivePhase(index)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-left ${
                    isActive
                      ? "bg-primary/10 border border-primary/30"
                      : "bg-card border border-border"
                  }`}
                  data-testid={`timeline-step-mobile-${index}`}
                >
                  <div className="relative">
                    {index < phases.length - 1 && (
                      <div
                        className={`absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-3 ${
                          index < activePhase ? "bg-primary" : "bg-border"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : index < activePhase
                            ? "bg-primary/60 text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <phase.icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <span
                      className={`text-sm font-medium ${isActive ? "text-primary" : "text-foreground"}`}
                    >
                      {phase.title}
                    </span>
                    <span className="text-xs text-muted-foreground ml-2">
                      {phase.duration}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePhase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-card border border-border rounded-xl p-6 md:p-8"
            data-testid="timeline-content"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                {(() => {
                  const Icon = phases[activePhase].icon;
                  return <Icon className="w-5 h-5 text-primary" />;
                })()}
              </div>
              <div>
                <h3 className="text-xl font-semibold">
                  {phases[activePhase].title}
                </h3>
                <span className="text-sm text-muted-foreground">
                  {phases[activePhase].duration}
                </span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  What Happens
                </h4>
                <p className="text-foreground leading-relaxed">
                  {phases[activePhase].description}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Expected Results
                </h4>
                <p className="text-foreground leading-relaxed">
                  {phases[activePhase].results}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-6">
              {phases.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full flex-1 transition-all duration-300 ${
                    i <= activePhase ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
