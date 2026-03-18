import { useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeLabel?: string;
  afterLabel?: string;
  beforeContent: React.ReactNode;
  afterContent: React.ReactNode;
  className?: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  beforeLabel = "Before",
  afterLabel = "After",
  beforeContent,
  afterContent,
  className,
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      isDragging.current = true;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    },
    [updatePosition],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return;
      updatePosition(e.clientX);
    },
    [updatePosition],
  );

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPosition((prev) => Math.max(0, prev - 5));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setPosition((prev) => Math.min(100, prev + 5));
      }
    },
    [],
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative select-none touch-none overflow-hidden rounded-md",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      aria-label="Before and after comparison slider"
      data-testid="slider-before-after"
    >
      <div className="relative aspect-[4/3]">
        <div className="absolute inset-0">{afterContent}</div>

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <div
            className="h-full"
            style={{ width: containerRef.current?.offsetWidth || "100%" }}
          >
            {beforeContent}
          </div>
        </div>

        <div
          className="absolute top-0 bottom-0 z-10 flex items-center justify-center"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="w-0.5 h-full bg-white/90 dark:bg-white/80" />
          <div
            className="absolute w-9 h-9 rounded-full bg-white dark:bg-neutral-200 flex items-center justify-center shadow-md cursor-grab active:cursor-grabbing"
            role="slider"
            aria-label="Drag to compare before and after"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={position}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            data-testid="handle-before-after"
          >
            <GripVertical className="w-4 h-4 text-neutral-600" />
          </div>
        </div>

        <div className="absolute bottom-3 left-3 z-10">
          <span className="text-xs font-medium px-2 py-1 rounded-md bg-background/80 dark:bg-background/60 text-foreground">
            {beforeLabel}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 z-10">
          <span className="text-xs font-medium px-2 py-1 rounded-md bg-background/80 dark:bg-background/60 text-foreground">
            {afterLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
