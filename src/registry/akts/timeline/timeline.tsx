"use client";

import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";

export type TimelineItem = {
  title: React.ReactNode;
  /** A date or time, shown small above the title. */
  time?: React.ReactNode;
  description?: React.ReactNode;
  /** Drawn inside the marker in place of the dot. */
  icon?: React.ReactNode;
  /** done: filled marker · current: filled with a soft pulse · upcoming: hollow and faded */
  status?: "done" | "current" | "upcoming";
};

/** line: markers on one vertical line · cards: each entry in a card · alternate: entries take turns left and right on wide screens */
export const timelineVariants = ["line", "cards", "alternate"] as const;
/**
 * draw: the line fills as you scroll · rise: entries rise in as they come into view ·
 * sequence: once in view, the line draws down and each entry appears as the line reaches it ·
 * slide: once in view, entries slide in from the side one after another · none
 */
export const timelineEffects = ["draw", "rise", "sequence", "slide", "none"] as const;

export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  items: TimelineItem[];
  variant?: (typeof timelineVariants)[number];
  effect?: (typeof timelineEffects)[number];
  shape?: "square" | "rounded" | "pill";
}

const cardRad = { square: "rounded-[var(--akts-radius-square)]", rounded: "rounded-[calc(var(--akts-radius-rounded)*1.2)]", pill: "rounded-[20px]" };

/** Events in order, such as a changelog, an order's progress or a project's history. */
export function Timeline({ items, variant = "line", effect = "draw", shape = "rounded", className, style, ...props }: TimelineProps) {
  const alt = variant === "alternate";
  const root = React.useRef<HTMLOListElement>(null);
  const [seen, setSeen] = React.useState(false);
  const timed = effect === "sequence" || effect === "slide";
  // The timed effects start once, the first time most of the list is on screen.
  React.useEffect(() => {
    const el = root.current;
    if (!timed || !el || seen) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [timed, seen]);
  return (
    <ol ref={root} data-effect={effect} data-variant={variant} data-in={seen || undefined} style={{ ["--n" as string]: items.length, ...style }} className={cn("akts-tl relative flex flex-col", variant === "cards" ? "gap-4" : "gap-8", className)} {...props}>
      <span aria-hidden className={cn("akts-tl-rail pointer-events-none absolute top-2 bottom-2 w-px bg-[var(--akts-hairline)]", alt ? "left-[11px] md:left-1/2 md:-translate-x-1/2" : "left-[11px]")}>
        <span className="akts-tl-fill absolute inset-0 origin-top bg-[var(--akts-fg)]" />
      </span>
      {items.map((it, i) => {
        const st = it.status ?? "done";
        const right = alt && i % 2 === 1;
        const body = (
          <div className={cn("flex min-w-0 flex-col gap-1", variant === "cards" && cn("border border-[var(--akts-hairline)] bg-[var(--akts-card)] p-4", cardRad[shape]), st === "upcoming" && "opacity-55", alt && !right && "md:items-end md:text-right")}>
            {it.time && <span className="text-[12.5px] tabular-nums text-[var(--akts-dim)]">{it.time}</span>}
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--akts-fg)]">{it.title}</span>
            {it.description && <span className="text-[14px] leading-[1.55] text-[var(--akts-muted-fg)]">{it.description}</span>}
          </div>
        );
        return (
          <li key={i} aria-current={st === "current" ? "step" : undefined} data-side={right ? "right" : undefined} style={{ ["--i" as string]: i }} className={cn("akts-tl-item relative grid gap-x-4", alt ? "grid-cols-[24px_1fr] md:grid-cols-[1fr_24px_1fr]" : "grid-cols-[24px_1fr]")}>
            {alt && <div className={cn("hidden md:block", right && "md:invisible")}>{!right && body}</div>}
            <span aria-hidden className={cn("akts-tl-dot relative z-[1] mt-0.5 grid size-6 place-items-center rounded-full [&_svg]:size-3.5", st === "upcoming" ? "border border-[var(--akts-border)] bg-[var(--akts-bg)] text-[var(--akts-muted-fg)]" : "bg-[var(--akts-fg)] text-[var(--akts-bg)]")} data-status={st}>
              {it.icon ?? <span className={cn("size-1.5 rounded-full", st === "upcoming" ? "bg-[var(--akts-muted-fg)]" : "bg-[var(--akts-bg)]")} />}
            </span>
            <div className={cn(alt && "md:hidden")}>{body}</div>
            {alt && <div className={cn("hidden md:block", !right && "md:invisible")}>{right && body}</div>}
          </li>
        );
      })}
    </ol>
  );
}
