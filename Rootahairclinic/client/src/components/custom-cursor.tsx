import { useState, useEffect, useRef, useCallback } from "react";

interface Position {
  x: number;
  y: number;
}

type CursorMode = "default" | "view" | "action";

const TRAIL_LENGTH = 7;
const FOLLOWER_SPEED = 0.12;

export function CustomCursor() {
  const [isTouch, setIsTouch] = useState(true);
  const [visible, setVisible] = useState(false);
  const modeRef = useRef<CursorMode>("default");
  const [mode, setMode] = useState<CursorMode>("default");
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef<Position>({ x: -100, y: -100 });
  const followerPosRef = useRef<Position>({ x: -100, y: -100 });
  const trailPositions = useRef<Position[]>(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: -100, y: -100 }))
  );
  const rafRef = useRef<number>(0);
  const pulsePhase = useRef(0);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(isTouchDevice);

    if (!isTouchDevice) {
      document.body.style.cursor = "none";
      return () => {
        document.body.style.cursor = "";
      };
    }
  }, []);

  const animate = useCallback(() => {
    const follower = followerPosRef.current;
    const target = posRef.current;

    follower.x += (target.x - follower.x) * FOLLOWER_SPEED;
    follower.y += (target.y - follower.y) * FOLLOWER_SPEED;

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
    }

    if (followerRef.current) {
      followerRef.current.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0) translate(-50%, -50%)`;
    }

    if (pulseRef.current) {
      if (modeRef.current === "action") {
        pulsePhase.current += 0.04;
        const scale = 1 + Math.sin(pulsePhase.current) * 0.2;
        const opacity = 0.3 + Math.sin(pulsePhase.current) * 0.15;
        pulseRef.current.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        pulseRef.current.style.opacity = String(opacity);
      } else {
        pulseRef.current.style.opacity = "0";
      }
    }

    for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
      trailPositions.current[i] = { ...trailPositions.current[i - 1] };
    }
    trailPositions.current[0] = { x: follower.x, y: follower.y };

    trailRefs.current.forEach((el, i) => {
      if (el) {
        const pos = trailPositions.current[i];
        const opacity = (1 - i / TRAIL_LENGTH) * 0.25;
        const scale = 1 - (i / TRAIL_LENGTH) * 0.6;
        el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = String(opacity);
      }
    });

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorEl = target.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        const cursorType = cursorEl.getAttribute("data-cursor") as CursorMode;
        modeRef.current = cursorType || "default";
        setMode(cursorType || "default");
      } else {
        modeRef.current = "default";
        setMode("default");
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isTouch, visible, animate]);

  if (isTouch) return null;

  const innerSize = mode === "default" ? 12 : mode === "view" ? 16 : 14;
  const outerSize = mode === "default" ? 28 : mode === "view" ? 42 : 38;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    >
      {trailPositions.current.map((_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          className="fixed top-0 left-0 rounded-full"
          style={{
            width: 4,
            height: 4,
            backgroundColor: "hsl(175, 45%, 55%)",
            opacity: 0,
            willChange: "transform, opacity",
          }}
        />
      ))}

      <div
        ref={pulseRef}
        className="fixed top-0 left-0 rounded-full"
        style={{
          width: 48,
          height: 48,
          border: "1.5px solid hsl(175, 45%, 55%)",
          boxShadow: "0 0 16px hsl(175, 45%, 55% / 0.25)",
          opacity: 0,
          willChange: "transform, opacity",
        }}
      />

      <div
        ref={followerRef}
        className="fixed top-0 left-0 rounded-full"
        style={{
          width: outerSize,
          height: outerSize,
          border: `1.5px solid hsl(175, 45%, 50%)`,
          opacity: visible ? (mode === "default" ? 0.4 : 0.6) : 0,
          transition: "width 0.3s ease, height 0.3s ease, opacity 0.3s ease",
          willChange: "transform",
        }}
      />

      <div
        ref={cursorRef}
        className="fixed top-0 left-0 rounded-full flex items-center justify-center"
        style={{
          width: innerSize,
          height: innerSize,
          backgroundColor: mode === "view" ? "transparent" : "hsl(175, 45%, 55%)",
          opacity: visible ? 0.9 : 0,
          transition: "width 0.3s ease, height 0.3s ease, opacity 0.3s ease, background-color 0.3s ease",
          willChange: "transform",
          boxShadow: "0 0 8px hsl(175, 45%, 55% / 0.4)",
        }}
      >
        {mode === "view" && (
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="hsl(175, 45%, 60%)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        )}
      </div>

      <style>{`
        * { cursor: none !important; }
      `}</style>
    </div>
  );
}
