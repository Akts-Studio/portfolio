"use client";

import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { motionScale } from "@/registry/akts/lib/motion";

export interface ScrollRevealProps extends Omit<React.HTMLAttributes<HTMLParagraphElement>, "children"> {
  children: string;
  /** fade: words go from faint to full · blur: they also come into focus · highlight: a marker sweeps over each word */
  effect?: "fade" | "blur" | "highlight";
  /** How fast the text fills in while you scroll. */
  pace?: "slow" | "normal" | "fast";
  /** The scrolling box, if the text is not on the page's own scroll. */
  root?: React.RefObject<HTMLElement | null>;
}

const PACE = { slow: 0.25, normal: 0.4, fast: 0.6 };

/**
 * A paragraph that fills in word by word as it scrolls through the screen.
 * Only one CSS variable changes while scrolling; under reduced motion the text is shown in full.
 */
export function ScrollReveal({ children, effect = "fade", pace = "normal", root, className, style, ...props }: ScrollRevealProps) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const words = React.useMemo(() => children.split(/\s+/).filter(Boolean), [children]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (motionScale(el) === 0) { el.style.setProperty("--p", "1"); return; }
      const r = el.getBoundingClientRect();
      const box = root?.current?.getBoundingClientRect() ?? { top: 0, height: window.innerHeight };
      const startY = box.top + box.height * 0.88;
      const endY = box.top + box.height * PACE[pace];
      // 0 when the top line enters near the bottom, 1 when the last line reaches the end line
      const p = (startY - r.top) / Math.max(1, startY - endY + r.height);
      el.style.setProperty("--p", String(Math.max(0, Math.min(1, p))));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { capture: true, passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue, { capture: true });
      window.removeEventListener("resize", queue);
    };
  }, [root, pace]);

  return (
    <p
      ref={ref}
      className={cn("akts-sreveal m-0", className)}
      data-effect={effect}
      style={{ "--n": words.length, ...style } as React.CSSProperties}
      {...props}
    >
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span className="akts-sreveal-w" style={{ "--i": i } as React.CSSProperties}>{w}</span>
          {i < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </p>
  );
}
