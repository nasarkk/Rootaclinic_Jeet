import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

interface Hotspot {
  id: string;
  label: string;
  description: string;
  x: number;
  y: number;
  tooltipSide: "left" | "right";
}

const hotspots: Hotspot[] = [
  {
    id: "shaft",
    label: "Hair Shaft",
    description:
      "The visible part of hair above the scalp. Damage here causes split ends and breakage.",
    x: 50,
    y: 12,
    tooltipSide: "right",
  },
  {
    id: "sebaceous",
    label: "Sebaceous Gland",
    description:
      "Produces natural oils (sebum) that moisturize hair. Overproduction leads to oily scalp and follicle blockage.",
    x: 32,
    y: 48,
    tooltipSide: "left",
  },
  {
    id: "blood",
    label: "Blood Supply",
    description:
      "Delivers nutrients and oxygen to the follicle root. Poor circulation weakens hair growth.",
    x: 68,
    y: 82,
    tooltipSide: "right",
  },
  {
    id: "bulb",
    label: "Follicle Root (Bulb)",
    description:
      "The living part of hair where cell division occurs. DHT attacks this area, causing miniaturization.",
    x: 50,
    y: 92,
    tooltipSide: "left",
  },
];

function FollicleSVG() {
  return (
    <svg
      viewBox="0 0 300 400"
      className="w-full h-full"
      aria-label="Hair follicle anatomy diagram"
    >
      <rect x="0" y="120" width="300" height="20" fill="hsl(30, 40%, 75%)" opacity="0.6" />
      <rect x="0" y="140" width="300" height="260" fill="hsl(20, 30%, 85%)" opacity="0.4" />
      <rect x="0" y="140" width="300" height="80" fill="hsl(25, 35%, 80%)" opacity="0.5" />

      <text x="10" y="115" fontSize="10" fill="hsl(20, 20%, 50%)" fontFamily="sans-serif">
        Epidermis
      </text>
      <text x="10" y="175" fontSize="10" fill="hsl(20, 20%, 50%)" fontFamily="sans-serif">
        Dermis
      </text>
      <text x="10" y="300" fontSize="10" fill="hsl(20, 20%, 50%)" fontFamily="sans-serif">
        Subcutis
      </text>

      <line x1="150" y1="10" x2="150" y2="130" stroke="hsl(30, 20%, 25%)" strokeWidth="4" strokeLinecap="round" />
      <line x1="148" y1="10" x2="148" y2="130" stroke="hsl(30, 25%, 35%)" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

      <path
        d="M 130 130 Q 130 150 135 170 L 135 280 Q 135 340 150 355 Q 165 340 165 280 L 165 170 Q 170 150 170 130"
        fill="hsl(175, 30%, 85%)"
        stroke="#1F6F66"
        strokeWidth="1.5"
        opacity="0.7"
      />

      <path
        d="M 135 320 Q 135 360 150 370 Q 165 360 165 320"
        fill="#1F6F66"
        opacity="0.8"
      />
      <ellipse cx="150" cy="355" rx="18" ry="22" fill="#1F6F66" opacity="0.6" />

      <ellipse cx="118" cy="180" rx="18" ry="10" fill="hsl(50, 60%, 70%)" opacity="0.7" transform="rotate(-20, 118, 180)" />
      <ellipse cx="182" cy="180" rx="18" ry="10" fill="hsl(50, 60%, 70%)" opacity="0.7" transform="rotate(20, 182, 180)" />
      <ellipse cx="115" cy="195" rx="14" ry="8" fill="hsl(50, 55%, 65%)" opacity="0.5" transform="rotate(-15, 115, 195)" />
      <ellipse cx="185" cy="195" rx="14" ry="8" fill="hsl(50, 55%, 65%)" opacity="0.5" transform="rotate(15, 185, 195)" />

      <path d="M 130 355 Q 110 370 90 375 Q 70 378 60 370" stroke="hsl(0, 60%, 50%)" strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M 170 355 Q 190 370 210 375 Q 230 378 240 370" stroke="hsl(0, 60%, 50%)" strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M 125 365 Q 105 380 85 382" stroke="hsl(0, 55%, 55%)" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M 175 365 Q 195 380 215 382" stroke="hsl(0, 55%, 55%)" strokeWidth="1.5" fill="none" opacity="0.5" />

      <circle cx="90" cy="375" r="3" fill="hsl(0, 60%, 50%)" opacity="0.6" />
      <circle cx="210" cy="375" r="3" fill="hsl(0, 60%, 50%)" opacity="0.6" />
      <circle cx="60" cy="370" r="2.5" fill="hsl(0, 55%, 55%)" opacity="0.5" />
      <circle cx="240" cy="370" r="2.5" fill="hsl(0, 55%, 55%)" opacity="0.5" />
    </svg>
  );
}

export function HairScienceDiagram() {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setActiveHotspot((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-hair-science">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Understanding Hair Science"
            subtitle="Every treatment starts with understanding how your hair grows and what causes it to fall."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="relative max-w-xl mx-auto">
            <div className="relative w-full" style={{ aspectRatio: "3/4" }}>
              <FollicleSVG />

              {hotspots.map((spot) => (
                <div
                  key={spot.id}
                  className="absolute"
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <button
                    onClick={() => handleToggle(spot.id)}
                    onMouseEnter={() => setActiveHotspot(spot.id)}
                    onMouseLeave={() => setActiveHotspot(null)}
                    className="relative w-6 h-6 flex items-center justify-center group"
                    aria-label={`Learn about ${spot.label}`}
                    data-testid={`hotspot-${spot.id}`}
                  >
                    <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
                    <span className="relative w-3.5 h-3.5 rounded-full bg-primary border-2 border-white shadow-lg" />
                  </button>

                  <AnimatePresence>
                    {activeHotspot === spot.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 5 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={`absolute z-30 w-56 sm:w-64 p-4 rounded-xl bg-card/95 backdrop-blur-md border shadow-xl ${
                          spot.tooltipSide === "left"
                            ? "right-full mr-4 top-1/2 -translate-y-1/2"
                            : "left-full ml-4 top-1/2 -translate-y-1/2"
                        }`}
                        data-testid={`tooltip-${spot.id}`}
                      >
                        <h4 className="font-semibold text-sm text-primary mb-1">
                          {spot.label}
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {spot.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
              {hotspots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => handleToggle(spot.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    activeHotspot === spot.id
                      ? "bg-primary/10 border-primary/40 shadow-md"
                      : "bg-card/80 border-border hover:border-primary/30"
                  }`}
                  data-testid={`card-${spot.id}`}
                >
                  <h4 className="font-semibold text-xs text-primary mb-1">
                    {spot.label}
                  </h4>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {spot.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
