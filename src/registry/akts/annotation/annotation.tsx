"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { useInView } from "@/registry/akts/lib/count";
import type { Tempo } from "@/registry/akts/lib/motion";

export interface AnnotationProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The handwritten note. */
  note?: React.ReactNode;
  /** The thing being pointed at. */
  children?: React.ReactNode;
  /** Where the note sits relative to the thing. */
  side?: "top" | "right" | "bottom" | "left";
  /** arc: one easy curve · loop: a curl on the way · squiggle: a wavy line */
  curve?: "arc" | "loop" | "squiggle";
  /** view: draws itself when scrolled into view · hover: draws on hover or focus · static: already drawn */
  draw?: "view" | "hover" | "static";
  variant?: "primary" | "muted" | "warning";
  /** Mirror the arrow so it bends the other way. */
  flip?: boolean;
  /** Pace of the drawing: normal matches the other components, fast and slow sit either side. */
  speed?: Tempo;
}

// Each arrow is drawn in a 64×64 box from the note (top) to the target (bottom); `end` and `dir` place the head.
const PATHS: Record<NonNullable<AnnotationProps["curve"]>, { d: string; end: [number, number]; dir: [number, number] }> = {
  arc: { d: "M18 5C6 22 14 44 36 56", end: [36, 56], dir: [22, 12] },
  loop: { d: "M14 4C34 2 46 20 34 28C24 35 18 24 28 22C40 20 42 42 40 58", end: [40, 58], dir: [-2, 16] },
  squiggle: { d: "M22 4C32 10 12 16 24 22C36 28 14 34 26 40C34 45 30 52 34 58", end: [34, 58], dir: [4, 6] },
};

const ROT = { top: 0, bottom: 180, left: -90, right: 90 } as const;

/**
 * A hand-drawn arrow and note that points at whatever it wraps, for onboarding, landing pages and
 * screenshots. The arrow draws itself in when it comes into view (or on hover).
 */
export function Annotation({
  note = "Start here!",
  children,
  side = "top",
  curve = "arc",
  draw = "view",
  variant = "primary",
  flip = false,
  speed = "normal",
  className,
  ...rest
}: AnnotationProps) {
  const root = React.useRef<HTMLSpanElement>(null);
  const seen = useInView(root, draw === "view", 0.4);
  const p = PATHS[curve];
  const len = Math.hypot(p.dir[0], p.dir[1]) || 1;
  const ux = p.dir[0] / len, uy = p.dir[1] / len;
  const head = (a: number) => {
    const c = Math.cos(a), s = Math.sin(a);
    const bx = -(ux * c - uy * s) * 9, by = -(ux * s + uy * c) * 9;
    return `${(p.end[0] + bx).toFixed(1)} ${(p.end[1] + by).toFixed(1)}`;
  };
  const headD = `M${head(0.5)} L${p.end[0]} ${p.end[1]} L${head(-0.5)}`;
  const drawn = draw === "static" || (draw === "view" && seen);

  return (
    <span
      ref={root}
      data-slot="annotation"
      data-side={side}
      data-draw={draw}
      data-drawn={drawn || undefined}
      data-variant={variant}
      data-tempo={speed}
      className={cn("akts-annot", className)}
      {...rest}
    >
      <span className="akts-annot-target">{children}</span>
      <span className="akts-annot-arrow" aria-hidden="true">
        <svg viewBox="0 0 64 64" style={{ transform: `rotate(${ROT[side]}deg)${flip ? " scaleX(-1)" : ""}` }}>
          <path className="akts-annot-line" d={p.d} pathLength={1} />
          <path className="akts-annot-head" d={headD} pathLength={1} />
        </svg>
      </span>
      <span className="akts-annot-note">{note}</span>
    </span>
  );
}
