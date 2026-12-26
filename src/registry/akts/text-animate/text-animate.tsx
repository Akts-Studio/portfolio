import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { useMotionScale } from "@/registry/akts/lib/motion";

export const textEffects = ["blur", "rise", "fade", "type", "rotate"] as const;
export type TextEffect = (typeof textEffects)[number];

export interface TextAnimateProps extends React.HTMLAttributes<HTMLElement> {
  /** The text. With "rotate", pass several and they take turns. */
  text: string | string[];
  /** blur: words sharpen in · rise: words slide up · fade: words fade in · type: letters type out · rotate: phrases take turns */
  effect?: TextEffect;
  /** word or letter, for blur, rise and fade */
  by?: "word" | "letter";
  /** Milliseconds between pieces. */
  stagger?: number;
  /** Milliseconds each phrase stays, for rotate. */
  interval?: number;
  as?: "span" | "p" | "h1" | "h2" | "h3";
  /** Starts when it scrolls into view. */
  inView?: boolean;
  /** How rotate swaps words. slide: letters come up from below · flip: letters flip in 3D · blur: the word blurs out and the next sharpens · scale: letters grow in */
  rotate?: "slide" | "flip" | "blur" | "scale";
  /** How rotate marks the changing word. box: a main-color box behind the word · underline: a main-color line · none */
  highlight?: "none" | "box" | "underline";
  /** How much room the changing word takes, for rotate. fixed: the longest phrase's width, so the text around it never moves · follow: the room eases to each word's width */
  fit?: "fixed" | "follow";
}

/** The changing word of "rotate", letter by letter, in the style of React Bits' RotatingText. */
function Rotating({ list, n, by, stagger, mode, highlight, fit }: { list: string[]; n: number; by: "word" | "letter"; stagger: number; mode: string; highlight: string; fit: "fixed" | "follow" }) {
  const scale = useMotionScale();
  const sizers = React.useRef<(HTMLSpanElement | null)[]>([]);
  const [w, setW] = React.useState<number | undefined>(undefined);
  const [out, setOut] = React.useState<{ i: number; k: number } | null>(null);
  const prev = React.useRef(n);
  const key = React.useRef(0);
  React.useLayoutEffect(() => {
    const m = () => {
      const ws = fit === "fixed" ? sizers.current.map((el) => el?.getBoundingClientRect().width ?? 0) : [sizers.current[n]?.getBoundingClientRect().width ?? 0];
      const r = Math.max(0, ...ws);
      setW(r ? Math.ceil(r) : undefined);
    };
    m();
    const el = sizers.current[n]?.parentElement;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, [n, list, fit]);
  React.useEffect(() => {
    if (prev.current === n) return;
    const i = prev.current;
    prev.current = n;
    key.current += 1;
    setOut({ i, k: key.current });
    const len = by === "letter" ? list[i].length : list[i].split(/\s+/).length;
    const tm = setTimeout(() => setOut(null), (len * stagger + 700) * Math.max(scale, 0.01));
    return () => clearTimeout(tm);
  }, [n, by, stagger, list, scale]);
  const pieces = (s: string) => (mode === "blur" ? [s] : by === "letter" ? Array.from(s) : s.split(/(\s+)/).filter(Boolean));
  const word = (s: string, exit: boolean, k: string | number) => (
    <span key={k} data-out={exit || undefined} className="akts-rot-word col-start-1 row-start-1 inline-flex whitespace-pre">
      {pieces(s).map((p, j) => <span key={j} className="akts-rot-ch inline-block whitespace-pre" style={{ animationDelay: `calc(${j * stagger}ms * var(--akts-motion, 1))` }}>{p}</span>)}
    </span>
  );
  return (
    <span aria-hidden data-rot={mode} data-fit={fit} data-hl={highlight === "none" ? undefined : highlight} className="akts-rot relative inline-flex align-bottom">
      <span className="pointer-events-none absolute left-0 top-0 h-0 overflow-hidden whitespace-pre opacity-0">
        {list.map((s, i) => <span key={i} ref={(el) => { sizers.current[i] = el; }} className="absolute whitespace-pre">{s}</span>)}
      </span>
      <span className={cn("akts-rot-clip inline-grid", fit === "fixed" && highlight === "box" ? "justify-items-center" : "justify-items-start")} style={{ width: w }}>
        {out && out.i !== n && word(list[out.i], true, `o${out.k}`)}
        {word(list[n], false, `i${n}-${key.current}`)}
      </span>
    </span>
  );
}

/**
 * Text that comes in word by word or letter by letter, types out, or rotates through phrases.
 * The whole text is always in the page for screen readers; only the look is animated.
 */
export function TextAnimate({ text, effect = "blur", by = "word", stagger = 60, interval = 2400, as: Tag = "span", inView = true, rotate = "slide", highlight = "box", fit = "fixed", className, ...props }: TextAnimateProps) {
  const list = Array.isArray(text) ? text : [text];
  const ref = React.useRef<HTMLElement>(null);
  const [go, setGo] = React.useState(!inView);
  const [n, setN] = React.useState(0);
  const [typed, setTyped] = React.useState(0);
  React.useEffect(() => {
    if (!inView || !ref.current || typeof IntersectionObserver === "undefined") { setGo(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [inView]);
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  React.useEffect(() => {
    if (!go || effect !== "rotate" || list.length < 2 || reduce) return;
    const id = setInterval(() => setN((x) => (x + 1) % list.length), interval);
    return () => clearInterval(id);
  }, [go, effect, list.length, interval, reduce]);
  const full = list[0];
  React.useEffect(() => {
    if (!go || effect !== "type") return;
    if (reduce) { setTyped(full.length); return; }
    setTyped(0);
    const id = setInterval(() => setTyped((x) => { if (x >= full.length) { clearInterval(id); return x; } return x + 1; }), stagger);
    return () => clearInterval(id);
  }, [go, effect, full, stagger, reduce]);

  const label = effect === "rotate" ? list.join(", ") : full;
  let body: React.ReactNode;
  if (effect === "type") {
    body = <span aria-hidden className="relative">
      <span className="invisible">{full}</span>
      <span className="absolute inset-0">{full.slice(0, typed)}<span className="akts-caret ml-px inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-current" /></span>
    </span>;
  } else if (effect === "rotate") {
    body = <Rotating list={list} n={n} by={by} stagger={Math.min(stagger, 35)} mode={rotate} highlight={highlight} fit={fit} />;
  } else {
    const parts = by === "word" ? full.split(/(\s+)/) : Array.from(full);
    let k = 0;
    body = <span aria-hidden>{parts.map((p, i) => /^\s+$/.test(p) ? p : (
      <span key={i} data-go={go || undefined} className={cn("akts-text-piece inline-block whitespace-pre", `akts-text-${effect}`)} style={{ animationDelay: `calc(${(k++) * stagger}ms * var(--akts-motion, 1))` }}>{p}</span>
    ))}</span>;
  }
  return React.createElement(Tag, { ref, className: cn("akts-text", className), ...props }, <><span className="sr-only">{label}</span>{body}</>);
}
