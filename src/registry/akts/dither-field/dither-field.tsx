"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { tempoScale, type Tempo } from "@/registry/akts/lib/motion";

type RGB = [number, number, number];
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a <= 0 ? 0 : a >= 1 ? 1 : a.toFixed(3)})`;

interface Scene {
  size(w: number, h: number): void;
  /** Advance by dt seconds, already slowed or sped up by the motion knob and the component's tempo. */
  tick(dt: number): void;
  draw(ctx: CanvasRenderingContext2D, w: number, h: number): void;
  /** Read colours: a custom property such as "--fx-ink", or any CSS colour. */
  theme(col: (v: string) => RGB): void;
  pointer?(x: number, y: number, kind: "move" | "down" | "leave"): void;
  /** Seconds simulated after sizing, so a still (reduced-motion) frame is not empty. */
  warm?: number;
}

/**
 * Runs a canvas scene sized to its box at device-pixel ratio. It pauses off screen, follows the
 * page's motion knob and the component's tempo, re-reads theme colours when they change, and draws
 * one still frame when motion is off. Changing the tempo keeps the scene running, it only changes pace.
 */
function useFxCanvas(
  root: React.RefObject<HTMLDivElement | null>,
  canvas: React.RefObject<HTMLCanvasElement | null>,
  make: () => Scene,
  deps: React.DependencyList,
  tempo: Tempo = "normal",
) {
  const pace = React.useRef(tempo);
  pace.current = tempo;
  React.useEffect(() => {
    const el = root.current, cv = canvas.current, ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    const scene = make();
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const col = (v: string): RGB => {
      const cs = getComputedStyle(el);
      const css = v.startsWith("--") ? cs.getPropertyValue(v).trim() : v;
      if (!probe) return [128, 128, 128];
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = cs.color;
      if (css) probe.fillStyle = css;
      probe.fillRect(0, 0, 1, 1);
      const d = probe.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2]];
    };
    const sig = () => {
      const cs = getComputedStyle(el);
      return cs.getPropertyValue("--fx-ink") + cs.getPropertyValue("--fx-accent") + cs.getPropertyValue("--fx-bg") + cs.color;
    };
    let raf = 0, seen = true, last = 0, m = 1, w = 1, h = 1, n = 0, look = sig(), tp = pace.current;
    const render = () => scene.draw(ctx, w, h);
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.max(1, el.clientWidth);
      h = Math.max(1, el.clientHeight);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.size(w, h);
      for (let s = scene.warm ?? 0; s > 0; s -= 1 / 30) scene.tick(1 / 30);
      render();
    };
    const retheme = () => {
      look = sig();
      scene.theme(col);
      kick();
    };
    const frame = (now: number) => {
      raf = 0;
      if (++n % 45 === 0 || tp !== pace.current) {
        tp = pace.current;
        m = tempoScale(tp, el);
        if (sig() !== look) retheme();
      }
      if (m <= 0) return render();
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      scene.tick(dt / m);
      render();
      if (seen) raf = requestAnimationFrame(frame);
    };
    function kick() {
      tp = pace.current;
      m = tempoScale(tp, el);
      if (m > 0 && seen) {
        if (!raf) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
        render();
      }
    }
    const at = (e: PointerEvent, kind: "move" | "down") => {
      const r = el!.getBoundingClientRect();
      const sx = r.width ? w / r.width : 1, sy = r.height ? h / r.height : 1;
      scene.pointer?.((e.clientX - r.left) * sx, (e.clientY - r.top) * sy, kind);
    };
    const onMove = (e: PointerEvent) => at(e, "move");
    const onDown = (e: PointerEvent) => at(e, "down");
    const onLeave = () => scene.pointer?.(0, 0, "leave");
    if (scene.pointer) {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointerleave", onLeave);
    }
    scene.theme(col);
    resize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(el);
    const io = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); })
      : null;
    io?.observe(el);
    const mo = new MutationObserver(retheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    mq?.addEventListener?.("change", kick);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      mo.disconnect();
      mq?.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerleave", onLeave);
    };
    // The scene is rebuilt whenever one of the listed props changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export interface DitherFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** waves: crossing swells · spiral: three arms turning round a drifting centre · noise: slow, cloudy shapes. */
  pattern?: "waves" | "spiral" | "noise";
  /** Size of one dither pixel: fine 3px, chunky 6px. */
  pixel?: "fine" | "chunky";
  /** mono: one ink · duo: the theme accent for the brightest tones. */
  levels?: "mono" | "duo";
  /** Fade the pattern out toward the top so a heading stays clear. */
  fade?: boolean;
  surface?: "plain" | "inverse";
  /** Pace of the pattern; normal matches the other background components. */
  speed?: Tempo;
  /** Custom colours (CSS colours): [ink, highlight]. */
  colors?: string[];
  children?: React.ReactNode;
}

// 8x8 ordered-dither (Bayer) thresholds, built from the 2x2 seed.
const BAYER = (() => {
  let m = [[0, 2], [3, 1]];
  while (m.length < 8) {
    const n = m.length, out: number[][] = Array.from({ length: n * 2 }, () => []);
    for (let y = 0; y < n * 2; y++)
      for (let x = 0; x < n * 2; x++) {
        const q = [0, 2, 3, 1][(y >= n ? 2 : 0) + (x >= n ? 1 : 0)];
        out[y][x] = 4 * m[y % n][x % n] + q;
      }
    m = out;
  }
  return Float32Array.from(m.flat(), (v) => (v + 0.5) / 64);
})();

function hash(i: number, j: number, k: number) {
  let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(k, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function noise(x: number, y: number, z: number) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  const fx = x - i, fy = y - j, fz = z - k;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), s = fz * fz * (3 - 2 * fz);
  const l = (a: number, b: number, q: number) => a + (b - a) * q;
  return l(
    l(l(hash(i, j, k), hash(i + 1, j, k), u), l(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v),
    l(l(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), l(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v),
    s,
  );
}

/** A 1-bit, ordered-dither gradient that moves like an old Mac screensaver; crisp pixels, theme colours. */
export function DitherField({
  pattern = "waves",
  pixel = "fine",
  levels = "mono",
  fade = true,
  surface = "plain",
  speed = "normal",
  colors,
  children,
  className,
  ...rest
}: DitherFieldProps) {
  const root = React.useRef<HTMLDivElement>(null);
  const cv = React.useRef<HTMLCanvasElement>(null);
  const key = colors?.join("|") ?? "";

  useFxCanvas(root, cv, () => {
    let gw = 1, gh = 1, px = 3, t = 0, ink: RGB = [0, 0, 0], hi: RGB = [0, 0, 0];
    let img: ImageData | null = null, off: HTMLCanvasElement | null = null, octx: CanvasRenderingContext2D | null = null;
    const value = (x: number, y: number) => {
      const nx = x / gw, ny = y / gh;
      if (pattern === "spiral") {
        // The arms turn steadily; nothing expands or contracts.
        const cx = 0.5 + Math.sin(t * 0.31) * 0.2, cy = 0.55 + Math.cos(t * 0.23) * 0.15;
        const dx = (nx - cx) * (gw / gh), dy = ny - cy, d = Math.hypot(dx, dy);
        return 0.5 + 0.5 * Math.sin(Math.atan2(dy, dx) * 3 + d * 9 - t * 0.9) * Math.exp(-d * 1.1);
      }
      if (pattern === "noise") return noise(nx * 4, ny * 4 * (gh / gw) * 2, t * 0.25) * 1.15 - 0.05;
      return 0.5 + 0.28 * Math.sin(nx * 7 + t * 0.9 + Math.sin(ny * 4 + t * 0.4) * 1.5) + 0.22 * Math.sin(ny * 9 - t * 0.7);
    };
    return {
      warm: 0,
      size(w, h) {
        px = pixel === "chunky" ? 6 : 3;
        while ((w / px) * (h / px) > 40000) px++;
        gw = Math.ceil(w / px);
        gh = Math.ceil(h / px);
        off = document.createElement("canvas");
        off.width = gw;
        off.height = gh;
        octx = off.getContext("2d");
        img = octx?.createImageData(gw, gh) ?? null;
      },
      theme(col) {
        ink = colors?.[0] ? col(colors[0]) : col("--fx-ink");
        hi = colors?.[1] ? col(colors[1]) : col("--fx-accent");
      },
      tick(dt) {
        t += dt;
      },
      draw(ctx, w, h) {
        ctx.clearRect(0, 0, w, h);
        if (!img || !off || !octx) return;
        const d = img.data;
        for (let y = 0; y < gh; y++) {
          const shade = fade ? Math.min(1, (y / gh) * 1.6) : 1;
          for (let x = 0; x < gw; x++) {
            const v = value(x, y) * shade, th = BAYER[(y & 7) * 8 + (x & 7)], p = (y * gw + x) * 4;
            const on = v > th;
            const c = levels === "duo" && v > 0.5 + th * 0.5 ? hi : ink;
            d[p] = c[0];
            d[p + 1] = c[1];
            d[p + 2] = c[2];
            d[p + 3] = on ? (c === hi ? 235 : 150) : 0;
          }
        }
        octx.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(off, 0, 0, gw * px, gh * px);
      },
    };
  }, [pattern, pixel, levels, fade, key, surface], speed);

  return (
    <div
      ref={root}
      data-slot="dither-field"
      data-surface={surface}
      data-tempo={speed}
      className={cn("akts-dith", className)}
      {...rest}
    >
      <canvas ref={cv} className="akts-dith-cv" aria-hidden="true" />
      <div className="akts-dith-body">{children}</div>
    </div>
  );
}
