import { Microscope, BarChart3, Scan } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

const labEquipment = [
  {
    icon: Microscope,
    title: "Scalp Microscope",
    description:
      "60x–200x magnification imaging captures detailed views of individual hair follicles, revealing miniaturization, sebum buildup, and early-stage inflammation invisible to the naked eye.",
  },
  {
    icon: BarChart3,
    title: "Follicle Density Scanner",
    description:
      "Precision measurement of hair follicle count per cm² across multiple scalp zones, enabling accurate detection of thinning patterns and objective tracking of treatment progress.",
  },
  {
    icon: Scan,
    title: "Hair Shaft Analyzer",
    description:
      "Structural analysis of individual hair strands to assess shaft diameter, cuticle integrity, cortex density, and pigmentation — key indicators of hair health and damage.",
  },
];

export function DiagnosticLab() {
  return (
    <section
      className="py-10 md:py-14 px-4 md:px-6"
      data-testid="section-diagnostic-lab"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Inside Our Hair Diagnostic Lab"
            subtitle="Clinical-grade diagnostic technology used by our specialists to analyze your scalp and hair at the microscopic level."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {labEquipment.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.12}>
              <Card className="h-full glass-card border-2 border-transparent hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 group-hover:scale-105 transition-all duration-300">
                    <item.icon className="w-7 h-7 text-primary" />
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
      </div>
    </section>
  );
}
