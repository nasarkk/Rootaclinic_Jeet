import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, Sparkles } from "lucide-react";
import { Link } from "wouter";

const SESSION_KEY = "roota-exit-popup-shown";

export function ExitIntentPopup() {
  const [show, setShow] = useState(false);

  const triggerPopup = useCallback(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    sessionStorage.setItem(SESSION_KEY, "true");
    setShow(true);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        triggerPopup();
      }
    };

    let inactivityTimer: ReturnType<typeof setTimeout>;

    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        triggerPopup();
      }, 60000);
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousemove", resetTimer, { passive: true });
    window.addEventListener("keydown", resetTimer, { passive: true });
    window.addEventListener("scroll", resetTimer, { passive: true });
    window.addEventListener("touchstart", resetTimer, { passive: true });

    resetTimer();

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("scroll", resetTimer);
      window.removeEventListener("touchstart", resetTimer);
      clearTimeout(inactivityTimer);
    };
  }, [triggerPopup]);

  const handleClose = () => setShow(false);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
          data-testid="overlay-exit-intent"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="relative max-w-md w-full p-6 text-center" data-testid="card-exit-intent">
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-3 right-3"
                onClick={handleClose}
                aria-label="Close popup"
                data-testid="button-close-exit-popup"
              >
                <X className="w-4 h-4" />
              </Button>

              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
              </div>

              <h2 className="font-serif text-2xl font-bold mb-2">
                Wait! Before You Go...
              </h2>
              <p className="text-muted-foreground mb-6">
                Get your free personalized Hair Health Score in just 2 minutes. Understand your hair condition and discover the right treatment path.
              </p>

              <Link href="/assessment" onClick={handleClose}>
                <Button className="w-full" data-testid="button-exit-intent-cta">
                  Get Your Free Hair Health Score
                </Button>
              </Link>

              <button
                onClick={handleClose}
                className="mt-3 text-sm text-muted-foreground"
                data-testid="button-exit-intent-dismiss"
              >
                No thanks, I'll continue browsing
              </button>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
