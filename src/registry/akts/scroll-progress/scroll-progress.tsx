"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";

export interface ScrollProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Element that scrolls; the page when left out. */
  target?: React.RefObject<HTMLElement | null>;
  /** Fixed to the top of the window (default) or placed where you render it. */
  position?: "fixed" | "inline";
  /** bar: a thin line · ring: a small circle that fills, e.g. beside a back-to-top button */
  variant?: "bar" | "ring";
  /** Bar height or ring stroke, in pixels. */
  thickness?: number;
  /** Called with the progress from 0 to 1. */
  onValueChange?: (value: number) => void;
}

/**
 * How far the reader is through a page or a scrolling panel. It follows the scroll exactly
 * (no easing), so it never lags or overshoots, and moves only transform, so it costs no layout.
 * Hidden from screen readers; it repeats what the scrollbar already says.
 */
export function ScrollProgress({ target, position = "fixed", variant = "bar", thickness, onValueChange, className, style, ...props }: ScrollProgressProps) {
  const [p, setP] = React.useState(0);
  const cb = React.useRef(onValueChange);
  cb.current = onValueChange;
  React.useEffect(() => {
    const el = target?.current ?? null;
    let raf = 0;
    const read = () => {
      raf = 0;
      const top = el ? el.scrollTop : window.scrollY;
      const max = el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      const v = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
      setP(v);
      cb.current?.(v);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    const src: HTMLElement | Window = el ?? window;
    src.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { src.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [target]);

  if (variant === "ring") {
    const sw = thickness ?? 2.5;
    const r = 10 - sw / 2;
    const c = 2 * Math.PI * r;
    return (
      <div aria-hidden data-slot="scroll-progress" className={cn("size-6 text-[var(--akts-fg)]", className)} style={style} {...props}>
        <svg viewBox="0 0 20 20" className="size-full -rotate-90">
          <circle cx="10" cy="10" r={r} fill="none" stroke="var(--akts-hairline)" strokeWidth={sw} />
          <circle cx="10" cy="10" r={r} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} />
        </svg>
      </div>
    );
  }
  return (
    <div
      aria-hidden
      data-slot="scroll-progress"
      className={cn(position === "fixed" ? "fixed inset-x-0 top-0 z-50" : "relative w-full", "pointer-events-none overflow-hidden", className)}
      style={{ height: thickness ?? 2, ...style }}
      {...props}
    >
      <div className="h-full w-full origin-left bg-[var(--akts-fg)]" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}
