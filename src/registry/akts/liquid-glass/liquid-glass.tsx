"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { useMotionScale } from "@/registry/akts/lib/motion";

/**
 * Liquid Glass: a surface that bends what is behind it the way a thick, rounded slab of glass does.
 *
 * For every size the element takes, a displacement map is drawn pixel by pixel from the real
 * rounded shape. The rim is a convex squircle bevel; each pixel's offset comes from Snell's law
 * (index of refraction `ior`) on that bevel's slope, pointed along the inward normal, so corners
 * bend correctly instead of being stretched. Red, green and blue can bend by slightly different
 * amounts (`dispersion`) for the faint colour fringe real glass shows at its edge.
 *
 * Over that sits a baked specular rim lit from the top left, and a pointer highlight that runs
 * along the rim only. Pressing squeezes the slab a little.
 *
 * Refraction needs backdrop-filter with an SVG filter, which Chromium supports today. Safari and
 * Firefox get the same surface without the bend: frosted backdrop, rim light and pointer light.
 * prefers-reduced-transparency turns it into a solid card; prefers-reduced-motion stops the squeeze.
 */

export interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Width of the curved rim in px. The middle inside it stays flat and undistorted. */
  bezel?: number;
  /** Largest sideways shift of the backdrop at the rim, in px. */
  refraction?: number;
  /** Index of refraction. 1.5 is window glass; higher bends harder. */
  ior?: number;
  /** Colour fringe at the rim, 0 (none) to 1. */
  dispersion?: number;
  /** Blur of the backdrop in px, before it is bent. */
  frost?: number;
  /** Strength of the rim light, 0 to 1. */
  specular?: number;
  /** Pointer highlight and press squeeze. */
  interactive?: boolean;
}

type Size = { w: number; h: number; r: number };
type Maps = { map: string; scale: number; rim: string; light: string };

const MAX_PIXELS = 260_000;

/** Height of a convex squircle bevel at x (0 at the outer edge, 1 where the flat top begins). */
const bevel = (x: number) => Math.pow(1 - Math.pow(1 - x, 4), 0.25);

/** Sideways travel of a vertical ray through the bevel at x, normalised to the largest travel. */
function profile(ior: number, steps = 256) {
  const out = new Float32Array(steps + 1);
  let peak = 0;
  for (let i = 0; i <= steps; i++) {
    const x = Math.min(0.999, Math.max(0.001, i / steps));
    const e = 0.001;
    const slope = Math.min(40, (bevel(Math.min(1, x + e)) - bevel(Math.max(0, x - e))) / (2 * e));
    const a = Math.atan(slope); // angle of the surface normal from vertical
    const b = Math.asin(Math.sin(a) / ior); // refracted angle (Snell)
    const travel = Math.tan(a - b);
    out[i] = travel;
    peak = Math.max(peak, travel);
  }
  for (let i = 0; i <= steps; i++) out[i] /= peak || 1;
  return out;
}

/** Signed distance to a rounded rect centred at 0 (negative inside) and its outward normal. */
function rrect(px: number, py: number, hw: number, hh: number, r: number) {
  const qx = Math.abs(px) - (hw - r);
  const qy = Math.abs(py) - (hh - r);
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const len = Math.hypot(ox, oy);
  const d = len + Math.min(Math.max(qx, qy), 0) - r;
  let nx: number, ny: number;
  if (qx > 0 && qy > 0) {
    nx = ox / (len || 1);
    ny = oy / (len || 1);
  } else if (qx > qy) {
    nx = 1;
    ny = 0;
  } else {
    nx = 0;
    ny = 1;
  }
  return { d, nx: nx * Math.sign(px || 1), ny: ny * Math.sign(py || 1) };
}

function draw({ w, h, r }: Size, bezelPx: number, refraction: number, ior: number): Maps | null {
  if (typeof document === "undefined" || w < 2 || h < 2) return null;
  const k = Math.min(1, Math.sqrt(MAX_PIXELS / (w * h)));
  const cw = Math.max(2, Math.round(w * k));
  const ch = Math.max(2, Math.round(h * k));
  const make = () => {
    const c = document.createElement("canvas");
    c.width = cw;
    c.height = ch;
    return c;
  };
  const mapC = make(), rimC = make(), lightC = make();
  const mapX = mapC.getContext("2d"), rimX = rimC.getContext("2d"), lightX = lightC.getContext("2d");
  if (!mapX || !rimX || !lightX) return null;
  const map = mapX.createImageData(cw, ch);
  const rim = rimX.createImageData(cw, ch);
  const light = lightX.createImageData(cw, ch);
  const prof = profile(ior);
  const steps = prof.length - 1;
  const hw = w / 2, hh = h / 2;
  const rad = Math.min(r, hw, hh);
  const band = Math.max(1, Math.min(bezelPx, hw, hh));
  // Direction towards the light: top left.
  const lx = -0.6, ly = -0.8;
  for (let j = 0; j < ch; j++) {
    for (let i = 0; i < cw; i++) {
      const px = ((i + 0.5) / cw) * w - hw;
      const py = ((j + 0.5) / ch) * h - hh;
      const { d, nx, ny } = rrect(px, py, hw, hh, rad);
      const o = (j * cw + i) * 4;
      const inside = -d;
      let dx = 0, dy = 0, edge = 0, lit = 0;
      if (inside >= 0 && inside < band) {
        const x = inside / band; // 0 at the edge, 1 at the flat top
        const m = prof[Math.round(x * steps)];
        // Sample inward: the bevel tilts outward, so rays bend towards the middle.
        dx = -nx * m;
        dy = -ny * m;
        edge = Math.pow(1 - x, 2.2);
        // Rim facing the light glows; the opposite rim catches a weaker glint through the glass.
        const facing = Math.max(0, nx * lx + ny * ly) * 0.85 + Math.max(0, -(nx * lx + ny * ly)) * 0.35;
        lit = edge * facing;
      }
      map.data[o] = Math.round(128 + 127 * dx);
      map.data[o + 1] = Math.round(128 + 127 * dy);
      map.data[o + 2] = 128;
      map.data[o + 3] = 255;
      rim.data[o] = rim.data[o + 1] = rim.data[o + 2] = 255;
      rim.data[o + 3] = Math.round(255 * Math.min(1, edge * 1.4));
      light.data[o] = light.data[o + 1] = light.data[o + 2] = 255;
      light.data[o + 3] = Math.round(255 * Math.min(1, lit));
    }
  }
  mapX.putImageData(map, 0, 0);
  rimX.putImageData(rim, 0, 0);
  lightX.putImageData(light, 0, 0);
  return {
    map: mapC.toDataURL(),
    rim: rimC.toDataURL(),
    light: lightC.toDataURL(),
    // feDisplacementMap moves by scale * (channel - 0.5), so twice the travel we want.
    scale: refraction * 2,
  };
}

/** True where backdrop-filter accepts an SVG filter reference: Chromium today. */
function canRefract() {
  if (typeof window === "undefined" || typeof CSS === "undefined") return false;
  if (!CSS.supports("backdrop-filter", "url(#a)")) return false;
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands;
  return !!brands?.some((b) => /Chromium/i.test(b.brand));
}

function useQuiet() {
  const [quiet, setQuiet] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-transparency: reduce)");
    if (!mq) return;
    const read = () => setQuiet(mq.matches);
    read();
    mq.addEventListener?.("change", read);
    return () => mq.removeEventListener?.("change", read);
  }, []);
  return quiet;
}

export const LiquidGlass = React.forwardRef<HTMLDivElement, LiquidGlassProps>(function LiquidGlass(
  {
    bezel = 22,
    refraction = 26,
    ior = 1.5,
    dispersion = 0.3,
    frost = 1.5,
    specular = 0.7,
    interactive = true,
    className,
    style,
    children,
    onPointerMove,
    onPointerLeave,
    onPointerDown,
    ...rest
  },
  forwarded,
) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(forwarded, () => ref.current!);
  const id = "akts-lg-" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const quiet = useQuiet();
  const motion = useMotionScale();
  const [lens, setLens] = React.useState(false);
  const [size, setSize] = React.useState<Size | null>(null);
  const [pressed, setPressed] = React.useState(false);

  React.useEffect(() => setLens(canRefract()), []);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const w = el.offsetWidth, h = el.offsetHeight;
      const r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      setSize((s) => (s && s.w === w && s.h === h && s.r === r ? s : { w, h, r }));
    };
    read();
    const ro = new ResizeObserver(() => { if (!raf) raf = requestAnimationFrame(read); });
    ro.observe(el);
    return () => { ro.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const maps = React.useMemo(
    () => (size && !quiet ? draw(size, bezel, refraction, ior) : null),
    [size, quiet, bezel, refraction, ior],
  );

  const bend = lens && !quiet && !!maps;
  const spread = Math.max(0, Math.min(1, dispersion)) * 0.12;
  const sat = "1.7";

  React.useEffect(() => {
    if (!pressed) return;
    const up = () => setPressed(false);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => { window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, [pressed]);

  const squeeze = interactive && pressed && motion > 0;

  return (
    <div
      ref={ref}
      data-slot="liquid-glass"
      data-refract={bend ? "" : undefined}
      data-quiet={quiet ? "" : undefined}
      data-pressed={squeeze ? "" : undefined}
      className={cn(
        "group/lg relative isolate overflow-hidden rounded-[var(--akts-radius-rounded)] text-[var(--akts-fg)]",
        "bg-[var(--akts-liquid-fill)] [box-shadow:var(--akts-liquid-rim),var(--akts-liquid-drop)]",
        "[backdrop-filter:var(--akts-liquid-filter-surface)] [-webkit-backdrop-filter:var(--akts-liquid-filter-surface)]",
        "data-[quiet]:bg-[var(--akts-card)] data-[quiet]:[backdrop-filter:none] data-[quiet]:[-webkit-backdrop-filter:none] data-[quiet]:border data-[quiet]:border-[var(--akts-hairline)]",
        "[transition:scale_0.42s_cubic-bezier(0.34,1.32,0.44,1)] data-[pressed]:scale-[0.97]",
        className,
      )}
      style={{
        ...(bend ? { backdropFilter: `url(#${id})`, WebkitBackdropFilter: `url(#${id})` } : null),
        ...style,
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!interactive) return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--lg-x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--lg-y", `${e.clientY - r.top}px`);
        e.currentTarget.style.setProperty("--lg-on", "1");
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        e.currentTarget.style.setProperty("--lg-on", "0");
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (interactive) setPressed(true);
      }}
      {...rest}
    >
      {bend && maps && size && (
        <svg aria-hidden="true" focusable="false" width="0" height="0" className="pointer-events-none absolute size-0 overflow-hidden">
          <filter
            id={id}
            x="0"
            y="0"
            width={size.w}
            height={size.h}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation={frost} result="soft" />
            <feColorMatrix in="soft" type="saturate" values={sat} result="base" />
            <feImage href={maps.map} x="0" y="0" width={size.w} height={size.h} preserveAspectRatio="none" result="map" />
            {spread > 0 ? (
              <>
                <feDisplacementMap in="base" in2="map" scale={maps.scale * (1 - spread)} xChannelSelector="R" yChannelSelector="G" result="dr" />
                <feDisplacementMap in="base" in2="map" scale={maps.scale} xChannelSelector="R" yChannelSelector="G" result="dg" />
                <feDisplacementMap in="base" in2="map" scale={maps.scale * (1 + spread)} xChannelSelector="R" yChannelSelector="G" result="db" />
                <feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
                <feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
                <feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
                <feBlend in="r" in2="g" mode="screen" result="rg" />
                <feBlend in="rg" in2="b" mode="screen" />
              </>
            ) : (
              <feDisplacementMap in="base" in2="map" scale={maps.scale} xChannelSelector="R" yChannelSelector="G" />
            )}
          </filter>
        </svg>
      )}
      {!quiet && (
        <>
          <span aria-hidden className="pointer-events-none absolute inset-0 [background:var(--akts-liquid-sheen)] opacity-70" />
          {maps && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 mix-blend-screen"
              style={{ backgroundImage: `url(${maps.light})`, backgroundSize: "100% 100%", opacity: Math.max(0, Math.min(1, specular)) }}
            />
          )}
          {maps && interactive && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 mix-blend-screen [opacity:var(--lg-on,0)] [transition:opacity_0.3s_cubic-bezier(0.22,1,0.36,1)]"
              style={{
                background: "radial-gradient(circle 120px at var(--lg-x, 50%) var(--lg-y, 0%), color-mix(in oklab, white 95%, transparent), transparent 70%)",
                WebkitMaskImage: `url(${maps.rim})`,
                maskImage: `url(${maps.rim})`,
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
            />
          )}
        </>
      )}
      <div className="relative z-[1] h-full">{children}</div>
    </div>
  );
});
