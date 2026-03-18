import { Link } from "wouter";
import { Users, Heart, Smile, ShieldAlert, AlertCircle, Droplets, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";

const conditions = [
  {
    icon: Users,
    title: "Male Hair Loss",
    description: "Pattern baldness, receding hairline, and thinning crown solutions.",
    href: "/hair-loss/male",
  },
  {
    icon: Heart,
    title: "Female Hair Loss",
    description: "Hormonal thinning, postpartum loss, and diffuse hair fall treatments.",
    href: "/hair-loss/female",
  },
  {
    icon: Smile,
    title: "Hair Loss in Kids",
    description: "Gentle diagnosis and safe treatments for children's hair conditions.",
    href: "/hair-loss/kids",
  },
  {
    icon: ShieldAlert,
    title: "Hair & Scalp Diseases",
    description: "Clinical diagnosis of scalp infections, psoriasis, and dermatitis.",
    href: "/hair-diseases",
  },
  {
    icon: AlertCircle,
    title: "Alopecia Areata",
    description: "Autoimmune hair loss with targeted immunotherapy protocols.",
    href: "/hair-diseases",
  },
  {
    icon: Droplets,
    title: "Dandruff & Scalp Issues",
    description: "Root-cause treatment for persistent dandruff and scalp irritation.",
    href: "/hair-diseases",
  },
];

export function ConditionsGrid() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-conditions-grid">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Conditions We Diagnose & Treat"
          />
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {conditions.map((condition, index) => (
            <ScrollReveal key={condition.title} delay={index * 0.1}>
              <Link href={condition.href}>
                <Card className="h-full cursor-pointer group backdrop-blur-sm bg-card/80 border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="pt-6 pb-6 px-5">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <condition.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-base md:text-lg mb-1.5">{condition.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{condition.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
