import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResultsLightboxProps {
  images: { src: string; alt: string; label: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ResultsLightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: ResultsLightboxProps) {
  const goNext = useCallback(() => {
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const goPrev = useCallback(() => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, goNext, goPrev]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={onClose}
          data-testid="lightbox-overlay"
        >
          <div className="absolute inset-0 bg-black/85" />

          <div
            className="relative z-10 w-full max-w-4xl mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white/80 hover:text-white hover:bg-white/10"
              onClick={onClose}
              aria-label="Close lightbox"
              data-testid="button-lightbox-close"
            >
              <X className="w-6 h-6" />
            </Button>

            <div className="relative">
              <motion.img
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                className="w-full rounded-lg shadow-2xl"
                data-testid="img-lightbox-current"
              />

              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white hover:bg-black/60"
                onClick={goPrev}
                aria-label="Previous image"
                data-testid="button-lightbox-prev"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 text-white hover:bg-black/60"
                onClick={goNext}
                aria-label="Next image"
                data-testid="button-lightbox-next"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            <div className="mt-3 flex items-center justify-between text-white/80">
              <p className="text-sm font-medium" data-testid="text-lightbox-label">
                {images[currentIndex].label}
              </p>
              <p className="text-xs" data-testid="text-lightbox-counter">
                {currentIndex + 1} of {images.length}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
