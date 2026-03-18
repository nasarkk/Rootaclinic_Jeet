import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Microscope,
  ClipboardList,
  CheckCircle2,
  MessageCircle,
  CalendarCheck,
  X,
  Send,
  Home,
  Stethoscope,
  FileText,
  Package,
  Star,
  ArrowRight,
  BadgeCheck,
  Users,
  Clock,
  TrendingUp,
  Loader2,
  Check,
  Sparkles,
  Phone,
  User,
  AlertCircle,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Link, useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";

import patientImg1 from "@assets/image_(1)_1772104529826.webp";
import patientImg2 from "@assets/image_(3)_1772104529826.webp";
import patientImg3 from "@assets/image_(5)_1772104529826.webp";
import patientImg4 from "@assets/image_(7)_1772104529825.webp";
import drRiteshImg from "@assets/image_1772217036070.webp";
import consultationImg from "@assets/treatment-consultation.webp";
import homeVisitImg from "@assets/treatment-home-visit.webp";
import labImg from "@assets/treatment-lab-analysis.webp";
import deliveryImg from "@assets/treatment-delivery.webp";

type PanelType = "diagnose" | "process" | "results" | "chat" | "book" | null;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface QuizAnswers {
  concern: string;
  duration: string;
  treatments: string;
  gender: string;
}

const sectionColors: Record<string, { bg: string; text: string; accent: string; glow: string; border: string }> = {
  diagnose: { bg: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", accent: "from-emerald-500/10 to-transparent", glow: "shadow-emerald-500/20", border: "border-emerald-500/30" },
  process: { bg: "bg-blue-500", text: "text-blue-600 dark:text-blue-400", accent: "from-blue-500/10 to-transparent", glow: "shadow-blue-500/20", border: "border-blue-500/30" },
  results: { bg: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", accent: "from-amber-500/10 to-transparent", glow: "shadow-amber-500/20", border: "border-amber-500/30" },
  chat: { bg: "bg-purple-500", text: "text-purple-600 dark:text-purple-400", accent: "from-purple-500/10 to-transparent", glow: "shadow-purple-500/20", border: "border-purple-500/30" },
  book: { bg: "bg-primary", text: "text-primary", accent: "from-primary/10 to-transparent", glow: "shadow-primary/20", border: "border-primary/30" },
};

function DiagnosePanel() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [, setLocation] = useLocation();

  const questions = [
    {
      key: "concern" as const,
      title: "What concerns you most?",
      options: [
        { label: "Hair Fall" },
        { label: "Thinning Crown" },
        { label: "Receding Hairline" },
        { label: "Bald Patches" },
        { label: "Overall Thinning" },
      ],
    },
    {
      key: "duration" as const,
      title: "How long have you noticed this?",
      options: [
        { label: "Less than 6 months" },
        { label: "6-12 months" },
        { label: "1-3 years" },
        { label: "3+ years" },
      ],
    },
    {
      key: "treatments" as const,
      title: "Tried any treatments before?",
      options: [
        { label: "No, this is new" },
        { label: "Over-the-counter products" },
        { label: "Consulted a doctor" },
        { label: "Had a procedure" },
      ],
    },
    {
      key: "gender" as const,
      title: "Your gender?",
      options: [
        { label: "Male" },
        { label: "Female" },
      ],
    },
  ];

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [questions[step].key]: value };
    setAnswers(newAnswers);
    if (step < 3) {
      setTimeout(() => setStep(step + 1), 250);
    } else {
      setTimeout(() => setStep(4), 250);
    }
  };

  const getSeverity = () => {
    const d = answers.duration || "";
    if (d.includes("3+")) return "Advanced";
    if (d.includes("1-3")) return "Moderate";
    return "Early Stage";
  };

  const getResultMessage = () => {
    const severity = getSeverity();
    const gender = answers.gender === "Female" ? "female" : "male";
    const concern = answers.concern?.toLowerCase() || "hair loss";
    if (severity === "Early Stage") {
      return `You're showing signs of early-stage ${gender} ${concern}. Great news — patients who start treatment at this stage see a 95% success rate with our hybrid approach.`;
    }
    if (severity === "Moderate") {
      return `Based on your answers, you may be experiencing moderate ${gender} pattern hair loss. Our PRP + medical therapy combination shows excellent results at this stage.`;
    }
    return `You've been dealing with ${concern} for a while. Even at this stage, our patients see meaningful improvement. Dr. Ritesh Safariya will create a plan tailored to your needs.`;
  };

  const getTimelineEstimate = () => {
    const severity = getSeverity();
    if (severity === "Early Stage") return "3-6 months";
    if (severity === "Moderate") return "6-9 months";
    return "9-12 months";
  };

  if (step === -1) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        <div className="relative rounded-xl overflow-hidden">
          <img loading="lazy" src={patientImg1} alt="Patient transformation" className="w-full h-36 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-white text-sm font-semibold">Find out what's happening with your hair</p>
            <p className="text-white/70 text-xs mt-0.5">60 seconds • Private • Instant results</p>
          </div>
        </div>
        <Button
          className="w-full gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
          onClick={() => setStep(0)}
          data-testid="button-quiz-start"
        >
          <Sparkles className="w-4 h-4" /> Start Free Diagnosis
        </Button>
        <p className="text-[11px] text-muted-foreground text-center">Trusted by 10,000+ patients across India</p>
      </motion.div>
    );
  }

  if (step === 4) {
    const severity = getSeverity();
    const severityPercent = severity === "Early Stage" ? 30 : severity === "Moderate" ? 60 : 85;
    const severityColor = severity === "Early Stage" ? "bg-green-500" : severity === "Moderate" ? "bg-amber-500" : "bg-red-500";
    const severityTextColor = severity === "Early Stage" ? "text-green-600" : severity === "Moderate" ? "text-amber-600" : "text-red-500";
    const conditionPage = answers.gender === "Female" ? "/hair-loss/female" : "/hair-loss/male";

    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="text-center">
          <h3 className="text-base font-bold text-foreground">Your Hair Assessment</h3>
        </div>

        <div className="rounded-xl overflow-hidden border border-border">
          <div className="grid grid-cols-2 gap-px bg-border">
            <div className="relative bg-background">
              <img loading="lazy" src={answers.gender === "Female" ? patientImg2 : patientImg4} alt="Before" className="w-full h-28 object-cover" />
              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded">Before</span>
            </div>
            <div className="relative bg-background">
              <img loading="lazy" src={answers.gender === "Female" ? patientImg3 : patientImg1} alt="After" className="w-full h-28 object-cover" />
              <span className="absolute bottom-1 left-1 bg-primary/80 text-white text-[9px] px-1.5 py-0.5 rounded">After Treatment</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Severity Level</span>
            <span className={`text-xs font-bold ${severityTextColor}`} data-testid="text-quiz-severity">{severity}</span>
          </div>
          <div className="h-2.5 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${severityPercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full rounded-full ${severityColor}`}
            />
          </div>
        </div>

        <div className="bg-muted/50 rounded-lg p-3 border border-primary/20">
          <p className="text-[13px] text-foreground leading-relaxed" data-testid="text-quiz-message">
            {getResultMessage()}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg px-3 py-2">
          <TrendingUp className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <p className="text-xs font-medium text-foreground">Expected results in {getTimelineEstimate()}</p>
            <p className="text-[10px] text-muted-foreground">Based on patients with similar profiles</p>
          </div>
        </div>

        <Button
          className="w-full gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg h-11 text-sm"
          onClick={() => setLocation("/assessment")}
          data-testid="button-quiz-book-assessment"
        >
          Get Your Free Expert Assessment <ArrowRight className="w-4 h-4" />
        </Button>

        <div className="flex justify-between">
          <button onClick={() => setLocation(conditionPage)} className="text-xs text-primary hover:underline" data-testid="link-quiz-learn-more">
            Learn more →
          </button>
          <button onClick={() => { setStep(-1); setAnswers({}); }} className="text-xs text-muted-foreground hover:text-foreground" data-testid="button-quiz-retake">
            Retake quiz
          </button>
        </div>
      </motion.div>
    );
  }

  const q = questions[step];
  const progressWidth = ((step + 1) / 4) * 100;

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px] text-muted-foreground">
          <span>Question {step + 1} of 4</span>
          <span>{Math.round(progressWidth)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressWidth}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <h3 className="text-[15px] font-semibold mb-3 text-foreground" data-testid="text-quiz-question">
            {q.title}
          </h3>
          <div className="space-y-2">
            {q.options.map((opt) => (
              <button
                key={opt.label}
                onClick={() => handleAnswer(opt.label)}
                className="w-full text-left px-4 py-3.5 rounded-xl border border-border hover:border-emerald-400 transition-all text-[13px] text-foreground flex items-center gap-3 group"
                data-testid={`button-quiz-option-${opt.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="flex-1">{opt.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProcessPanel() {
  const [, setLocation] = useLocation();

  const steps = [
    { img: consultationImg, title: "Free Assessment", desc: "Book online. Our team calls within 24 hours.", num: 1, active: true },
    { img: homeVisitImg, title: "Home Visit", desc: "Certified technician — scalp analysis, blood work, photos.", num: 2 },
    { img: drRiteshImg, title: "Doctor Review", desc: "Dr. Ritesh Safariya personally reviews within 48 hours.", num: 3 },
    { img: labImg, title: "Custom Plan", desc: "Personalized treatment with transparent pricing.", num: 4 },
    { img: deliveryImg, title: "Treatment Delivered", desc: "Medications to your door. Monthly check-ins.", num: 5 },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`flex gap-3 p-2.5 rounded-xl border transition-all ${s.active ? "border-blue-300 dark:border-blue-700 bg-blue-50/50 dark:bg-blue-950/20" : "border-border hover:border-blue-200 dark:hover:border-blue-800"}`}
            data-testid={`process-step-${i}`}
          >
            <div className="relative shrink-0">
              <img loading="lazy" src={s.img} alt={s.title} className="w-14 h-14 rounded-lg object-cover" />
              <span className={`absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${s.active ? "bg-blue-500 animate-pulse" : "bg-muted-foreground/60"}`}>
                {s.num}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-foreground">{s.title}</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950/20 rounded-lg px-3 py-2">
        <Clock className="w-4 h-4 text-blue-500 shrink-0" />
        <p className="text-[11px] text-muted-foreground">Average: <span className="font-medium text-foreground">7 days</span> from booking to treatment plan</p>
      </div>

      <div className="bg-muted/30 rounded-xl p-3 text-center space-y-2">
        <p className="text-xs text-muted-foreground">No hospital visits. Everything happens at your home.</p>
        <Button
          className="w-full gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md h-10"
          onClick={() => setLocation("/assessment")}
          data-testid="button-process-book"
        >
          Start With a Free Call <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function ResultsPanel() {
  const [activeResult, setActiveResult] = useState(0);
  const [, setLocation] = useLocation();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const results = [
    { before: patientImg4, after: patientImg1, label: "Male, 32", treatment: "Crown Restoration", duration: "8 months", type: "PRP + Medical" },
    { before: patientImg2, after: patientImg3, label: "Female, 28", treatment: "Thinning Treatment", duration: "6 months", type: "Medical Therapy" },
  ];

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveResult((prev) => (prev + 1) % 2);
    }, 5000);
  }, []);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTimer]);

  const selectResult = (i: number) => {
    setActiveResult(i);
    startTimer();
  };

  const r = results[activeResult];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: Users, value: "10,000+", label: "Patients" },
          { icon: TrendingUp, value: "95%", label: "Success" },
          { icon: Clock, value: "22", label: "Years" },
        ].map((stat, i) => (
          <div key={i} className="bg-amber-50 dark:bg-amber-950/20 rounded-lg p-2 text-center">
            <stat.icon className="w-4 h-4 text-amber-600 mx-auto mb-0.5" />
            <p className="text-sm font-bold text-foreground">{stat.value}</p>
            <p className="text-[9px] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeResult}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl overflow-hidden border border-amber-200 dark:border-amber-800"
          data-testid={`result-card-${activeResult}`}
        >
          <div className="grid grid-cols-2 gap-px bg-amber-200 dark:bg-amber-800">
            <div className="relative bg-background">
              <img loading="lazy" src={r.before} alt="Before" className="w-full h-32 object-cover" />
              <span className="absolute bottom-1.5 left-1.5 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">Before</span>
            </div>
            <div className="relative bg-background">
              <img loading="lazy" src={r.after} alt="After" className="w-full h-32 object-cover" />
              <span className="absolute bottom-1.5 left-1.5 bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">After</span>
            </div>
          </div>
          <div className="p-3 bg-background">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold text-foreground">{r.label} — {r.treatment}</p>
            </div>
            <div className="flex gap-2 mt-1.5">
              <span className="text-[10px] bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full font-medium">{r.type}</span>
              <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{r.duration}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center gap-1.5">
        {results.map((_, i) => (
          <button
            key={i}
            onClick={() => selectResult(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === activeResult ? "bg-amber-500 w-5" : "bg-muted"}`}
          />
        ))}
      </div>

      <div className="bg-muted/30 rounded-xl p-3">
        <div className="flex gap-3">
          <img loading="lazy" src={drRiteshImg} alt="Dr. Ritesh Safariya" className="w-10 h-10 rounded-full object-cover shrink-0 border-2 border-amber-300" />
          <div>
            <div className="flex text-amber-500 mb-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
            </div>
            <p className="text-[12px] text-muted-foreground italic leading-relaxed">"After 6 months, I can see significant regrowth. The convenience of not visiting a clinic made all the difference."</p>
            <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1 font-medium">
              — Rahul S. <BadgeCheck className="w-3 h-3 text-amber-500" />
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Button
          className="w-full gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md h-10"
          onClick={() => setLocation("/assessment")}
          data-testid="button-results-start"
        >
          See Your Potential Results <ArrowRight className="w-4 h-4" />
        </Button>
        <button onClick={() => setLocation("/results")} className="w-full text-xs text-amber-600 dark:text-amber-400 hover:underline text-center" data-testid="link-view-all-results">
          View all patient results →
        </button>
      </div>
    </div>
  );
}

function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [messageCount, setMessageCount] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [, setLocation] = useLocation();
  const [hasGreeted, setHasGreeted] = useState(false);

  const quickPrompts = [
    { label: "Best treatment?", full: "What treatment is right for my hair loss?" },
    { label: "Home visit process", full: "How does the home visit work?" },
    { label: "Expected results", full: "What results can I expect?" },
    { label: "Treatment cost", full: "How much does treatment cost?" },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (!hasGreeted) {
      setHasGreeted(true);
      const timer = setTimeout(() => {
        setMessages([{
          role: "assistant",
          content: "Hi! I'm your hair health advisor. I can help you understand your hair loss and find the right treatment. What would you like to know?"
        }]);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [hasGreeted]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    let convId = conversationId;
    if (!convId) {
      try {
        const conv = await apiRequest("POST", "/api/conversations", { title: "Sidebar Chat" });
        const convData = await conv.json();
        convId = convData.id;
        setConversationId(convId);
      } catch {
        return;
      }
    }

    setMessages((prev) => [...prev, { role: "user", content }]);
    setInput("");
    setIsLoading(true);
    setMessageCount((c) => c + 1);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(`/api/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) throw new Error("Failed");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMsg = "";
      let buffer = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const data = JSON.parse(line.slice(6));
            if (data.done) break;
            if (data.content) {
              assistantMsg += data.content;
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: "assistant", content: assistantMsg };
                return updated;
              });
            }
          } catch {}
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;
      setMessages((prev) => {
        if (prev.length > 0 && prev[prev.length - 1].role === "assistant" && !prev[prev.length - 1].content) {
          return [...prev.slice(0, -1), { role: "assistant" as const, content: "Sorry, I'm having trouble connecting. Please try again." }];
        }
        return [...prev, { role: "assistant" as const, content: "Sorry, I'm having trouble connecting. Please try again." }];
      });
    } finally {
      setIsLoading(false);
    }
  }, [conversationId, isLoading]);

  return (
    <div className="flex flex-col" style={{ minHeight: "340px" }}>
      <div className="flex items-center gap-3 mb-3 pb-3 border-b border-border">
        <div className="relative">
          <img loading="lazy" src={drRiteshImg} alt="AI Advisor" className="w-9 h-9 rounded-full object-cover border-2 border-purple-300" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background" />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-foreground">AI Hair Advisor</p>
          <p className="text-[10px] text-green-600">Online • Instant replies</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1" style={{ maxHeight: "260px" }}>
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary text-primary-foreground rounded-br-md"
                  : "bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30 text-foreground border border-purple-100 dark:border-purple-900/30 rounded-bl-md"
              }`}
              data-testid={`chat-message-${i}`}
            >
              {msg.content || (
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Loader2 className="w-3 h-3 animate-spin" /> Thinking...
                </span>
              )}
            </div>
          </motion.div>
        ))}

        {messages.length <= 1 && !isLoading && (
          <div className="grid grid-cols-2 gap-2 mt-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt.label}
                onClick={() => sendMessage(prompt.full)}
                className="px-3 py-2 rounded-xl border border-purple-200 dark:border-purple-800 hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-all text-[11px] text-foreground font-medium text-center"
                data-testid={`button-chat-prompt-${prompt.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {prompt.label}
              </button>
            ))}
          </div>
        )}

        {messageCount >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 border border-purple-200 dark:border-purple-800 rounded-xl p-3 text-center space-y-2"
          >
            <p className="text-[12px] font-medium text-foreground">Ready for personalized expert advice?</p>
            <Button
              size="sm"
              className="w-full gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
              onClick={() => setLocation("/assessment")}
              data-testid="link-chat-book-assessment"
            >
              Book Free Assessment <ArrowRight className="w-3 h-3" />
            </Button>
          </motion.div>
        )}
      </div>

      <div className="flex gap-2 pt-2 border-t border-border">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          placeholder="Ask about treatments..."
          className="text-[13px] rounded-xl"
          disabled={isLoading}
          data-testid="input-chat-message"
        />
        <Button
          size="icon"
          className="shrink-0 rounded-xl bg-purple-600 hover:bg-purple-700"
          onClick={() => sendMessage(input)}
          disabled={isLoading || !input.trim()}
          data-testid="button-chat-send"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function BookPanel() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim() || !concern) return;
    setIsSubmitting(true);
    setError("");
    try {
      await apiRequest("POST", "/api/leads", {
        fullName: name,
        email: `${phone.replace(/\D/g, "")}@quick.roota.in`,
        phone,
        hairCondition: concern,
        source: "sidebar-quick-form",
        notes: `Quick sidebar booking — Concern: ${concern}`,
      });
      setIsSuccess(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-5 py-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto shadow-lg shadow-green-500/30"
        >
          <Check className="w-8 h-8 text-white" />
        </motion.div>
        <div>
          <h3 className="text-lg font-bold text-foreground">You're All Set!</h3>
          <p className="text-[13px] text-muted-foreground mt-2 leading-relaxed">Our team will call you within 24 hours to schedule your free at-home assessment.</p>
        </div>
        <div className="bg-muted/30 rounded-xl p-3 space-y-2">
          <p className="text-[11px] text-muted-foreground font-medium">What happens next:</p>
          <div className="text-[11px] text-muted-foreground space-y-1.5 text-left">
            <p className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center text-[9px] font-bold text-primary">1</span> Confirmation call within 24 hours</p>
            <p className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center text-[9px] font-bold text-primary">2</span> Technician visits at your convenience</p>
            <p className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center text-[9px] font-bold text-primary">3</span> Dr. Ritesh reviews your case personally</p>
          </div>
        </div>
        <a
          href="https://wa.me/919699581541?text=Hi%2C%20I%20just%20booked%20an%20assessment%20on%20your%20website"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[13px] text-[#25D366] hover:underline font-medium"
          data-testid="link-book-whatsapp"
        >
          <SiWhatsapp className="w-4 h-4" /> Chat with us on WhatsApp
        </a>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 rounded-lg px-3 py-2 flex items-center gap-2"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500" />
        </span>
        <p className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">47 people booked this week — Limited slots available</p>
      </motion.div>

      <div className="flex items-center gap-3">
        <img loading="lazy" src={drRiteshImg} alt="Dr. Ritesh Safariya" className="w-10 h-10 rounded-full object-cover border-2 border-primary/30" />
        <p className="text-[12px] text-muted-foreground leading-snug"><span className="font-medium text-foreground">Dr. Ritesh Safariya</span> will personally review your case</p>
      </div>

      <div className="flex justify-center gap-4 text-[11px]">
        <span className="flex items-center gap-1.5 text-green-600"><Check className="w-3.5 h-3.5" /> Free</span>
        <span className="flex items-center gap-1.5 text-green-600"><Check className="w-3.5 h-3.5" /> No Obligation</span>
        <span className="flex items-center gap-1.5 text-green-600"><Check className="w-3.5 h-3.5" /> At Home</span>
      </div>

      <div className="space-y-3">
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="pl-10 text-[13px] rounded-xl h-11"
            data-testid="input-book-name"
          />
        </div>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91-9699581541"
            type="tel"
            className="pl-10 text-[13px] rounded-xl h-11"
            data-testid="input-book-phone"
          />
        </div>
        <Select onValueChange={setConcern} value={concern}>
          <SelectTrigger className="text-[13px] rounded-xl h-11" data-testid="select-book-concern">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-muted-foreground" />
              <SelectValue placeholder="Select your concern" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Hair Fall">Hair Fall</SelectItem>
            <SelectItem value="Thinning">Thinning</SelectItem>
            <SelectItem value="Transplant Consultation">Transplant Consultation</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {error && (
        <p className="text-xs text-red-500 text-center" data-testid="text-book-error">{error}</p>
      )}

      <Button
        className="w-full gap-2 bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-700 text-white shadow-lg h-11 text-[13px] font-semibold rounded-xl"
        onClick={handleSubmit}
        disabled={isSubmitting || !name.trim() || !phone.trim() || !concern}
        data-testid="button-book-submit"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CalendarCheck className="w-4 h-4" />}
        {isSubmitting ? "Booking..." : "Book Free Assessment"}
      </Button>

      <div className="text-center space-y-1.5">
        <Link href="/assessment" className="text-xs text-muted-foreground hover:text-primary" data-testid="link-book-full-form">
          Prefer the detailed form? →
        </Link>
        <p className="text-[10px] text-muted-foreground">Or call: <a href="tel:+919699581541" className="text-primary font-medium">+91 96995 81541</a></p>
      </div>
    </div>
  );
}

const sidebarItems: { key: PanelType; icon: typeof Microscope; label: string; color: string; activeColor: string }[] = [
  { key: "diagnose", icon: Microscope, label: "Diagnose", color: "text-emerald-500", activeColor: "bg-emerald-500" },
  { key: "process", icon: ClipboardList, label: "Process", color: "text-blue-500", activeColor: "bg-blue-500" },
  { key: "results", icon: CheckCircle2, label: "Results", color: "text-amber-500", activeColor: "bg-amber-500" },
  { key: "chat", icon: MessageCircle, label: "Ask Expert", color: "text-purple-500", activeColor: "bg-purple-500" },
  { key: "book", icon: CalendarCheck, label: "Book Free", color: "text-primary", activeColor: "bg-primary" },
];

export function EngagementSidebar() {
  const [visible, setVisible] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelType>(null);
  const [location] = useLocation();

  const hiddenRoutes = ["/admin", "/dashboard"];
  const isHidden = hiddenRoutes.some((r) => location.startsWith(r));

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActivePanel(null);
  }, [location]);

  const togglePanel = (panel: PanelType) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  if (isHidden) return null;

  const panelContent: Record<string, JSX.Element> = {
    diagnose: <DiagnosePanel />,
    process: <ProcessPanel />,
    results: <ResultsPanel />,
    chat: <ChatPanel />,
    book: <BookPanel />,
  };

  const panelTitles: Record<string, string> = {
    diagnose: "Hair Diagnosis Quiz",
    process: "Your Treatment Journey",
    results: "Real Patient Results",
    chat: "Ask Our Expert",
    book: "Book Free Assessment",
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <>
            <div className="hidden md:block">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex items-stretch"
                data-testid="engagement-sidebar"
              >
                <AnimatePresence>
                  {activePanel && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 380, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="overflow-hidden"
                    >
                      <div className="w-[380px] h-full max-h-[560px] bg-background/95 backdrop-blur-xl border border-border/50 border-r-0 rounded-l-2xl shadow-2xl flex flex-col">
                        <div className="relative">
                          <div className={`absolute top-0 left-0 right-0 h-1 rounded-tl-2xl ${activePanel ? sectionColors[activePanel].bg : ""}`} />
                          <div className="flex items-center justify-between p-4 pt-5">
                            <h2 className={`text-[15px] font-bold ${activePanel ? sectionColors[activePanel].text : "text-foreground"}`}>
                              {activePanel ? panelTitles[activePanel] : ""}
                            </h2>
                            <button
                              onClick={() => setActivePanel(null)}
                              className="w-7 h-7 rounded-full bg-muted/80 hover:bg-muted flex items-center justify-center transition-colors"
                              data-testid="button-sidebar-close"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className={`flex-1 overflow-y-auto p-4 pt-0 bg-gradient-to-b ${activePanel ? sectionColors[activePanel].accent : ""}`}>
                          {activePanel && panelContent[activePanel]}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-col bg-background/95 backdrop-blur-xl border border-border/50 rounded-l-2xl shadow-lg overflow-hidden">
                  {sidebarItems.map((item) => {
                    const isActive = activePanel === item.key;
                    const isBook = item.key === "book";
                    return (
                      <button
                        key={item.key}
                        onClick={() => togglePanel(item.key)}
                        className={`relative flex flex-col items-center justify-center w-[68px] py-3.5 transition-all ${
                          isActive
                            ? `${item.activeColor} text-white shadow-lg`
                            : `${item.color} hover:bg-muted/50`
                        }`}
                        data-testid={`button-sidebar-${item.key}`}
                      >
                        {isBook && !isActive && (
                          <span className="absolute top-2 right-2.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                            </span>
                          </span>
                        )}
                        {item.key === "chat" && !isActive && (
                          <span className="absolute -top-1 -left-2 bg-purple-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full animate-pulse whitespace-nowrap shadow-md">
                            Need help?
                          </span>
                        )}
                        <item.icon className="w-[22px] h-[22px]" />
                        <span className={`text-[10px] mt-1 font-semibold leading-tight ${isActive ? "text-white" : ""}`}>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <div className="md:hidden">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="fixed bottom-0 left-0 right-0 z-40"
                data-testid="engagement-bottombar"
              >
                <AnimatePresence>
                  {activePanel && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-background/95 backdrop-blur-xl border-t border-border/50 shadow-2xl max-h-[75vh] flex flex-col">
                        <div className="relative">
                          <div className={`absolute top-0 left-0 right-0 h-1 ${activePanel ? sectionColors[activePanel].bg : ""}`} />
                          <div className="flex items-center justify-between p-3 pt-4">
                            <div className="w-8 h-1 rounded-full bg-muted mx-auto absolute top-1.5 left-1/2 -translate-x-1/2" />
                            <h2 className={`text-[14px] font-bold ${activePanel ? sectionColors[activePanel].text : "text-foreground"}`}>
                              {activePanel ? panelTitles[activePanel] : ""}
                            </h2>
                            <button
                              onClick={() => setActivePanel(null)}
                              className="w-7 h-7 rounded-full bg-muted/80 hover:bg-muted flex items-center justify-center"
                              data-testid="button-mobile-panel-close"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className={`flex-1 overflow-y-auto p-4 bg-gradient-to-b ${activePanel ? sectionColors[activePanel].accent : ""}`} style={{ maxHeight: "60vh" }}>
                          {activePanel && panelContent[activePanel]}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex bg-background/95 backdrop-blur-xl border-t border-border/50 shadow-lg pb-[env(safe-area-inset-bottom)]">
                  {sidebarItems.map((item) => {
                    const isActive = activePanel === item.key;
                    const isBook = item.key === "book";
                    return (
                      <button
                        key={item.key}
                        onClick={() => togglePanel(item.key)}
                        className={`relative flex-1 flex flex-col items-center justify-center py-2.5 transition-all ${
                          isActive
                            ? `${item.color} bg-muted/50`
                            : "text-muted-foreground"
                        }`}
                        data-testid={`button-mobile-${item.key}`}
                      >
                        {isBook && !isActive && (
                          <span className="absolute top-1.5 right-1/2 translate-x-3">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
                            </span>
                          </span>
                        )}
                        {item.key === "chat" && !isActive && (
                          <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-[7px] font-bold px-1.5 py-0.5 rounded-full animate-pulse whitespace-nowrap shadow-md">
                            Need help?
                          </span>
                        )}
                        <item.icon className="w-5 h-5" />
                        <span className="text-[9px] mt-0.5 font-semibold">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

    </>
  );
}
