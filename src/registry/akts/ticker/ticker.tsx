import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { useMotionScale } from "@/registry/akts/lib/motion";

export interface TickerProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  /** Where the count starts the first time. */
  from?: number;
  /** Milliseconds for the change; the page's motion speed scales it. */
  duration?: number;
  /**
   * count: runs up to value · roll: vertical digit cylinder · pop: staggered blur + spring pop-in ·
   * slot: multi-spin jackpot reel · flip: 3D vertical split-flap · slide: directional slide + blur ·
   * scramble: digits flicker and settle · blur: sharpens out of a blur
   */
  effect?: "count" | "roll" | "pop" | "slot" | "flip" | "slide" | "scramble" | "blur";
  /** Turns the main color for a moment with an arrow when the value goes up or down. */
  flash?: boolean;
  /** Passed to Intl.NumberFormat, e.g. { style: "currency", currency: "TRY" }. */
  format?: Intl.NumberFormatOptions;
  locale?: string;
  /** Starts when it scrolls into view instead of at once. */
  inView?: boolean;
}

const ease = (t: number) => 1 - Math.pow(1 - t, 4);

/** Multi-spin jackpot reel digit (transitions.dev 26-spinning-counter). */
function SlotDigit({ d, delay, spin }: { d: number; delay: number; spin: number }) {
  const [pos, setPos] = React.useState(d);
  const [instant, setInstant] = React.useState(true);
  const strip = React.useMemo(() => Array.from({ length: 30 }, (_, i) => String(i % 10)), []);
  React.useEffect(() => {
    setInstant(true);
    setPos(0);
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        setInstant(false);
        setPos(20 + d);
      });
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [d, spin]);
  return (
    <span className="akts-roll relative inline-flex h-[1.15em] items-start overflow-hidden leading-[1.15em]">
      <span
        className="akts-slot-col flex h-max flex-col"
        style={{
          transform: `translateY(${(-pos * 100) / 30}%)`,
          transitionDuration: instant ? "0ms" : undefined,
          transitionDelay: instant ? "0ms" : `${delay}ms`,
        }}
      >
        {strip.map((n, i) => (
          <span key={i} className="block h-[1.15em] shrink-0 text-center leading-[1.15em]">
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

/** One rolling digit. It mounts at 0 and rolls to its digit, so a new digit rolls in too. */
function RollDigit({ d, delay }: { d: number; delay: number }) {
  const [y, setY] = React.useState(0);
  React.useEffect(() => {
    const r = requestAnimationFrame(() => setY(d));
    return () => cancelAnimationFrame(r);
  }, [d]);
  return (
    <span className="akts-roll relative inline-flex h-[1.15em] items-start overflow-hidden leading-[1.15em]">
      <span
        className="akts-roll-col flex h-max flex-col"
        style={{ transform: `translateY(${-y * 10}%)`, transitionDelay: `${delay}ms` }}
      >
        {"0123456789".split("").map((n) => (
          <span key={n} className="block h-[1.15em] shrink-0 text-center leading-[1.15em]">
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * A number that animates to its value, and again whenever the value changes.
 * The final number is in the page from the start, so screen readers and search see it.
 */
export function Ticker({ value, from = 0, duration = 1200, effect = "count", flash = false, format, locale = "tr-TR", inView = true, className, ...props }: TickerProps) {
  const fmt = React.useMemo(() => new Intl.NumberFormat(locale, format), [locale, format]);
  const scale = useMotionScale();
  const ref = React.useRef<HTMLSpanElement>(null);
  const [shown, setShown] = React.useState(from);
  const [go, setGo] = React.useState(!inView);
  const [noise, setNoise] = React.useState<string | null>(null);
  const [dir, setDir] = React.useState<0 | 1 | -1>(0);
  const last = React.useRef(from);
  const prev = React.useRef(value);
  React.useEffect(() => {
    if (!inView || !ref.current || typeof IntersectionObserver === "undefined") { setGo(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.05 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [inView]);
  // Flash: up or down for a moment after each change.
  React.useEffect(() => {
    if (value === prev.current) return;
    const d = value > prev.current ? 1 : -1;
    prev.current = value;
    if (!flash) return;
    setDir(d);
    const tm = setTimeout(() => setDir(0), Math.max(500, 900 * scale));
    return () => clearTimeout(tm);
  }, [value, flash, scale]);
  const d = duration * scale;
  // Count: run the number up.
  React.useEffect(() => {
    if (!go || effect !== "count") return;
    const a = last.current, start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = d ? Math.min(1, (now - start) / d) : 1;
      setShown(a + (value - a) * ease(t));
      if (t < 1) raf = requestAnimationFrame(tick); else last.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, value, d, effect]);
  // Scramble: random digits that settle from left to right.
  React.useEffect(() => {
    if (!go || effect !== "scramble") return;
    const target = fmt.format(value);
    if (!d) { setNoise(null); return; }
    const start = performance.now();
    let raf = 0, lastFrame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / d);
      if (now - lastFrame > 45) {
        lastFrame = now;
        const settled = Math.floor(ease(t) * target.length);
        setNoise(target.split("").map((ch, i) => (i < settled || !/\d/.test(ch) ? ch : String(Math.floor(Math.random() * 10)))).join(""));
      }
      if (t < 1) raf = requestAnimationFrame(tick); else setNoise(null);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, value, d, effect, fmt]);
  const decimals = format?.maximumFractionDigits ?? (Number.isInteger(value) ? 0 : 2);
  const finalText = fmt.format(value);
  let body: React.ReactNode;
  if (!go) body = fmt.format(from);
  else if (effect === "count") body = fmt.format(Number(shown.toFixed(decimals)));
  else if (effect === "scramble") body = noise ?? finalText;
  else if (effect === "blur") body = <span key={finalText} className="akts-tick-blur inline-block">{finalText}</span>;
  else if (effect === "pop" || effect === "flip" || effect === "slide") {
    const chars = finalText.split("");
    const cls = effect === "flip" ? "akts-tick-flip" : effect === "slide" ? (dir < 0 ? "akts-tick-slide-dn" : "akts-tick-slide-up") : "akts-tick-pop";
    body = (
      <span key={finalText} className="inline-flex items-baseline" style={effect === "flip" ? { perspective: "420px" } : undefined}>
        {chars.map((ch, i) => (
          <span
            key={i}
            className={`${cls} inline-block`}
            style={{ animationDelay: `calc(${Math.max(0, i - Math.max(0, chars.length - 4)) * 50}ms * var(--akts-motion, 1))` }}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    );
  } else if (effect === "slot") {
    const chars = finalText.split("");
    body = <span className="inline-flex h-[1.15em] items-start leading-[1.15em]">{chars.map((ch, i) => {
      const place = chars.length - i;
      return /\d/.test(ch) ? <SlotDigit key={`s${place}`} d={Number(ch)} spin={value} delay={i * 65 * scale} /> : <span key={`p${place}`} className="inline-block h-[1.15em] leading-[1.15em]">{ch === " " ? "\u00a0" : ch}</span>;
    })}</span>;
  } else {
    // Roll: key each character by its place from the right, so adding a digit or a separator
    // on the left does not shift every column and make them jump.
    const chars = finalText.split("");
    body = <span className="inline-flex h-[1.15em] items-start leading-[1.15em]">{chars.map((ch, i) => {
      const place = chars.length - i;
      return /\d/.test(ch) ? <RollDigit key={`d${place}`} d={Number(ch)} delay={i * 32 * scale} /> : <span key={`s${place}`} className="inline-block h-[1.15em] leading-[1.15em]">{ch === " " ? "\u00a0" : ch}</span>;
    })}</span>;
  }
  return (
    <span ref={ref} data-flash={dir === 1 ? "up" : dir === -1 ? "down" : undefined} className={cn("akts-ticker relative inline-flex items-baseline tabular-nums", className)} {...props}>
      <span className="sr-only">{finalText}</span>
      <span aria-hidden className="inline-flex">{body}</span>
      {flash && (
        <span aria-hidden className="akts-ticker-arrow ml-[0.15em] inline-block w-[0.6em] text-[0.55em]">{dir === -1 ? "▼" : "▲"}</span>
      )}
    </span>
  );
}
