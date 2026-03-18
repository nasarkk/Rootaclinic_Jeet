import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Clock, Stethoscope, Search, Pill, UserCheck, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface DiagnosticCase {
  src: string;
  label: string;
  detail: string;
  category: string[];
  duration: string;
  diagnosis: string;
  rootCause: string;
  treatment: string;
  doctor?: string;
}

interface DiagnosticCaseCardProps {
  result: DiagnosticCase;
  index: number;
}

export function DiagnosticCaseCard({ result, index }: DiagnosticCaseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      data-testid={`diagnostic-case-card-${index}`}
    >
      <motion.div
        animate={{
          scale: isExpanded ? 1.02 : 1,
          y: isExpanded ? -4 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="rounded-xl overflow-hidden border backdrop-blur-sm bg-white/80 dark:bg-card/80 shadow-sm hover:shadow-xl transition-shadow duration-300"
      >
        <div
          className="aspect-[4/3] overflow-hidden relative cursor-pointer"
          onClick={handleToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggle();
            }
          }}
        >
          <img
            src={result.src}
            alt={result.label}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 h-[40%] w-px bg-white/40" />
          <div className="absolute top-2 left-0 right-0 flex items-center justify-between px-3 pointer-events-none">
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/70 drop-shadow-md">Before</span>
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/70 drop-shadow-md">After</span>
          </div>
          <Badge className="absolute top-7 left-2 bg-white/90 text-foreground text-[10px] no-default-hover-elevate">
            <Clock className="w-3 h-3 mr-1" />
            {result.duration}
          </Badge>
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <h3 className="text-white font-semibold text-sm leading-tight">{result.label}</h3>
            <p className="text-white/70 text-xs mt-0.5">{result.detail}</p>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="p-4 space-y-2.5 border-t border-border/50 bg-gradient-to-b from-muted/30 to-transparent">
                <div className="flex items-start gap-2">
                  <Search className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Diagnosis</p>
                    <p className="text-sm font-semibold">{result.diagnosis}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Stethoscope className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Root Cause</p>
                    <p className="text-sm">{result.rootCause}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Pill className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Treatment</p>
                    <p className="text-sm">{result.treatment}</p>
                  </div>
                </div>
                {result.doctor && (
                  <div className="flex items-center gap-2 pt-1 border-t border-border/30">
                    <UserCheck className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    <p className="text-xs text-muted-foreground">
                      Supervised by <span className="font-medium text-foreground">{result.doctor}</span>
                    </p>
                  </div>
                )}
                <Link href="/results">
                  <div className="flex items-center gap-1.5 text-primary text-xs font-medium pt-1 cursor-pointer hover:underline">
                    View all results <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
