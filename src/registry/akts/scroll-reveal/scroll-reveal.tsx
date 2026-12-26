"use client";

import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { motionScale } from "@/registry/akts/lib/motion";

export type ScrollRevealEffect = "fade" | "blur" | "highlight" | "rise" | "scale" | "wipe";

export interface ScrollRevealProps extends Omit<React.HTMLAttributes<HTMLParagraphElement>, "children"> {
  children: string;
  /**
   * fade: words go from faint to full · blur: they also come into focus · highlight: a marker sweeps over each word ·
   * rise: words rise into place · scale: words grow from slightly small · wipe: the ink fills across each word like a mask
   */
  effect?: ScrollRevealEffect;
  /**
   * scrub: the text fills in as you scroll and runs backward when you scroll back ·
   * once: when the paragraph comes into view the words play in one after another, a single time
   */
  mode?: "scrub" | "once";
  /** How far the text has to travel before it is complete (scrub), or how quickly the words follow each other (once). */
  pace?: "slow" | "normal" | "fast";
  /** The scrolling box, if the text is not on the page's own scroll. */
  root?: React.RefObject<HTMLElement | null>;
}

// Where the last word completes, as a share of the viewport height from its top (scrub).
const PACE = { slow: 0.3, normal: 0.5, fast: 0.66 };
// Gap between words in once mode, in milliseconds.
const STEP = { slow: 70, normal: 45, fast: 28 };

/**
 * A paragraph that fills in word by word as it comes through the screen: for a statement on a landing
 * page, a quote or a section intro you want read slowly. It listens to scrolling only while it is on
 * screen, writes a single CSS variable per frame and only when it changes, and animates opacity and
 * transform alone, so it stays smooth on long text. Under reduced motion the text is shown in full.
 */
export function ScrollReveal({ children, effect = "fade", mode = "scrub", pace = "normal", root, className, style, ...props }: ScrollRevealProps) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const words = React.useMemo(() => children.split(/\s+/).filter(Boolean), [children]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (motionScale(el) === 0 || typeof IntersectionObserver === "undefined") {
      el.style.setProperty("--p", "1");
      el.dataset.state = "done";
      return;
    }
    const scroller = root?.current ?? null;

    if (mode === "once") {
      el.dataset.state = "idle";
      let timer = 0;
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.state = "play";
        io.disconnect();
        // will-change stays on only while the words are moving
        const total = (words.length * STEP[pace] + 700) * (motionScale(el) || 1);
        timer = window.setTimeout(() => { el.dataset.state = "done"; }, total);
      }, { root: scroller, threshold: 0.25 });
      io.observe(el);
      return () => { io.disconnect(); window.clearTimeout(timer); };
    }

    let raf = 0, last = -1, listening = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const box = scroller?.getBoundingClientRect() ?? { top: 0, height: window.innerHeight };
      const startY = box.top + box.height * 0.9;
      const endY = box.top + box.height * PACE[pace];
      // 0 when the top line enters near the bottom, 1 when the last line reaches the end line
      const p = Math.max(0, Math.min(1, (startY - r.top) / Math.max(1, startY - endY + r.height)));
      const q = Math.round(p * 1000) / 1000;
      if (q === last) return;
      last = q;
      el.style.setProperty("--p", String(q));
      el.dataset.state = q <= 0 ? "idle" : q >= 1 ? "done" : "play";
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    const target: HTMLElement | Window = scroller ?? window;
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        target.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("resize", queue);
        queue();
      } else {
        target.removeEventListener("scroll", queue);
        window.removeEventListener("resize", queue);
      }
    };
    // Only follow the scroll while the paragraph is on screen (with a margin so both ends land exactly).
    const io = new IntersectionObserver(([e]) => {
      listen(e.isIntersecting);
      if (!e.isIntersecting) update();
    }, { root: scroller, rootMargin: "20% 0px 20% 0px" });
    io.observe(el);
    update();
    return () => {
      io.disconnect();
      listen(false);
      cancelAnimationFrame(raf);
    };
  }, [root, pace, mode, words.length]);

  return (
    <p
      ref={ref}
      className={cn("akts-sreveal m-0", className)}
      data-effect={effect}
      data-mode={mode}
      style={{ "--n": words.length, "--step": `calc(${STEP[pace]}ms * var(--akts-motion, 1))`, ...style } as React.CSSProperties}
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
