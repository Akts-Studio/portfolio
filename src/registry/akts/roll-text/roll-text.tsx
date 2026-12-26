"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { tempoScale, type Tempo } from "@/registry/akts/lib/motion";

export interface RollTextProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text?: string;
  /** Renders a link when given; otherwise a plain span (put it inside your own button or card). */
  href?: string;
  /** up: letters roll upward · down: they roll downward · alternate: neighbours roll in opposite directions */
  direction?: "up" | "down" | "alternate";
  /** Which letters move first. start: left to right · center: from the middle out · random: scattered */
  order?: "start" | "center" | "random";
  /** The letters that roll in take the info colour. */
  accent?: boolean;
  /** Pace of the roll; normal matches the other components. */
  speed?: Tempo;
  /** Roll from outside, e.g. while a parent card is hovered. Leave undefined to roll on hover and focus. */
  active?: boolean;
}

// A fixed scatter so the server and the browser agree on the order.
const scatter = (i: number) => ((i * 7919) % 13) / 13;

/**
 * A word whose letters roll over to a fresh copy on hover or focus, one after another: a lively
 * nav link or button label. A tap rolls it once on touch screens. Screen readers hear the word once.
 */
export function RollText({
  text = "Get started",
  href,
  direction = "up",
  order = "start",
  accent = false,
  active,
  speed = "normal",
  className,
  onPointerDown,
  ...rest
}: RollTextProps) {
  const [tap, setTap] = React.useState(false);
  React.useEffect(() => {
    if (!tap) return;
    const id = window.setTimeout(() => setTap(false), 1200 * tempoScale(speed));
    return () => clearTimeout(id);
  }, [tap, speed]);

  const tokens = text.split(/(\s+)/);
  const total = Array.from(text.replace(/\s+/g, "")).length;
  let k = 0;
  const body = tokens.map((tok, t) => {
    if (!tok) return null;
    if (/^\s+$/.test(tok)) return <span key={t}> </span>;
    return (
      <span key={t} className="akts-rolt-word">
        {Array.from(tok).map((ch, j) => {
          const i = k++;
          const d =
            order === "center" ? Math.abs(i - (total - 1) / 2) : order === "random" ? scatter(i) * total : i;
          const down = direction === "down" || (direction === "alternate" && i % 2 === 1);
          return (
            <span key={j} className="akts-rolt-cell" data-down={down || undefined} style={{ ["--d" as string]: d.toFixed(2) }}>
              <span className="akts-rolt-col">
                <span>{ch}</span>
                <span className="akts-rolt-copy">{ch}</span>
              </span>
            </span>
          );
        })}
      </span>
    );
  });

  const props = {
    "data-slot": "roll-text",
    "data-accent": accent || undefined,
    "data-tempo": speed,
    "data-active": active ?? (tap || undefined),
    "data-ctl": active !== undefined || undefined,
    className: cn("akts-rolt", className),
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") setTap(true);
      onPointerDown?.(e);
    },
    ...rest,
  };
  const inner = (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="akts-rolt-vis">{body}</span>
    </>
  );
  return href ? <a href={href} {...props}>{inner}</a> : <span {...props}>{inner}</span>;
}
