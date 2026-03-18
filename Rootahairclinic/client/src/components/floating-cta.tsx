import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CalendarCheck } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Link } from "wouter";

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex flex-col gap-3"
        >
          <a
            href="https://wa.me/919699581541?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Roota%20Hair%20Clinic"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-whatsapp"
          >
            <Button
              size="icon"
              variant="default"
              className="rounded-full bg-[#25D366] dark:bg-[#25D366] border-[#1da851] dark:border-[#1da851] shadow-lg"
            >
              <SiWhatsapp className="w-5 h-5" />
            </Button>
          </a>
          <Link href="/assessment" data-testid="link-floating-cta">
            <Button className="rounded-full shadow-lg gap-2">
              <CalendarCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Book Assessment</span>
            </Button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
