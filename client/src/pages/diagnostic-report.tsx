import { usePageMeta } from "@/hooks/use-page-meta";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Activity,
  Microscope,
  BarChart3,
  AlertTriangle,
  Stethoscope,
  Pill,
  Calendar,
  User,
  Lock,
  ChevronRight,
  Droplets,
  Flame,
  Wind,
  Dna,
  ShieldAlert,
  TrendingDown,
} from "lucide-react";

const sampleData = {
  patientName: "Sample Patient",
  dateOfDiagnosis: "June 15, 2026",
  hairHealthScore: 58,
  microscopicAnalysis: {
    follicleMinuaturization: {
      label: "Follicle Miniaturization",
      status: "Moderate",
      description: "30% of follicles show signs of progressive miniaturization in the frontal and crown regions.",
    },
    sebumBuildup: {
      label: "Sebum Buildup",
      status: "Mild",
      description: "Slight excess sebum observed around follicular openings. Not blocking growth but requires attention.",
    },
    inflammation: {
      label: "Scalp Inflammation",
      status: "Low",
      description: "Minimal perifollicular inflammation detected. No active scarring observed.",
    },
  },
  hairDensity: {
    normal: 120,
    patient: 78,
    unit: "hairs/cm²",
  },
  riskFactors: [
    { icon: Dna, label: "Genetic Predisposition", severity: "high", detail: "Family history of male pattern baldness (paternal)" },
    { icon: Droplets, label: "Excess Oil / Sebum", severity: "moderate", detail: "Oily scalp contributing to follicle clogging" },
    { icon: Flame, label: "Stress-Related", severity: "moderate", detail: "Elevated cortisol indicators suggesting stress-induced telogen effluvium" },
    { icon: Wind, label: "Environmental Exposure", severity: "low", detail: "Moderate pollution and UV exposure" },
    { icon: ShieldAlert, label: "Nutritional Deficiency", severity: "moderate", detail: "Low iron and Vitamin D levels detected" },
    { icon: TrendingDown, label: "Hormonal Imbalance", severity: "high", detail: "Elevated DHT sensitivity in affected regions" },
  ],
  doctorDiagnosis: {
    name: "Early Androgenetic Alopecia",
    stage: "Norwood Stage 2",
    doctorName: "Dr. Ritesh Sharma",
    notes: "Patient shows early signs of androgenetic alopecia with gradual recession at the temples. Miniaturization is progressive but still in early stage. Recommend aggressive preventive treatment protocol.",
  },
  recommendedTreatments: [
    {
      name: "PRP Therapy",
      description: "Platelet-Rich Plasma therapy to stimulate dormant follicles and promote regrowth.",
      sessions: "6 sessions over 3 months",
      priority: "Recommended",
    },
    {
      name: "Topical Minoxidil 5%",
      description: "FDA-approved topical solution for hair regrowth applied twice daily.",
      sessions: "Continuous use",
      priority: "Essential",
    },
    {
      name: "Nutritional Supplement Plan",
      description: "Custom supplement stack: Biotin, Iron, Zinc, Vitamin D3 based on blood work.",
      sessions: "Daily for 6 months",
      priority: "Supportive",
    },
  ],
};

function getScoreInterpretation(score: number) {
  if (score >= 80) return { label: "Healthy", color: "text-green-600 dark:text-green-400", bg: "bg-green-500", ring: "ring-green-500/20" };
  if (score >= 60) return { label: "Moderate", color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-500", ring: "ring-yellow-500/20" };
  return { label: "High Risk", color: "text-red-600 dark:text-red-400", bg: "bg-red-500", ring: "ring-red-500/20" };
}

function getSeverityBadge(severity: string) {
  switch (severity) {
    case "high":
      return <Badge variant="destructive" className="text-xs">High</Badge>;
    case "moderate":
      return <Badge className="text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 hover:bg-yellow-100">Moderate</Badge>;
    case "low":
      return <Badge variant="secondary" className="text-xs">Low</Badge>;
    default:
      return <Badge variant="outline" className="text-xs">{severity}</Badge>;
  }
}

function CircularGauge({ score }: { score: number }) {
  const interpretation = getScoreInterpretation(score);
  const circumference = 2 * Math.PI * 54;
  const progress = (score / 100) * circumference;
  const offset = circumference - progress;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={interpretation.color}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold font-serif ${interpretation.color}`}>{score}</span>
          <span className="text-xs text-muted-foreground">/100</span>
        </div>
      </div>
      <div className="text-center">
        <span className={`text-lg font-semibold ${interpretation.color}`}>{interpretation.label}</span>
        <p className="text-sm text-muted-foreground mt-1">
          {score >= 80
            ? "Your hair health is in good condition. Maintain your routine."
            : score >= 60
            ? "Some areas need attention. Early intervention recommended."
            : "Significant concerns detected. Immediate treatment plan advised."}
        </p>
      </div>
    </div>
  );
}

function DensityBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const percentage = Math.min((value / max) * 100, 100);
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">{value} hairs/cm²</span>
      </div>
      <div className="h-4 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function DiagnosticReport() {
  usePageMeta({
    title: "Diagnostic Report - Hair Health Analysis | Roota Hair Clinic",
    description: "View your comprehensive hair diagnostic report with scalp microscopic analysis, hair density measurement, and personalized treatment recommendations.",
  });

  const { hairHealthScore, microscopicAnalysis, hairDensity, riskFactors, doctorDiagnosis, recommendedTreatments } = sampleData;
  const maxDensity = Math.max(hairDensity.normal, hairDensity.patient) + 20;

  return (
    <div className="min-h-screen">
      <section className="py-8 md:py-12 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <SectionHeading
              title="Hair Diagnostic Report"
              subtitle="Comprehensive scalp and hair analysis powered by advanced diagnostic technology"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-transparent">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Lock className="h-4 w-4" />
                  <span>This is a sample diagnostic report. Login to view your personalized report.</span>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-8">

          <ScrollReveal>
            <Card className="glass-card">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold font-serif">{sampleData.patientName}</h3>
                      <p className="text-sm text-muted-foreground">Patient</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Date of Diagnosis: {sampleData.dateOfDiagnosis}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <Activity className="h-5 w-5 text-primary" />
                  Hair Health Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CircularGauge score={hairHealthScore} />
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <Microscope className="h-5 w-5 text-primary" />
                  Scalp Microscopic Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.values(microscopicAnalysis).map((item) => (
                    <div key={item.label} className="space-y-3 p-4 rounded-lg bg-muted/50 border border-border/50">
                      <div className="w-full h-32 rounded-md bg-gradient-to-br from-muted to-muted/30 flex items-center justify-center border border-dashed border-border">
                        <Microscope className="h-8 w-8 text-muted-foreground/40" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-semibold">{item.label}</h4>
                          <Badge variant="outline" className="text-xs">{item.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Hair Density Measurement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <DensityBar
                  label="Normal Average"
                  value={hairDensity.normal}
                  max={maxDensity}
                  color="bg-green-500"
                />
                <DensityBar
                  label="Your Density"
                  value={hairDensity.patient}
                  max={maxDensity}
                  color={hairDensity.patient >= 100 ? "bg-green-500" : hairDensity.patient >= 80 ? "bg-yellow-500" : "bg-red-500"}
                />
                <div className="p-4 rounded-lg bg-muted/50 border border-border/50">
                  <p className="text-sm text-muted-foreground">
                    Your hair density is <span className="font-semibold text-foreground">{Math.round((hairDensity.patient / hairDensity.normal) * 100)}%</span> of the normal average.
                    {hairDensity.patient < 100
                      ? " This indicates below-normal density requiring medical attention."
                      : " Your density is within acceptable range."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                  Risk Factors Identified
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {riskFactors.map((factor) => {
                    const Icon = factor.icon;
                    return (
                      <div key={factor.label} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border/50">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold">{factor.label}</h4>
                            {getSeverityBadge(factor.severity)}
                          </div>
                          <p className="text-xs text-muted-foreground">{factor.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <Card className="glass-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  Doctor's Diagnosis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-xl font-bold font-serif">{doctorDiagnosis.name}</h3>
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/20">{doctorDiagnosis.stage}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Diagnosed by {doctorDiagnosis.doctorName}</p>
                  </div>
                </div>
                <Separator />
                <div className="p-4 rounded-lg bg-muted/50 border border-border/50">
                  <p className="text-sm leading-relaxed">{doctorDiagnosis.notes}</p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.35}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <Pill className="h-5 w-5 text-primary" />
                  Recommended Treatment Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {recommendedTreatments.map((treatment) => (
                    <div key={treatment.name} className="p-5 rounded-lg bg-muted/50 border border-border/50 flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-sm">{treatment.name}</h4>
                        <Badge variant={treatment.priority === "Essential" ? "default" : treatment.priority === "Recommended" ? "secondary" : "outline"} className="text-xs">
                          {treatment.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground flex-1 mb-3">{treatment.description}</p>
                      <p className="text-xs font-medium text-primary mb-4">{treatment.sessions}</p>
                      <Button size="sm" className="w-full gap-1" variant="outline">
                        Start Treatment Plan
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="text-center py-8">
              <p className="text-sm text-muted-foreground mb-4">
                Ready to begin your treatment journey?
              </p>
              <Button size="lg" className="gap-2" asChild>
                <a href="/assessment">
                  Book Your Diagnostic Appointment
                  <ChevronRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </ScrollReveal>

        </div>
      </section>
    </div>
  );
}
