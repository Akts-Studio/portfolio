import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";
import { useMotionScale } from "@/registry/akts/lib/motion";

const SPEED = { slow: 50, normal: 30, fast: 14 } as const;

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** left, right, up or down */
  direction?: "left" | "right" | "up" | "down";
  /** slow, normal or fast. A number in duration wins over this. */
  speed?: keyof typeof SPEED;
  /** Seconds for one full loop. */
  duration?: number;
  /**
   * hover: eases to a stop under the pointer (or while focus is inside) and eases back up when it leaves ·
   * slow: eases down to a quarter speed · none: never stops
   */
  pause?: "hover" | "slow" | "none";
  /** @deprecated use pause */
  pauseOnHover?: boolean;
  /** Fades both ends into the background. */
  fade?: boolean;
  /** row: one line · rows: two lines running opposite ways · tilt: one line set at a slant */
  layout?: "row" | "rows" | "tilt";
  gap?: string;
  /** How many copies of the content run in the loop; raise it when the content is short. */
  repeat?: number;
  /** grayscale: black and white, the item under the pointer turns color · reveal: the whole strip turns color on hover · dim: the others fade · lift: the item rises · none */
  effect?: MarqueeEffect;
  /** Default look of the MarqueeItem children: pill, card, plain, logo or image. */
  item?: MarqueeItemLook;
}

export const marqueeEffects = ["none", "grayscale", "reveal", "dim", "lift"] as const;
export type MarqueeEffect = (typeof marqueeEffects)[number];
export const marqueeItems = ["pill", "card", "plain", "logo", "image"] as const;
export type MarqueeItemLook = (typeof marqueeItems)[number];

const ItemCtx = React.createContext<MarqueeItemLook>("pill");

export interface MarqueeItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** An icon or logo, for example <BrandIcon brand="github" />. */
  icon?: React.ReactNode;
  /** A picture; with look="image" it fills the tile. */
  image?: string;
  imageAlt?: string;
  label?: React.ReactNode;
  /** A second line, shown in the card and image looks. */
  description?: React.ReactNode;
  /** Makes the item a link. */
  href?: string;
  look?: MarqueeItemLook;
}

const LOOK: Record<MarqueeItemLook, string> = {
  pill: "inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--akts-hairline)] bg-[var(--akts-card)] px-4 py-2 text-[13.5px] font-medium [&_svg]:size-[18px]",
  card: "flex w-60 items-center gap-3 rounded-[var(--akts-radius-rounded)] border border-[var(--akts-hairline)] bg-[var(--akts-card)] p-3.5 text-left",
  plain: "inline-flex items-center gap-2 whitespace-nowrap text-[15px] font-medium text-[var(--akts-dim)] [&_svg]:size-4",
  logo: "inline-flex items-center gap-2.5 whitespace-nowrap px-2 text-[19px] font-semibold tracking-[-0.02em] [&_svg]:size-7",
  image: "flex w-48 flex-col gap-2 text-left",
};

/** One entry of a marquee: a mark, a picture, a name and an optional line under it. */
export function MarqueeItem({ icon, image, imageAlt = "", label, description, href, look, className, ...props }: MarqueeItemProps) {
  const ctx = React.useContext(ItemCtx);
  const l = look ?? ctx;
  const Tag = (href ? "a" : "div") as React.ElementType;
  const body =
    l === "image" ? (
      <>
        {image && <img src={image} alt={imageAlt} loading="lazy" draggable={false} className="aspect-[4/3] w-full rounded-[var(--akts-radius-rounded)] border border-[var(--akts-hairline)] object-cover" />}
        {(label || description) && (
          <span className="flex flex-col px-0.5">
            {label && <span className="flex items-center gap-1.5 text-[13.5px] font-medium [&_svg]:size-4">{icon}{label}</span>}
            {description && <span className="text-[12.5px] text-[var(--akts-dim)]">{description}</span>}
          </span>
        )}
      </>
    ) : l === "card" ? (
      <>
        <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-[var(--akts-radius-rounded)] bg-[var(--akts-muted)] [&_svg]:size-5">
          {image ? <img src={image} alt={imageAlt} loading="lazy" draggable={false} className="size-full object-cover" /> : icon}
        </span>
        <span className="flex min-w-0 flex-col">
          {label && <span className="truncate text-[14px] font-medium">{label}</span>}
          {description && <span className="truncate text-[12.5px] text-[var(--akts-dim)]">{description}</span>}
        </span>
      </>
    ) : (
      <>
        {image ? <img src={image} alt={imageAlt} loading="lazy" draggable={false} className="size-5 shrink-0 rounded-full object-cover" /> : icon}
        {label}
      </>
    );
  return (
    <Tag href={href} className={cn("akts-mq-item shrink-0", LOOK[l], href && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--akts-ring)]", className)} {...props}>
      {body}
    </Tag>
  );
}

function Track({ vertical, reverse, dur, gap, repeat, pause, fade, effect, children, className, style, ...props }: {
  vertical: boolean; reverse: boolean; dur: number; gap: string; repeat: number; pause: "hover" | "slow" | "none"; fade: boolean; effect: MarqueeEffect;
} & React.HTMLAttributes<HTMLDivElement>) {
  const ref = React.useRef<HTMLDivElement>(null);
  // Hover and focus ease the loop's speed down and back up instead of stopping it dead: the play rate
  // of the track animations glides to its target over about half a second. Under reduced motion the
  // tracks have no animation, so there is nothing to change.
  const speed = React.useRef(1);
  const raf = React.useRef(0);
  const glide = React.useCallback((to: number) => {
    const el = ref.current;
    if (!el?.getAnimations) return;
    cancelAnimationFrame(raf.current);
    const anims = el.getAnimations({ subtree: true }).filter((a) => /akts-marquee/.test((a as CSSAnimation).animationName ?? ""));
    if (!anims.length) return;
    const from = speed.current, start = performance.now();
    const ms = (to < from ? 560 : 680) * (Number.parseFloat(getComputedStyle(el).getPropertyValue("--akts-motion")) || 1);
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / Math.max(1, ms));
      // ease out: quick at first, settling gently on the target speed
      const r = from + (to - from) * (1 - Math.pow(1 - t, 3));
      speed.current = r;
      anims.forEach((a) => { a.playbackRate = r; });
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const target = pause === "hover" ? 0 : pause === "slow" ? 0.25 : 1;
  const hold = target === 1 ? undefined : () => glide(target);
  // Speed back up only when neither the pointer nor the focus is still inside.
  const leave = target === 1 ? undefined : () => { if (!ref.current?.contains(document.activeElement)) glide(1); };
  const blur = target === 1 ? undefined : (e: React.FocusEvent) => {
    const el = ref.current;
    if (el && !el.contains(e.relatedTarget as Node | null) && !el.matches(":hover")) glide(1);
  };
  const mask = vertical ? "linear-gradient(180deg,transparent,#000 12%,#000 88%,transparent)" : "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)";
  return (
    <div
      ref={ref}
      data-vertical={vertical || undefined}
      data-reverse={reverse || undefined}
      data-still={dur === 0 || undefined}
      data-fx={effect === "none" ? undefined : effect}
      onPointerEnter={hold}
      onPointerLeave={leave}
      onFocus={hold}
      onBlur={blur}
      className={cn("akts-marquee group flex overflow-hidden", vertical ? "flex-col" : "flex-row", className)}
      style={{ "--gap": gap, "--dur": `${Math.max(dur, 0.001)}s`, gap, ...(fade ? { maskImage: mask, WebkitMaskImage: mask } : {}), ...style } as React.CSSProperties}
      {...props}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div key={i} aria-hidden={i > 0 || undefined} className={cn("akts-marquee-track flex shrink-0 justify-around", vertical ? "flex-col" : "flex-row")} style={{ gap }}>
          {children}
        </div>
      ))}
    </div>
  );
}

/**
 * Content that scrolls in an endless loop: logos, testimonials, tags.
 * Follows the page's motion speed, and stops under reduced motion, where the content wraps instead.
 */
export function Marquee({ direction = "left", speed = "normal", duration, pause, pauseOnHover, fade = true, layout = "row", gap = "1rem", repeat = 2, effect = "none", item = "pill", className, children, ...props }: MarqueeProps) {
  const scale = useMotionScale();
  const vertical = direction === "up" || direction === "down";
  const reverse = direction === "right" || direction === "down";
  const p = pause ?? (pauseOnHover === false ? "none" : "hover");
  const dur = (duration ?? SPEED[speed]) * scale;
  const common = { vertical, gap, repeat, pause: p, fade, dur, effect };
  return <ItemCtx.Provider value={item}>{render()}</ItemCtx.Provider>;
  function render() {
  if (layout === "rows" && !vertical) {
    return (
      <div className={cn("flex flex-col", className)} style={{ gap }} {...props}>
        <Track {...common} reverse={reverse}>{children}</Track>
        <Track {...common} reverse={!reverse} dur={dur * 1.15}>{children}</Track>
      </div>
    );
  }
  if (layout === "tilt" && !vertical) {
    return (
      <div className={cn("akts-marquee-tilt overflow-hidden py-6", className)} {...props}>
        <Track {...common} reverse={reverse} className="-mx-[4%] w-[108%] -rotate-[4deg]">{children}</Track>
      </div>
    );
  }
  return <Track {...common} reverse={reverse} className={className} {...props}>{children}</Track>;
  }
}
