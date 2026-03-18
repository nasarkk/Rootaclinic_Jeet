import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Microscope,
  Activity,
  Search,
  BarChart3,
  ShieldAlert,
  Heart,
  AlertTriangle,
  Flame,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

interface FollicleCondition {
  id: string;
  label: string;
  icon: typeof Heart;
  color: string;
  badgeColor: string;
  gradientFrom: string;
  gradientTo: string;
  innerColor: string;
  severity: number;
  severityLabel: string;
  description: string;
  observations: string[];
  treatment: string;
}

const conditions: FollicleCondition[] = [
  {
    id: "healthy",
    label: "Healthy Follicle",
    icon: Heart,
    color: "text-emerald-500",
    badgeColor: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
    gradientFrom: "#34d399",
    gradientTo: "#059669",
    innerColor: "#6ee7b7",
    severity: 1,
    severityLabel: "Normal",
    description:
      "A healthy follicle shows strong anchoring, optimal sebum production, and active growth phase. The follicle shaft is thick and well-pigmented with no signs of miniaturization.",
    observations: [
      "Thick, uniform hair shaft diameter (60–100 μm)",
      "Active anagen (growth) phase visible",
      "Clear follicular opening with no obstruction",
      "Balanced sebum levels around the follicle",
    ],
    treatment: "Maintenance care with periodic scalp health check-ups recommended every 6 months.",
  },
  {
    id: "miniaturized",
    label: "Miniaturized Follicle",
    icon: AlertTriangle,
    color: "text-amber-500",
    badgeColor: "bg-amber-500/15 text-amber-600 border-amber-500/30",
    gradientFrom: "#fbbf24",
    gradientTo: "#d97706",
    innerColor: "#fde68a",
    severity: 3,
    severityLabel: "Moderate",
    description:
      "Miniaturized follicles produce progressively thinner and shorter hairs with each growth cycle. This is the hallmark sign of androgenetic alopecia and early-stage pattern hair loss.",
    observations: [
      "Reduced hair shaft diameter (<40 μm)",
      "Shortened anagen phase with early catagen transition",
      "Vellus-like hair replacing terminal hair",
      "Gradual loss of pigmentation in new growth",
    ],
    treatment: "Clinical therapy with DHT blockers, minoxidil, and PRP sessions to reverse miniaturization.",
  },
  {
    id: "blocked",
    label: "Blocked Follicle",
    icon: ShieldAlert,
    color: "text-orange-500",
    badgeColor: "bg-orange-500/15 text-orange-600 border-orange-500/30",
    gradientFrom: "#fb923c",
    gradientTo: "#ea580c",
    innerColor: "#fed7aa",
    severity: 2,
    severityLabel: "Mild–Moderate",
    description:
      "Blocked follicles result from excess sebum, dead skin cells, and product buildup that obstruct the follicular opening. This impedes nutrient delivery and oxygen supply to the hair root.",
    observations: [
      "Visible sebum plugs at follicular openings",
      "Peripilar cast buildup around hair shafts",
      "Reduced hair growth rate in affected areas",
      "Mild erythema around clogged follicles",
    ],
    treatment: "Scalp detox therapy, medicated cleansing, and anti-sebum treatments to restore follicle patency.",
  },
  {
    id: "inflamed",
    label: "Inflamed Scalp",
    icon: Flame,
    color: "text-red-500",
    badgeColor: "bg-red-500/15 text-red-600 border-red-500/30",
    gradientFrom: "#f87171",
    gradientTo: "#dc2626",
    innerColor: "#fecaca",
    severity: 4,
    severityLabel: "Severe",
    description:
      "Scalp inflammation (folliculitis or dermatitis) damages the follicle environment, accelerating hair loss. Chronic inflammation can lead to scarring alopecia if left untreated.",
    observations: [
      "Diffuse erythema and perifollicular redness",
      "Elevated scalp temperature in affected zones",
      "Presence of papules or pustules around follicles",
      "Increased hair shedding (>100 strands/day)",
    ],
    treatment: "Anti-inflammatory protocol with topical corticosteroids, antibiotics if needed, and soothing scalp therapy.",
  },
];

const diagnosticCapabilities = [
  {
    icon: Microscope,
    title: "Scalp Microscope Analysis",
    description:
      "High-magnification imaging reveals follicle miniaturization, scalp inflammation, and early-stage damage invisible to the naked eye.",
  },
  {
    icon: Activity,
    title: "Hair Follicle Density Mapping",
    description:
      "Precise measurement of follicle density per square centimeter to quantify thinning and track treatment progress objectively.",
  },
  {
    icon: Search,
    title: "Sebum & Buildup Detection",
    description:
      "Identification of excess sebum, dandruff, and product buildup that blocks follicle growth and contributes to hair thinning.",
  },
  {
    icon: BarChart3,
    title: "Follicle Health Comparison",
    description:
      "Side-by-side analysis comparing your current follicle health with optimal benchmarks to create a targeted treatment strategy.",
  },
];

function ScalpVisualization({ condition }: { condition: FollicleCondition }) {
  const folliclePositions = [
    { x: 30, y: 35 },
    { x: 55, y: 25 },
    { x: 75, y: 40 },
    { x: 40, y: 60 },
    { x: 65, y: 65 },
    { x: 20, y: 55 },
    { x: 80, y: 55 },
    { x: 50, y: 45 },
    { x: 35, y: 80 },
    { x: 70, y: 78 },
  ];

  const getFollicleSize = () => {
    switch (condition.id) {
      case "healthy": return { outer: 14, inner: 6 };
      case "miniaturized": return { outer: 8, inner: 3 };
      case "blocked": return { outer: 16, inner: 0 };
      case "inflamed": return { outer: 14, inner: 6 };
      default: return { outer: 14, inner: 6 };
    }
  };

  const sizes = getFollicleSize();

  return (
    <div className="relative w-full aspect-square max-w-[360px] mx-auto rounded-2xl overflow-hidden">
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${condition.innerColor}22, ${condition.gradientFrom}11, hsl(var(--muted)/0.3))`,
        }}
      />
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={condition.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {folliclePositions.map((pos, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" }}
              className="absolute"
              style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div
                className="rounded-full transition-all duration-500"
                style={{
                  width: sizes.outer * 2,
                  height: sizes.outer * 2,
                  background: `radial-gradient(circle, ${condition.gradientFrom}88, ${condition.gradientTo}44)`,
                  boxShadow: condition.id === "inflamed"
                    ? `0 0 ${12 + i * 2}px ${condition.gradientFrom}55`
                    : `0 0 ${6 + i}px ${condition.gradientFrom}33`,
                }}
              >
                {sizes.inner > 0 && condition.id !== "blocked" && (
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: sizes.inner * 2,
                      height: sizes.inner * 2,
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      background: condition.gradientTo,
                    }}
                  />
                )}
                {condition.id === "blocked" && (
                  <div
                    className="absolute rounded-full"
                    style={{
                      width: sizes.outer * 1.2,
                      height: sizes.outer * 1.2,
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      background: `${condition.gradientTo}99`,
                    }}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-3 left-3 right-3 text-center">
        <span className="text-xs text-muted-foreground/70 bg-background/60 backdrop-blur-sm rounded-full px-3 py-1">
          Simulated microscopic view — 200× magnification
        </span>
      </div>
    </div>
  );
}

function SeverityBar({ level, label, color }: { level: number; label: string; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground w-16 shrink-0">Severity</span>
      <div className="flex-1 flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            className="h-2 flex-1 rounded-full origin-left"
            style={{
              background: i <= level ? color : "hsl(var(--muted))",
            }}
          />
        ))}
      </div>
      <span className="text-sm font-medium w-24 text-right">{label}</span>
    </div>
  );
}

export function InteractiveMicroscopicDiagnosis() {
  const [activeId, setActiveId] = useState("healthy");
  const active = conditions.find((c) => c.id === activeId)!;

  return (
    <section className="py-10 md:py-14 px-4 md:px-6 bg-muted/30 scientific-grid-bg" data-testid="section-microscopic-diagnosis">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Microscopic Scalp Diagnosis"
            subtitle="Advanced imaging technology to understand your hair at the follicle level."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <div>
              <ScalpVisualization condition={active} />
            </div>

            <div className="flex flex-col">
              <div className="grid grid-cols-2 gap-2 mb-6">
                {conditions.map((c) => {
                  const Icon = c.icon;
                  const isActive = c.id === activeId;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setActiveId(c.id)}
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-300 text-left ${
                        isActive
                          ? "backdrop-blur-sm bg-white/80 dark:bg-card/80 border-primary/40 shadow-md"
                          : "bg-background/50 border-border/50 hover:border-primary/20 hover:bg-background/80"
                      }`}
                      data-testid={`toggle-${c.id}`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? c.color : "text-muted-foreground"}`} />
                      <span className={isActive ? "" : "text-muted-foreground"}>{c.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="flex-1"
                >
                  <div className="backdrop-blur-sm bg-white/80 dark:bg-card/80 rounded-xl border border-border/50 p-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge className={`${active.badgeColor} border`}>
                        {active.label}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {active.description}
                    </p>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">What doctors observe:</h4>
                      <ul className="space-y-1.5">
                        {active.observations.map((obs, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08, duration: 0.3 }}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                              style={{ background: active.gradientFrom }}
                            />
                            {obs}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <SeverityBar
                      level={active.severity}
                      label={active.severityLabel}
                      color={active.gradientFrom}
                    />

                    <div className="pt-2 border-t border-border/40">
                      <h4 className="text-sm font-semibold mb-1">Recommended Treatment</h4>
                      <p className="text-sm text-muted-foreground">{active.treatment}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {diagnosticCapabilities.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.1}>
              <Card className="h-full text-center">
                <CardContent className="pt-6 pb-6 px-6">
                  <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto">
            Our treatments begin with microscopic scalp analysis to understand follicle health, scalp conditions, and hair density before recommending any treatment.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}