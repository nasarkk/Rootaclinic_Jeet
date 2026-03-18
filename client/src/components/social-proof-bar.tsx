import { useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";
import { useLocation } from "wouter";

const FIRST_NAMES = [
  "Rahul", "Priya", "Amit", "Sneha", "Vikram", "Anjali", "Rohan", "Neha",
  "Arjun", "Pooja", "Siddharth", "Kavita", "Manish", "Deepika", "Rajesh",
  "Meera", "Karan", "Swati", "Nikhil", "Ritu",
];

const CITIES = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune", "Kolkata",
  "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Indore", "Nagpur", "Surat",
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateMessage(): string {
  const type = Math.floor(Math.random() * 4);
  switch (type) {
    case 0:
      return `${randomFrom(FIRST_NAMES)} from ${randomFrom(CITIES)} booked an assessment ${randomInt(1, 45)} min ago`;
    case 1:
      return `${randomInt(12, 48)} assessments completed this week`;
    case 2:
      return `Dr. Ritesh reviewed ${randomInt(3, 15)} cases today`;
    case 3:
    default:
      return `${randomFrom(FIRST_NAMES)} started their treatment journey`;
  }
}

const DISMISSED_KEY = "social-proof-dismissed";

export function SocialProofBar() {
  const [location] = useLocation();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState(generateMessage);
  const [fading, setFading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > window.innerHeight * 0.8;
      setVisible(scrolled);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setMessage(generateMessage());
        setFading(false);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {}
  }, []);

  const hiddenPages = ["/admin", "/dashboard"];
  if (hiddenPages.includes(location)) return null;
  if (dismissed || isMobile || !visible) return null;

  return (
    <div
      data-testid="social-proof-bar"
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-3 px-4"
      style={{ height: 40 }}
    >
      <div
        className="absolute inset-0 bg-background/70 dark:bg-background/80 backdrop-blur-md border-t border-border/40"
        style={{ pointerEvents: "none" }}
      />
      <div className="relative flex items-center justify-center gap-3 w-full max-w-screen-xl mx-auto">
        <span
          className="relative flex h-2 w-2 shrink-0"
          data-testid="live-indicator"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
        </span>

        <span
          data-testid="text-social-proof-message"
          className={`text-sm text-muted-foreground transition-opacity duration-300 ${fading ? "opacity-0" : "opacity-100"}`}
        >
          {message}
        </span>

        <button
          data-testid="button-dismiss-social-proof"
          onClick={handleDismiss}
          className="relative ml-auto p-1 rounded-md text-muted-foreground/60 hover-elevate active-elevate-2"
          aria-label="Dismiss"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
