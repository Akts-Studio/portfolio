"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { type Tempo } from "@/registry/akts/lib/motion";

export interface FocusGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pace of the spotlight moving between cells. */
  speed?: Tempo;
  /** Each child is one cell. Links and buttons inside a cell bring it into focus from the keyboard. */
  children?: React.ReactNode;
  /** What happens to the other cells: blur softly, dim, shrink back, or lose their colour. */
  effect?: "blur" | "dim" | "shrink" | "mono";
  /** How strong the effect is. */
  intensity?: "soft" | "strong";
  /** The focused cell lifts toward you. */
  lift?: boolean;
  /** Narrowest a column may get, in px. */
  minColumn?: number;
  /** Make every cell focusable on its own (for cells with no link or button inside). */
  focusable?: boolean;
}

/**
 * Card grid with a spotlight: the cell under the pointer (or with keyboard focus, or the last one
 * tapped) stays sharp while its siblings blur, dim, shrink back or fade to grey.
 */
export function FocusGrid({
  children,
  effect = "blur",
  intensity = "soft",
  lift = true,
  minColumn = 170,
  focusable = false,
  speed = "normal",
  className,
  style,
  ...rest
}: FocusGridProps) {
  const [active, setActive] = React.useState<number | null>(null);
  const kids = React.Children.toArray(children);

  return (
    <div
      data-slot="focus-grid"
      data-tempo={speed}
      data-effect={effect}
      data-intensity={intensity}
      data-lift={lift || undefined}
      data-engaged={active !== null || undefined}
      className={cn("akts-focgrid", className)}
      style={{ ["--focgrid-min" as string]: `${minColumn}px`, ...style } as React.CSSProperties}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setActive(null); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive(null); }}
      onKeyDown={(e) => { if (e.key === "Escape") setActive(null); }}
      {...rest}
    >
      {kids.map((child, i) => (
        <div
          key={(React.isValidElement(child) && child.key) || i}
          className="akts-focgrid-cell"
          data-active={active === i || undefined}
          tabIndex={focusable ? 0 : undefined}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
          onPointerDown={() => setActive(i)}
          onFocus={() => setActive(i)}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
