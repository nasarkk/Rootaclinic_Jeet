import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

function AnimatedGauge({
  label,
  value,
  maxValue,
  color,
  delay = 0,
}: {
  label: string;
  value: number;
  maxValue: number;
  color: string;
  delay?: number;
}) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      const duration = 2000;
      let startTime: number | null = null;

      function animate(timestamp: number) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCurrent(Math.floor(eased * value));
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCurrent(value);
        }
      }

      requestAnimationFrame(animate);
    }, delay);
    return () => clearTimeout(timeout);
  }, [isInView, value, delay]);

  const percentage = (current / maxValue) * 100;

  return (
    <div ref={ref} className="flex flex-col items-center gap-3 flex-1 min-w-[140px]">
      <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <div className="relative w-full max-w-[200px] h-48 flex items-end justify-center">
        <div className="relative w-16 h-full rounded-t-lg bg-muted/50 overflow-hidden">
          <motion.div
            className="absolute bottom-0 left-0 right-0 rounded-t-lg"
            style={{ backgroundColor: color }}
            initial={{ height: 0 }}
            animate={isInView ? { height: `${percentage}%` } : { height: 0 }}
            transition={{ duration: 2, delay: delay / 1000, ease: "easeOut" }}
          />
        </div>
      </div>
      <div className="text-center">
        <span className="text-3xl md:text-4xl font-bold" style={{ color }}>
          {current}
        </span>
        <span className="text-sm text-muted-foreground ml-1">follicles/cm²</span>
      </div>
    </div>
  );
}

export function HairDensityChart() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="py-10 md:py-14 px-4 md:px-6"
      data-testid="section-hair-density"
      ref={ref}
    >
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Measurable Hair Density Improvement"
            subtitle="Our treatments deliver quantifiable results — tracked through clinical-grade follicle density measurement."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="rounded-2xl border bg-card p-6 md:p-10">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-16">
              <AnimatedGauge
                label="Before Treatment"
                value={60}
                maxValue={150}
                color="hsl(0, 60%, 55%)"
                delay={0}
              />

              <div className="flex flex-col items-center gap-2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  <TrendingUp className="w-8 h-8 text-primary" />
                </motion.div>
                <motion.span
                  className="text-lg font-bold text-primary"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  +83%
                </motion.span>
              </div>

              <AnimatedGauge
                label="After Treatment"
                value={110}
                maxValue={150}
                color="hsl(150, 60%, 40%)"
                delay={400}
              />
            </div>

            <motion.div
              className="mt-8 pt-6 border-t"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.5 }}
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
                  <span className="text-muted-foreground">
                    Normal density: <strong className="text-foreground">100–150 follicles/cm²</strong>
                  </span>
                </div>
                <div className="hidden sm:block w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary/40" />
                  <span className="text-muted-foreground">
                    Based on average patient outcomes over <strong className="text-foreground">6 months</strong>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
