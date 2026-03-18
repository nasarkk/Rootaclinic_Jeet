import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { User, Heart, Baby, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

const genderOptions = [
  { value: "male", label: "Male", icon: User },
  { value: "female", label: "Female", icon: Heart },
  { value: "child", label: "Child", icon: Baby },
];

const areaOptions = [
  { value: "hairline", label: "Hairline" },
  { value: "crown", label: "Crown" },
  { value: "diffuse", label: "Diffuse" },
  { value: "patchy", label: "Patchy" },
];

export function DiagnosisWizard() {
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState<string | null>(null);
  const [area, setArea] = useState<string | null>(null);

  const handleGenderSelect = (value: string) => {
    setGender(value);
    setTimeout(() => setStep(2), 300);
  };

  const handleAreaSelect = (value: string) => {
    setArea(value);
    setTimeout(() => setStep(3), 300);
  };

  return (
    <section
      className="py-10 md:py-14 px-4 md:px-6 relative overflow-hidden"
      data-testid="section-diagnosis-wizard"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#57C5B6 1px, transparent 1px), linear-gradient(90deg, #57C5B6 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <div className="max-w-2xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionHeading
            title="Get Your Personalized Hair Diagnosis"
            subtitle="Answer 2 quick questions to get started."
          />
        </ScrollReveal>

        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
                  s <= step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`w-10 h-[2px] transition-colors duration-300 ${
                    s < step ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border bg-card/80 backdrop-blur-sm p-6 md:p-8 shadow-lg min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="w-full text-center"
              >
                <p className="text-lg font-medium mb-6">I am...</p>
                <div className="grid grid-cols-3 gap-4">
                  {genderOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleGenderSelect(opt.value)}
                      className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer hover:border-primary hover:shadow-md ${
                        gender === opt.value
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background"
                      }`}
                      data-testid={`wizard-gender-${opt.value}`}
                    >
                      <opt.icon className="w-8 h-8 text-primary" />
                      <span className="font-medium">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="w-full text-center"
              >
                <p className="text-lg font-medium mb-6">
                  Where is the hair loss?
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {areaOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleAreaSelect(opt.value)}
                      className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer hover:border-primary hover:shadow-md ${
                        area === opt.value
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background"
                      }`}
                      data-testid={`wizard-area-${opt.value}`}
                    >
                      <span className="font-medium">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="w-full text-center"
              >
                <p className="text-lg font-medium mb-6">
                  Get Your Personalized Diagnosis
                </p>

                <div className="flex justify-center mb-6">
                  <div className="relative w-32 h-32">
                    <svg viewBox="0 0 120 120" className="w-full h-full">
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="hsl(var(--muted))"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="#57C5B6"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="327"
                        initial={{ strokeDashoffset: 327 }}
                        animate={{ strokeDashoffset: 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        transform="rotate(-90 60 60)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span
                        className="text-3xl font-bold text-primary"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                      >
                        ?
                      </motion.span>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-6">
                  Complete the full assessment to receive your Hair Health Score
                  and personalized treatment plan.
                </p>

                <Link href={`/assessment?gender=${gender}&area=${area}`}>
                  <Button size="lg" className="gap-2">
                    Start Full Assessment{" "}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
