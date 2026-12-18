import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { focusRing } from "@/registry/akts/lib/axes";

export const accordionVariants = ["lines", "separated", "boxed"] as const;
/** chevron turns over · arrow turns from right to down · circle: a chevron in a ring that fills · plus becomes a minus · none */
export const accordionIcons = ["chevron", "arrow", "circle", "plus", "none"] as const;
/**
 * The height always opens as one smooth downward slide, timed to how tall the content is.
 * smooth: only that, the content fading in with it · slide: the content also slides down into place ·
 * fade: the content sharpens in once the height is open · spring: the height overshoots a little and settles ·
 * stagger: each child of the content follows the one before · reveal: a soft edge sweeps down over the content ·
 * scale: the content grows in from the top · none: opens at once
 */
export const accordionMotions = ["smooth", "slide", "fade", "spring", "stagger", "reveal", "scale", "none"] as const;
type Variant = (typeof accordionVariants)[number];
type Shape = "square" | "rounded" | "pill";

const Ctx = React.createContext<{ open: string[]; toggle: (v: string) => void; variant: Variant; shape: Shape; icon: (typeof accordionIcons)[number]; motion: (typeof accordionMotions)[number] } | null>(null);
const ItemCtx = React.createContext<{ value: string; id: string } | null>(null);

const radius: Record<Shape, string> = { square: "rounded-[var(--akts-radius-square)]", rounded: "rounded-[calc(var(--akts-radius-rounded)*1.2)]", pill: "rounded-[22px]" };

export interface AccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** single: opening one closes the rest · multiple: any number open */
  type?: "single" | "multiple";
  defaultValue?: string[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  /** lines: hairlines between items · separated: each item its own surface · boxed: one surface around all */
  variant?: Variant;
  shape?: Shape;
  /** chevron turns, plus becomes a minus, none hides the icon */
  icon?: (typeof accordionIcons)[number];
  motion?: (typeof accordionMotions)[number];
}

/** Sections that open and close with a height animation. Arrow keys move between headers. */
export function Accordion({ type = "single", defaultValue = [], value, onValueChange, variant = "lines", shape = "rounded", icon = "chevron", motion = "smooth", className, children, ...props }: AccordionProps) {
  const [inner, setInner] = React.useState(defaultValue);
  const open = value ?? inner;
  const toggle = (v: string) => {
    const next = open.includes(v) ? open.filter((x) => x !== v) : type === "single" ? [v] : [...open, v];
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const heads = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-akts-acc-trigger]:not(:disabled)")];
    const i = heads.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const n = e.key === "Home" ? 0 : e.key === "End" ? heads.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + heads.length) % heads.length;
    heads[n]?.focus();
  };
  return (
    <Ctx.Provider value={{ open, toggle, variant, shape, icon, motion }}>
      <div
        data-variant={variant}
        onKeyDown={onKeyDown}
        className={cn(
          "flex w-full flex-col text-[var(--akts-fg)]",
          variant === "separated" && "gap-2",
          variant === "boxed" && cn("border border-[var(--akts-border)] bg-[var(--akts-card)] px-4", radius[shape]),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function AccordionItem({ value, className, ...props }: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  const ctx = React.useContext(Ctx)!;
  const id = React.useId();
  const on = ctx.open.includes(value);
  return (
    <ItemCtx.Provider value={{ value, id }}>
      <div
        data-state={on ? "open" : "closed"}
        className={cn(
          ctx.variant !== "separated" && "border-b border-[var(--akts-hairline)] last:border-b-0",
          ctx.variant === "separated" && cn("border border-[var(--akts-border)] bg-[var(--akts-card)] px-4 transition-[box-shadow] duration-[var(--akts-duration-base)] data-[state=open]:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.18)]", radius[ctx.shape]),
          className,
        )}
        {...props}
      />
    </ItemCtx.Provider>
  );
}

export function AccordionTrigger({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(Ctx)!;
  const item = React.useContext(ItemCtx)!;
  const on = ctx.open.includes(item.value);
  return (
    <h3 className="m-0 flex">
      <button
        type="button"
        data-akts-acc-trigger=""
        id={`${item.id}-t`}
        aria-expanded={on}
        aria-controls={`${item.id}-c`}
        data-state={on ? "open" : "closed"}
        onClick={() => ctx.toggle(item.value)}
        className={cn("group flex flex-1 items-center justify-between gap-4 py-4 text-left text-[15px] font-medium tracking-[-0.01em] transition-opacity hover:opacity-80 disabled:opacity-50", focusRing, "focus-visible:ring-offset-0 rounded-[6px]", className)}
        {...props}
      >
        <span className="min-w-0">{children}</span>
        {ctx.icon === "chevron" && (
          <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="akts-acc-icon size-4 shrink-0 text-[var(--akts-muted-fg)] group-data-[state=open]:rotate-180">
            <path d="m4 6 4 4 4-4" />
          </svg>
        )}
        {ctx.icon === "arrow" && (
          <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="akts-acc-icon size-4 shrink-0 text-[var(--akts-muted-fg)] group-data-[state=open]:rotate-90 group-data-[state=open]:text-[var(--akts-fg)]">
            <path d="m6 4 4 4-4 4" />
          </svg>
        )}
        {ctx.icon === "circle" && (
          <span aria-hidden className="akts-acc-ring grid size-7 shrink-0 place-items-center rounded-full border border-[var(--akts-hairline-hi)] text-[var(--akts-muted-fg)] group-data-[state=open]:border-[var(--akts-fg)] group-data-[state=open]:bg-[var(--akts-fg)] group-data-[state=open]:text-[var(--akts-bg)]">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="akts-acc-icon size-3.5 group-data-[state=open]:rotate-180">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </span>
        )}
        {ctx.icon === "plus" && (
          <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="akts-acc-icon size-4 shrink-0 text-[var(--akts-muted-fg)] group-data-[state=open]:rotate-180">
            <path d="M3 8h10" />
            <path d="M8 3v10" className="akts-acc-icon origin-center group-data-[state=open]:rotate-90 group-data-[state=open]:scale-y-0" />
          </svg>
        )}
      </button>
    </h3>
  );
}

/**
 * The body opens with grid rows, so the content is never clipped mid-way or measured to lay out.
 * Its height is read once per toggle only to pick the duration: tall content opens a little slower,
 * so every section moves down at about the same, even speed.
 */
export function AccordionContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(Ctx)!;
  const item = React.useContext(ItemCtx)!;
  const on = ctx.open.includes(item.value);
  const box = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const el = box.current;
    const h = (el?.firstElementChild as HTMLElement | null)?.scrollHeight ?? 0;
    if (!el || !h) return;
    const d = Math.round(Math.min(640, Math.max(320, 260 + h * 0.55)));
    el.style.setProperty("--akts-acc-d", `calc(${d}ms * var(--akts-motion, 1))`);
  }, [on]);
  return (
    <div
      ref={box}
      id={`${item.id}-c`}
      role="region"
      aria-labelledby={`${item.id}-t`}
      data-state={on ? "open" : "closed"}
      data-motion={ctx.motion}
      inert={!on}
      className="akts-acc grid"
    >
      <div className="min-h-0 overflow-hidden">
        <div className={cn("akts-acc-body pb-4 text-[14px] leading-relaxed text-[var(--akts-muted-fg)]", className)} {...props}>{children}</div>
      </div>
    </div>
  );
}
