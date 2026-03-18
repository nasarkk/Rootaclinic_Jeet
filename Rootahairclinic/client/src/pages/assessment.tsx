import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { usePageMeta } from "@/hooks/use-page-meta";
import { MedicalDisclaimer } from "@/components/medical-disclaimer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollReveal } from "@/components/scroll-reveal";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Stethoscope,
  Heart,
  Activity,
  Shield,
  Camera,
  Loader2,
  Users,
  TrendingUp,
  Lock,
  ShieldCheck,
  Star,
  Quote,
} from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import {
  calculateHairScore,
  getSeverityColor,
  getSeverityBgColor,
  type HairScoreResult,
} from "@/lib/hairScore";
import proofImg3 from "@assets/image_(3)_1772104529826.webp";

const assessmentSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  age: z.coerce.number().min(12, "Must be at least 12").max(100, "Must be at most 100").optional().or(z.literal(undefined)),
  gender: z.string().optional(),
  hairCondition: z.string().optional(),
  severity: z.string().optional(),
  duration: z.string().optional(),
  areasAffected: z.string().optional(),
  diet: z.string().optional(),
  stressLevel: z.string().optional(),
  sleepHours: z.string().optional(),
  medicalHistory: z.string().optional(),
  currentTreatments: z.string().optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  pincode: z.string().optional(),
  notes: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Privacy Policy to continue",
  }),
});

type AssessmentFormData = z.infer<typeof assessmentSchema>;

const STEPS = [
  { label: "Basic Info", icon: User },
  { label: "Hair Condition", icon: ClipboardList },
  { label: "Lifestyle", icon: Heart },
  { label: "Schedule", icon: Calendar },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 80 : -80,
    opacity: 0,
  }),
};

export default function Assessment() {
  usePageMeta({
    title: "Free Hair Health Assessment",
    description: "Take Roota Hair Clinic's free hair health assessment. Get your personalized Hair Health Score and expert recommendations for your hair condition.",
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [scoreResult, setScoreResult] = useState<HairScoreResult | null>(null);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoAnalysis, setPhotoAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const handlePhotoChange = async (file: File | null) => {
    setPhotoFile(file);
    if (!file) {
      setPhotoAnalysis(null);
      return;
    }
    setIsAnalyzing(true);
    try {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const res = await apiRequest("POST", "/api/analyze-photo", {
        image: base64,
        hairCondition: form.getValues("hairCondition"),
        severity: form.getValues("severity"),
      });
      const analysis = await res.json();
      setPhotoAnalysis(analysis);
    } catch (error) {
      toast({
        title: "Photo Analysis Failed",
        description: "Could not analyze the photo. You can still continue with the assessment.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const form = useForm<AssessmentFormData>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      age: undefined,
      gender: "",
      hairCondition: "",
      severity: "",
      duration: "",
      areasAffected: "",
      diet: "",
      stressLevel: "",
      sleepHours: "",
      medicalHistory: "",
      currentTreatments: "",
      preferredDate: "",
      preferredTime: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      notes: "",
      consent: false,
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: AssessmentFormData) => {
      const result = calculateHairScore({
        hairCondition: data.hairCondition,
        severity: data.severity,
        stressLevel: data.stressLevel,
        sleepHours: data.sleepHours,
        medicalHistory: data.medicalHistory,
      });
      setScoreResult(result);
      const payload = {
        ...data,
        hairScore: result.score,
        severity: result.severity,
        ...(photoAnalysis ? { photoAnalysis } : {}),
      };
      const res = await apiRequest("POST", "/api/leads", payload);
      return res.json();
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const [showActions, setShowActions] = useState(false);

  useEffect(() => {
    if (isSuccess && scoreResult) {
      setAnimatedScore(0);
      const target = scoreResult.score;
      const duration = 1500;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setAnimatedScore(target);
          clearInterval(timer);
        } else {
          setAnimatedScore(Math.round(current));
        }
      }, stepTime);

      const actionsTimer = setTimeout(() => {
        setShowActions(true);
      }, 4000);

      return () => {
        clearInterval(timer);
        clearTimeout(actionsTimer);
      };
    }
  }, [isSuccess, scoreResult]);

  const progressValue = ((currentStep + 1) / STEPS.length) * 100;

  const validateCurrentStep = async () => {
    let fieldsToValidate: (keyof AssessmentFormData)[] = [];
    switch (currentStep) {
      case 0:
        fieldsToValidate = ["fullName", "email", "phone"];
        break;
      case 1:
        fieldsToValidate = ["hairCondition"];
        break;
      case 2:
        fieldsToValidate = [];
        break;
      case 3:
        fieldsToValidate = ["consent"];
        break;
    }
    if (fieldsToValidate.length === 0) return true;
    const result = await form.trigger(fieldsToValidate);
    return result;
  };

  const goNext = async () => {
    const isValid = await validateCurrentStep();
    if (!isValid) return;
    if (currentStep < STEPS.length - 1) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    }
  };

  const goPrev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
    }
  };

  const onSubmit = (data: AssessmentFormData) => {
    mutation.mutate(data);
  };

  if (isSuccess && scoreResult) {
    const severityColorClass = getSeverityColor(scoreResult.severity);
    const severityBgClass = getSeverityBgColor(scoreResult.severity);

    return (
      <div data-testid="page-assessment" className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <ScrollReveal variant="fadeUp">
            <Card>
              <CardContent className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Activity className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                      Your Hair Health Score
                    </span>
                  </div>

                  <div className="relative w-40 h-40 mx-auto mb-6">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-muted/30"
                      />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        strokeWidth="8"
                        strokeLinecap="round"
                        className={severityBgClass}
                        stroke="currentColor"
                        strokeDasharray={`${2 * Math.PI * 52}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                        animate={{
                          strokeDashoffset:
                            2 * Math.PI * 52 * (1 - scoreResult.score / 100),
                        }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span
                        className={`text-4xl font-bold ${severityColorClass}`}
                        data-testid="text-hair-score"
                      >
                        {animatedScore}
                      </span>
                      <span className="text-xs text-muted-foreground">/100</span>
                    </div>
                  </div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                  >
                    <span
                      className={`inline-block text-lg font-semibold ${severityColorClass} mb-1`}
                      data-testid="text-severity-label"
                    >
                      {scoreResult.severity}
                    </span>
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.4 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    className="mb-3"
                  >
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
                  </motion.div>
                  <h2
                    className="font-serif text-2xl font-bold mt-2 mb-3"
                    data-testid="text-success-title"
                  >
                    🎉 Assessment Booked Successfully!
                  </h2>

                  <div className="bg-primary/5 rounded-md p-4 mb-6 text-left">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <p
                        className="text-sm text-muted-foreground"
                        data-testid="text-recommendation"
                      >
                        {scoreResult.recommendation}
                      </p>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-5 mb-6 text-left" data-testid="what-happens-next">
                    <h3 className="font-serif text-base font-semibold mb-4 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      What Happens Next
                    </h3>
                    <div className="space-y-3">
                      {[
                        { step: 1, title: "Specialist Assigned", desc: "We match you with a hair health expert" },
                        { step: 2, title: "Home Visit Scheduled", desc: "First visit typically within 48 hours" },
                        { step: 3, title: "Doctor Reviews Report", desc: "Your specialist creates a personalized plan" },
                        { step: 4, title: "Treatment Delivered", desc: "Custom treatment delivered to your door" },
                      ].map((item, i) => (
                        <motion.div
                          key={item.step}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 1.4 + i * 0.2, duration: 0.3 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {item.step}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{item.title}</p>
                            <p className="text-xs text-muted-foreground">{item.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence>
                    {showActions ? (
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.4 }}
                      >
                        <div className="flex flex-wrap items-center justify-center gap-4">
                          <Link href="/dashboard">
                            <Button data-testid="link-view-dashboard">
                              Go to My Dashboard
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </Link>
                          <Link href="/">
                            <Button variant="outline" data-testid="link-back-home">
                              Back to Home
                            </Button>
                          </Link>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4">
                          Our team will contact you within 24 hours to confirm your appointment.
                          You can also{" "}
                          <a
                            href="https://wa.me/919699581541?text=Hi%2C%20I%20just%20completed%20my%20hair%20assessment%20and%20would%20like%20to%20book%20a%20home%20visit."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary underline"
                          >
                            reach us on WhatsApp
                          </a>{" "}
                          for immediate assistance.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.p
                        className="text-sm text-muted-foreground animate-pulse"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.5 }}
                      >
                        Preparing your dashboard...
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </CardContent>
            </Card>
          </ScrollReveal>

          {photoAnalysis && (
            <ScrollReveal variant="fadeUp">
              <Card className="mt-6" data-testid="card-success-photo-analysis">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Camera className="w-5 h-5 text-primary" />
                    <h3 className="font-serif text-lg font-semibold" data-testid="text-success-analysis-title">AI Photo Analysis</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Hair Density:</span>
                      <span className="ml-1 font-medium" data-testid="text-success-hair-density">{photoAnalysis.hairDensity}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Scalp Condition:</span>
                      <span className="ml-1 font-medium" data-testid="text-success-scalp-condition">{photoAnalysis.scalpCondition}</span>
                    </div>
                  </div>
                  {photoAnalysis.observations?.length > 0 && (
                    <div>
                      <span className="text-sm font-medium">Observations:</span>
                      <ul className="list-disc list-inside text-sm mt-1 space-y-0.5 text-muted-foreground" data-testid="list-success-observations">
                        {photoAnalysis.observations.map((obs: string, i: number) => (
                          <li key={i} data-testid={`text-success-observation-${i}`}>{obs}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {photoAnalysis.recommendedFocusAreas?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2" data-testid="list-success-focus-areas">
                      <span className="text-sm font-medium">Focus Areas:</span>
                      {photoAnalysis.recommendedFocusAreas.map((area: string, i: number) => (
                        <span key={i} className="inline-block text-xs font-medium bg-primary/10 text-primary rounded-md px-2 py-0.5" data-testid={`badge-success-focus-area-${i}`}>{area}</span>
                      ))}
                    </div>
                  )}
                  {photoAnalysis.overallAssessment && (
                    <div className="bg-primary/5 rounded-md p-3 text-sm text-muted-foreground" data-testid="text-success-overall-assessment">
                      {photoAnalysis.overallAssessment}
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>
          )}
        </div>
      </div>
    );
  }

  return (
    <div data-testid="page-assessment" className="min-h-screen bg-background">
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-10 pb-4">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-3xl md:text-4xl font-bold mb-3"
              data-testid="text-assessment-title"
            >
              Book Your Free Hair Assessment
            </h1>
            <p className="text-muted-foreground text-lg">
              Complete this form and our specialists will reach out to schedule
              your at-home visit.
            </p>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-24">
        <div className="lg:hidden mb-6" data-testid="trust-strip-mobile">
          <TrustStripMobile />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <div className="mb-8">
              <div className="flex items-center justify-between gap-2 mb-4">
                {STEPS.map((step, i) => {
                  const StepIcon = step.icon;
                  const isActive = i === currentStep;
                  const isDone = i < currentStep;
                  return (
                    <div
                      key={step.label}
                      className="flex flex-col items-center gap-1.5 flex-1"
                      data-testid={`step-indicator-${i}`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : isDone
                            ? "bg-primary/20 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <StepIcon className="w-5 h-5" />
                        )}
                      </div>
                      <span
                        className={`text-xs font-medium hidden sm:block ${
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <Progress
                value={progressValue}
                className="h-2"
                data-testid="progress-bar"
              />
              <p
                className="text-sm text-muted-foreground mt-2 text-center"
                data-testid="text-step-count"
              >
                Step {currentStep + 1} of {STEPS.length}
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <Card>
                  <CardContent className="p-6 md:p-8">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={currentStep}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        {currentStep === 0 && <StepBasicInfo form={form} />}
                        {currentStep === 1 && <StepHairCondition form={form} photoFile={photoFile} onPhotoChange={handlePhotoChange} photoAnalysis={photoAnalysis} isAnalyzing={isAnalyzing} />}
                        {currentStep === 2 && <StepLifestyle form={form} />}
                        {currentStep === 3 && <StepSchedule form={form} />}
                      </motion.div>
                    </AnimatePresence>

                    <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={goPrev}
                        disabled={currentStep === 0}
                        data-testid="button-prev-step"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Previous
                      </Button>

                      {currentStep < STEPS.length - 1 ? (
                        <Button
                          type="button"
                          onClick={goNext}
                          data-testid="button-next-step"
                        >
                          Next
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          disabled={mutation.isPending}
                          data-testid="button-submit-assessment"
                        >
                          {mutation.isPending
                            ? "Submitting..."
                            : "Book Assessment"}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </form>
            </Form>

            <div className="mt-8">
              <MedicalDisclaimer />
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-2" data-testid="trust-sidebar">
            <TrustSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}

function TrustStripMobile() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {[
            { icon: Users, label: "10,000+ Patients" },
            { icon: TrendingUp, label: "95% Success" },
            { icon: ShieldCheck, label: "Free Assessment" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5 text-sm" data-testid={`trust-mobile-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <item.icon className="w-4 h-4 text-primary shrink-0" />
              <span className="text-muted-foreground font-medium">{item.label}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 mt-3 pt-3 border-t justify-center">
          <Activity className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs text-muted-foreground">47 people booked this week</span>
        </div>
      </CardContent>
    </Card>
  );
}

function TrustSidebar() {
  return (
    <div className="space-y-5 sticky top-24">
      <Card>
        <CardContent className="p-0">
          <div className="aspect-[4/3] overflow-hidden rounded-t-md">
            <img
              src={proofImg3}
              alt="Patient before and after hair treatment result"
              className="w-full h-full object-cover"
              data-testid="img-trust-before-after"
            />
          </div>
          <div className="p-4">
            <p className="text-xs text-muted-foreground text-center">Real patient result — 6 month transformation</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center gap-2" data-testid="trust-stat-badges">
        <Badge variant="secondary" className="no-default-hover-elevate gap-1.5">
          <Users className="w-3.5 h-3.5" />
          10,000+ Patients
        </Badge>
        <Badge variant="secondary" className="no-default-hover-elevate gap-1.5">
          <TrendingUp className="w-3.5 h-3.5" />
          95% Success Rate
        </Badge>
        <Badge variant="secondary" className="no-default-hover-elevate gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          Free Assessment
        </Badge>
      </div>

      <Card data-testid="trust-testimonial">
        <CardContent className="p-4">
          <Quote className="w-5 h-5 text-primary/30 mb-2" />
          <p className="text-sm text-muted-foreground italic leading-relaxed">
            "I was skeptical at first, but the at-home service made everything so easy. Within 4 months, I could see visible regrowth."
          </p>
          <div className="mt-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Rahul M., 32</p>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3 h-3 fill-primary text-primary" />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card data-testid="trust-icons-card">
        <CardContent className="p-4 space-y-3">
          {[
            { icon: Stethoscope, label: "Dermatologist Reviewed" },
            { icon: Lock, label: "Privacy First" },
            { icon: Shield, label: "No Obligation" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2.5" data-testid={`trust-icon-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground font-medium">{item.label}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex items-center justify-center gap-2 bg-primary/5 rounded-md p-3" data-testid="trust-activity-counter">
        <Activity className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-muted-foreground">47 people booked this week</span>
      </div>
    </div>
  );
}

function StepBasicInfo({ form }: { form: ReturnType<typeof useForm<AssessmentFormData>> }) {
  return (
    <div className="space-y-5" data-testid="step-basic-info">
      <div className="mb-6">
        <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Personal Information
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Tell us a bit about yourself so we can personalize your experience. Fields marked with * are required.
        </p>
      </div>

      <FormField
        control={form.control}
        name="fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Full Name *</FormLabel>
            <FormControl>
              <Input
                placeholder="Enter your full name"
                data-testid="input-full-name"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email Address *</FormLabel>
            <FormControl>
              <Input
                type="email"
                placeholder="your@email.com"
                data-testid="input-email"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Phone Number *</FormLabel>
            <FormControl>
              <Input
                type="tel"
                placeholder="+91-9699581541"
                data-testid="input-phone"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField
          control={form.control}
          name="age"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Age <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="e.g. 28"
                  data-testid="input-age"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gender <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger data-testid="select-gender">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}

function StepHairCondition({ form, photoFile, onPhotoChange, photoAnalysis, isAnalyzing }: { form: ReturnType<typeof useForm<AssessmentFormData>>; photoFile: File | null; onPhotoChange: (file: File | null) => void; photoAnalysis: any; isAnalyzing: boolean }) {
  return (
    <div className="space-y-5" data-testid="step-hair-condition">
      <div className="mb-6">
        <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-primary" />
          Hair Condition Details
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Help us understand your hair concerns for a more accurate assessment.
        </p>
      </div>

      <FormField
        control={form.control}
        name="hairCondition"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Type of Hair Problem *</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-hair-condition">
                  <SelectValue placeholder="Select your condition" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="hair-fall">Hair Fall</SelectItem>
                <SelectItem value="thinning">Hair Thinning</SelectItem>
                <SelectItem value="receding-hairline">Receding Hairline</SelectItem>
                <SelectItem value="bald-patches">Bald Patches</SelectItem>
                <SelectItem value="dandruff">Dandruff / Scalp Issues</SelectItem>
                <SelectItem value="premature-greying">Premature Greying</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="severity"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Severity Level <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-severity">
                  <SelectValue placeholder="How severe is it?" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="mild">Mild - Just started noticing</SelectItem>
                <SelectItem value="moderate">Moderate - Noticeable changes</SelectItem>
                <SelectItem value="severe">Severe - Significant hair loss</SelectItem>
                <SelectItem value="advanced">Advanced - Major concerns</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="duration"
        render={({ field }) => (
          <FormItem>
            <FormLabel>How long have you experienced this? <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-duration">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="less-than-3-months">Less than 3 months</SelectItem>
                <SelectItem value="3-6-months">3 - 6 months</SelectItem>
                <SelectItem value="6-12-months">6 - 12 months</SelectItem>
                <SelectItem value="1-2-years">1 - 2 years</SelectItem>
                <SelectItem value="more-than-2-years">More than 2 years</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="areasAffected"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Areas Affected <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-areas-affected">
                  <SelectValue placeholder="Select affected area" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="crown">Crown / Top of Head</SelectItem>
                <SelectItem value="temples">Temples / Sides</SelectItem>
                <SelectItem value="hairline">Hairline / Forehead</SelectItem>
                <SelectItem value="overall">Overall Thinning</SelectItem>
                <SelectItem value="patchy">Patchy / Specific Spots</SelectItem>
                <SelectItem value="multiple">Multiple Areas</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="border-t pt-5 mt-5" data-testid="section-photo-upload">
        <div className="flex items-center gap-2 mb-1">
          <Camera className="w-5 h-5 text-primary" />
          <h4 className="font-semibold" data-testid="text-photo-upload-title">Upload a Hair Photo (Optional)</h4>
        </div>
        <p className="text-sm text-muted-foreground mb-3" data-testid="text-photo-upload-description">
          Upload a clear photo of the affected area for AI-powered analysis
        </p>
        <Input
          type="file"
          accept="image/*"
          data-testid="input-photo-upload"
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            onPhotoChange(file);
          }}
        />

        {isAnalyzing && (
          <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground" data-testid="status-analyzing-photo">
            <Loader2 className="w-4 h-4 animate-spin" />
            Analyzing your photo with AI...
          </div>
        )}

        {photoAnalysis && !isAnalyzing && (
          <Card className="mt-4" data-testid="card-photo-analysis">
            <CardContent className="p-4 space-y-3">
              <h5 className="font-semibold text-sm" data-testid="text-analysis-title">AI Analysis Results</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Hair Density:</span>
                  <span className="ml-1 font-medium" data-testid="text-hair-density">{photoAnalysis.hairDensity}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Scalp Condition:</span>
                  <span className="ml-1 font-medium" data-testid="text-scalp-condition">{photoAnalysis.scalpCondition}</span>
                </div>
              </div>
              {photoAnalysis.observations?.length > 0 && (
                <div>
                  <span className="text-sm text-muted-foreground">Observations:</span>
                  <ul className="list-disc list-inside text-sm mt-1 space-y-0.5" data-testid="list-observations">
                    {photoAnalysis.observations.map((obs: string, i: number) => (
                      <li key={i} data-testid={`text-observation-${i}`}>{obs}</li>
                    ))}
                  </ul>
                </div>
              )}
              {photoAnalysis.recommendedFocusAreas?.length > 0 && (
                <div className="flex flex-wrap items-center gap-2" data-testid="list-focus-areas">
                  <span className="text-sm text-muted-foreground">Focus Areas:</span>
                  {photoAnalysis.recommendedFocusAreas.map((area: string, i: number) => (
                    <span key={i} className="inline-block text-xs font-medium bg-primary/10 text-primary rounded-md px-2 py-0.5" data-testid={`badge-focus-area-${i}`}>{area}</span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function StepLifestyle({ form }: { form: ReturnType<typeof useForm<AssessmentFormData>> }) {
  return (
    <div className="space-y-5" data-testid="step-lifestyle">
      <div className="mb-6">
        <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
          <Heart className="w-5 h-5 text-primary" />
          Lifestyle & Medical History
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Your lifestyle plays a key role in hair health. This helps our doctors
          create a holistic treatment plan.
        </p>
      </div>

      <FormField
        control={form.control}
        name="diet"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Diet Type <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-diet">
                  <SelectValue placeholder="Select your diet" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                <SelectItem value="vegan">Vegan</SelectItem>
                <SelectItem value="eggetarian">Eggetarian</SelectItem>
                <SelectItem value="mixed">Mixed / No Preference</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="stressLevel"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Stress Level <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-stress-level">
                  <SelectValue placeholder="How stressed are you?" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="low">Low - Relaxed lifestyle</SelectItem>
                <SelectItem value="moderate">Moderate - Some stress</SelectItem>
                <SelectItem value="high">High - Frequent stress</SelectItem>
                <SelectItem value="very-high">Very High - Constant stress</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="sleepHours"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Average Sleep (hours/night) <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-sleep-hours">
                  <SelectValue placeholder="Select sleep hours" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="less-than-5">Less than 5 hours</SelectItem>
                <SelectItem value="5-6">5 - 6 hours</SelectItem>
                <SelectItem value="6-7">6 - 7 hours</SelectItem>
                <SelectItem value="7-8">7 - 8 hours</SelectItem>
                <SelectItem value="more-than-8">More than 8 hours</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="medicalHistory"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Relevant Medical History <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <FormControl>
              <Textarea
                placeholder="Any medical conditions, hormonal issues, thyroid problems, etc."
                className="resize-none"
                data-testid="input-medical-history"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="currentTreatments"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Current Treatments or Medications <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <FormControl>
              <Textarea
                placeholder="Any hair treatments, supplements, or medications you're currently using."
                className="resize-none"
                data-testid="input-current-treatments"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

function StepSchedule({ form }: { form: ReturnType<typeof useForm<AssessmentFormData>> }) {
  return (
    <div className="space-y-5" data-testid="step-schedule">
      <div className="mb-6">
        <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Schedule Your Visit
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Choose your preferred date and time for the at-home assessment. Our team
          will confirm availability.
        </p>
      </div>

      <FormField
        control={form.control}
        name="preferredDate"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Preferred Date <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <FormControl>
              <Input
                type="date"
                data-testid="input-preferred-date"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="preferredTime"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Preferred Time Slot <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger data-testid="select-preferred-time">
                  <SelectValue placeholder="Select a time slot" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="9am-11am">9:00 AM - 11:00 AM</SelectItem>
                <SelectItem value="11am-1pm">11:00 AM - 1:00 PM</SelectItem>
                <SelectItem value="2pm-4pm">2:00 PM - 4:00 PM</SelectItem>
                <SelectItem value="4pm-6pm">4:00 PM - 6:00 PM</SelectItem>
                <SelectItem value="6pm-8pm">6:00 PM - 8:00 PM</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="address"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Street Address <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <FormControl>
              <Textarea
                placeholder="Street address where you'd like the technician to visit"
                className="resize-none"
                data-testid="input-address"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
              <FormControl>
                <Input placeholder="e.g. Mumbai" data-testid="input-city" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="state"
          render={({ field }) => (
            <FormItem>
              <FormLabel>State <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
              <FormControl>
                <Input placeholder="e.g. Maharashtra" data-testid="input-state" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="pincode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pincode <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
              <FormControl>
                <Input placeholder="e.g. 400001" maxLength={10} data-testid="input-pincode" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="notes"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Special Notes or Instructions <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
            <FormControl>
              <Textarea
                placeholder="Any specific concerns, directions, or preferences you'd like us to know"
                className="resize-none"
                data-testid="input-notes"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="consent"
        render={({ field }) => (
          <FormItem className="mt-4">
            <div className="flex items-start gap-3 bg-primary/5 rounded-md p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  data-testid="checkbox-consent"
                />
              </FormControl>
              <div className="flex-1">
                <FormLabel className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                  I agree to the{" "}
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                    data-testid="link-consent-privacy"
                  >
                    Privacy Policy
                  </a>{" "}
                  and consent to Roota Hair Clinic collecting and processing my personal and health information for assessment and treatment purposes.
                </FormLabel>
              </div>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
