"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";

/** bar: a thin line along the top or bottom · ring: a small circle that fills · button: a back-to-top button whose ring fills as you read */
export const scrollProgressVariants = ["bar", "ring", "button"] as const;
/**
 * exact: follows the scroll one to one · smooth: eases after the scroll for a softer feel ·
 * fade: shows only while scrolling, then fades away · finish: lights up and pops when you reach the end
 */
export const scrollProgressEffects = ["exact", "smooth", "fade", "finish"] as const;

export interface ScrollProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Element that scrolls; the page when left out. */
  target?: React.RefObject<HTMLElement | null>;
  /** Fixed to the window (default) or placed where you render it. */
  position?: "fixed" | "inline";
  /** bar: a thin line · ring: a small circle that fills · button: a back-to-top button that fills as you scroll */
  variant?: (typeof scrollProgressVariants)[number];
  /** Which edge a fixed bar sits on; a fixed button always sits in the bottom corner. */
  edge?: "top" | "bottom";
  /** exact · smooth · fade (only while scrolling) · finish (pops at the end) */
  effect?: (typeof scrollProgressEffects)[number];
  /** Bar height or ring stroke, in pixels. */
  thickness?: number;
  /** Read out for the back-to-top button. */
  buttonLabel?: string;
  /** Called with the progress from 0 to 1. */
  onValueChange?: (value: number) => void;
}

/**
 * How far the reader is through a page or a scrolling panel: a bar along the top or bottom, a ring, or a back-to-top
 * button whose ring fills as you read. By default it follows the scroll exactly and moves only transforms, so it
 * costs no layout. The bar and ring are hidden from screen readers; the button is a real, labelled button.
 */
export function ScrollProgress({ target, position = "fixed", variant = "bar", edge = "top", effect = "exact", thickness, buttonLabel = "Back to top", onValueChange, className, style, ...props }: ScrollProgressProps) {
  const [p, setP] = React.useState(0);
  const [moving, setMoving] = React.useState(false);
  const cb = React.useRef(onValueChange);
  cb.current = onValueChange;
  React.useEffect(() => {
    const el = target?.current ?? null;
    let raf = 0, idle = 0;
    const read = () => {
      raf = 0;
      const top = el ? el.scrollTop : window.scrollY;
      const max = el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      const v = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
      setP(v);
      cb.current?.(v);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
      setMoving(true);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => setMoving(false), 900);
    };
    read();
    const src: HTMLElement | Window = el ?? window;
    src.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { src.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); window.clearTimeout(idle); };
  }, [target]);

  const done = p > 0.995;
  const common = { "data-slot": "scroll-progress", "data-effect": effect, "data-moving": moving || undefined, "data-done": done || undefined } as const;
  const ring = (size: number, sw: number) => {
    const r = size / 2 - sw / 2;
    const c = 2 * Math.PI * r;
    return (
      <svg viewBox={`0 0 ${size} ${size}`} className="akts-sp-ring size-full -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--akts-hairline)" strokeWidth={sw} />
        <circle className="akts-sp-arc" cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} />
      </svg>
    );
  };

  if (variant === "button") {
    const toTop = () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      (target?.current ?? window).scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    };
    return (
      <div {...common} data-variant="button" data-show={p > 0.04 || undefined}
        className={cn("akts-sp-btnwrap", position === "fixed" ? "fixed bottom-5 right-5 z-50" : "absolute bottom-3 right-3", className)} style={style} {...props}>
        <button type="button" className="akts-sp-btn" aria-label={buttonLabel} onClick={toTop} tabIndex={p > 0.04 ? 0 : -1}>
          <span className="akts-sp-btnring">{ring(40, thickness ?? 2.5)}</span>
          <svg viewBox="0 0 24 24" className="akts-sp-arrow" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>
        </button>
      </div>
    );
  }
  if (variant === "ring") {
    return (
      <div aria-hidden {...common} data-variant="ring" className={cn("akts-sp size-6 text-[var(--akts-fg)]", className)} style={style} {...props}>
        {ring(20, thickness ?? 2.5)}
      </div>
    );
  }
  return (
    <div
      aria-hidden
      {...common}
      data-variant="bar"
      className={cn("akts-sp", position === "fixed" ? cn("fixed inset-x-0 z-50", edge === "bottom" ? "bottom-0" : "top-0") : "relative w-full", "pointer-events-none overflow-hidden", className)}
      style={{ height: thickness ?? 2, ...style }}
      {...props}
    >
      <div className="akts-sp-bar h-full w-full origin-left bg-[var(--akts-fg)]" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}
