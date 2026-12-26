"use client";
import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import type { Tempo } from "@/registry/akts/lib/motion";
import { useControllable } from "@/registry/akts/lib/controllable";

export type ThemeMode = "light" | "dark" | "system";

export interface ThemeToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  value?: ThemeMode;
  defaultValue?: ThemeMode;
  /** Apply the theme here (e.g. a class on <html>); the toggle only reports the choice. */
  onValueChange?: (mode: ThemeMode) => void;
  /** cycle: one icon button that steps through the modes · segmented: all modes side by side with a sliding marker */
  layout?: "cycle" | "segmented";
  /** Offer "system" (follow the device) besides light and dark. */
  system?: boolean;
  /** The sun's rays: lines or dots. */
  rays?: "lines" | "dots";
  variant?: "ghost" | "outline" | "liquid";
  labels?: { light?: string; dark?: string; system?: string; group?: string; toggle?: (next: string) => string };
  /** Pace of the sun-to-moon change. normal matches the other components. */
  speed?: Tempo;
}

/** The morphing glyph: the sun's rays fold away and a shadow slides over the disc to make the moon. */
function Glyph({ mode, rays }: { mode: ThemeMode; rays: "lines" | "dots" }) {
  const id = React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 24 24" className="akts-themetg-glyph" data-mode={mode} aria-hidden="true">
      <mask id={`m${id}`}>
        <rect x="-4" y="-4" width="32" height="32" fill="white" />
        <circle className="akts-themetg-shade" cx="18.5" cy="5.5" r="4.5" fill="black" />
      </mask>
      <g className="akts-themetg-rays">
        {Array.from({ length: 8 }, (_, i) =>
          rays === "dots" ? (
            <circle key={i} cx="12" cy="2.6" r="1.25" transform={`rotate(${i * 45} 12 12)`} />
          ) : (
            <line key={i} x1="12" y1="1.8" x2="12" y2="3.9" transform={`rotate(${i * 45} 12 12)`} />
          ),
        )}
      </g>
      <circle className="akts-themetg-core" cx="12" cy="12" r="5" mask={`url(#m${id})`} />
      <g className="akts-themetg-sys">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4a8 8 0 0 1 0 16z" />
      </g>
    </svg>
  );
}

/**
 * A light, dark and system theme switch with a sun that morphs into a moon. It only changes the icon;
 * apply the mode yourself in `onValueChange`.
 */
export function ThemeToggle({
  value,
  defaultValue = "light",
  onValueChange,
  layout = "cycle",
  system = true,
  rays = "lines",
  variant = "outline",
  labels,
  speed = "normal",
  className,
  ...rest
}: ThemeToggleProps) {
  const L = { light: "Light", dark: "Dark", system: "System", group: "Theme", toggle: (n: string) => `Switch to ${n} theme`, ...labels };
  const [mode, setMode] = useControllable<ThemeMode>(value, defaultValue, onValueChange);
  const modes: ThemeMode[] = system ? ["light", "dark", "system"] : ["light", "dark"];
  const at = Math.max(0, modes.indexOf(mode));
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  if (layout === "segmented") {
    return (
      <div
        role="radiogroup"
        aria-label={L.group}
        data-slot="theme-toggle"
        data-tempo={speed}
        data-layout="segmented"
        data-variant={variant}
        className={cn("akts-themetg", className)}
        style={{ ["--themetg-i" as string]: at, ["--themetg-n" as string]: modes.length } as React.CSSProperties}
        onKeyDown={(e) => {
          const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          const n = (at + d + modes.length) % modes.length;
          setMode(modes[n]);
          refs.current[n]?.focus();
        }}
        {...rest}
      >
        <span className="akts-themetg-thumb" aria-hidden="true" />
        {modes.map((m, i) => (
          <button
            key={m}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={m === mode}
            aria-label={L[m]}
            title={L[m]}
            tabIndex={m === mode ? 0 : -1}
            data-on={m === mode || undefined}
            className="akts-themetg-seg"
            onClick={() => setMode(m)}
          >
            <Glyph mode={m} rays={rays} />
          </button>
        ))}
      </div>
    );
  }

  const next = modes[(at + 1) % modes.length];
  return (
    <div data-slot="theme-toggle" data-tempo={speed} data-layout="cycle" data-variant={variant} className={cn("akts-themetg", className)} {...rest}>
      <button
        type="button"
        className="akts-themetg-btn"
        aria-label={L.toggle(L[next].toLowerCase())}
        title={L[mode]}
        onClick={() => setMode(next)}
      >
        <Glyph mode={mode} rays={rays} />
      </button>
    </div>
  );
}
