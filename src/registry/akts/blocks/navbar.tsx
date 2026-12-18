import * as React from "react";
import { cn } from "@/registry/akts/lib/cn";

type NavLink = { label: string; href: string; active?: boolean };

/** simple: name left, links next to it, actions right · centered: links in the middle · floating: a pill that floats off the top and tightens on scroll · split: name, links, then a search field and actions */
export const navbarLayouts = ["simple", "centered", "floating", "split"] as const;
export type NavbarLayout = (typeof navbarLayouts)[number];
/** glide: a soft pill slides under the pointer from link to link · underline: a line grows under the link · fade: the text darkens, nothing moves */
export const navbarEffects = ["glide", "underline", "fade"] as const;
export type NavbarEffect = (typeof navbarEffects)[number];

export interface NavbarBlockProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  brand: string;
  /** Mark shown before the name. */
  logo?: React.ReactNode;
  links?: NavLink[];
  /** Buttons on the right, such as sign in and a main action. They move into the menu on small screens. */
  actions?: React.ReactNode;
  /** A search field that opens your command palette. Shown in the split layout and in the mobile menu. */
  search?: { placeholder: string; shortcut?: string; onOpen: () => void };
  layout?: NavbarLayout;
  effect?: NavbarEffect;
  /** Stays at the top while the page scrolls. On by default. */
  sticky?: boolean;
  /** Forces the scrolled look. Left out, it follows the window's scroll. */
  scrolled?: boolean;
  /** Read out for the menu button. */
  menuLabel?: { open: string; close: string };
}

/** The bar at the top of a page: name, links, actions, and a menu on small screens. Turns to glass once the page scrolls. */
export function NavbarBlock({ brand, logo, links = [], actions, search, layout = "simple", effect = "glide", sticky = true, scrolled, menuLabel = { open: "Open menu", close: "Close menu" }, className, ...props }: NavbarBlockProps) {
  const [scrollY, setScrollY] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [glide, setGlide] = React.useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const panelId = React.useId();
  const navRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (scrolled !== undefined) return;
    const on = () => setScrollY(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [scrolled]);
  React.useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const wide = window.matchMedia("(min-width: 768px)");
    const shut = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", key);
    wide.addEventListener("change", shut);
    return () => { window.removeEventListener("keydown", key); wide.removeEventListener("change", shut); };
  }, [open]);

  const isScrolled = scrolled ?? scrollY;
  const hover = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (effect !== "glide" || e.pointerType !== "mouse") return;
    const a = e.currentTarget;
    setGlide({ x: a.offsetLeft, w: a.offsetWidth, on: true });
  };

  const name = (
    <a href="/" className="flex shrink-0 items-center gap-2 rounded-[var(--akts-radius-rounded)] text-[15px] font-semibold tracking-[-0.02em] text-[var(--akts-fg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--akts-ring)] [&_svg]:size-5">
      {logo}{brand}
    </a>
  );
  const nav = links.length > 0 && (
    <nav ref={navRef} aria-label={brand} data-effect={effect} onPointerLeave={() => setGlide((g) => ({ ...g, on: false }))}
      className={cn("akts-nav-links relative hidden items-center md:flex", layout === "centered" && "justify-self-center")}>
      {effect === "glide" && <span aria-hidden className="akts-nav-glide" data-on={glide.on || undefined} style={{ translate: `${glide.x}px 0`, width: glide.w }} />}
      {links.map((l) => (
        <a key={l.href + l.label} href={l.href} aria-current={l.active ? "page" : undefined} onPointerEnter={hover}
          className="akts-nav-link relative z-[1] rounded-[var(--akts-radius-rounded)] px-3 py-1.5 text-[14px] text-[var(--akts-muted-fg)] outline-none hover:text-[var(--akts-fg)] focus-visible:ring-2 focus-visible:ring-[var(--akts-ring)] aria-[current=page]:text-[var(--akts-fg)]">
          {l.label}
        </a>
      ))}
    </nav>
  );
  const searchBox = (wide: boolean) => search && (
    <button type="button" onClick={search.onOpen}
      className={cn("flex h-9 items-center gap-2 rounded-[var(--akts-radius-rounded)] border border-[var(--akts-hairline)] bg-[var(--akts-muted)]/50 px-3 text-left text-[13.5px] text-[var(--akts-muted-fg)] outline-none transition-colors hover:text-[var(--akts-fg)] focus-visible:ring-2 focus-visible:ring-[var(--akts-ring)]", wide ? "w-56" : "w-full")}>
      <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <span className="flex-1 truncate">{search.placeholder}</span>
      {search.shortcut && <kbd className="rounded-[5px] border border-[var(--akts-hairline)] px-1.5 font-[family-name:var(--akts-font-mono)] text-[11px] text-[var(--akts-dim)]">{search.shortcut}</kbd>}
    </button>
  );
  const burger = (
    <button type="button" aria-expanded={open} aria-controls={panelId} aria-label={open ? menuLabel.close : menuLabel.open} onClick={() => setOpen((o) => !o)}
      className="akts-nav-burger grid size-9 place-items-center rounded-[var(--akts-radius-rounded)] text-[var(--akts-fg)] outline-none hover:bg-[var(--akts-muted)] focus-visible:ring-2 focus-visible:ring-[var(--akts-ring)] md:hidden">
      <span aria-hidden className="relative block h-3 w-4"><span /><span /></span>
    </button>
  );

  const row = layout === "centered"
    ? <div className="grid h-14 grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">{name}{nav}<div className="flex items-center justify-end gap-2"><div className="hidden items-center gap-2 md:flex">{actions}</div>{burger}</div></div>
    : <div className="flex h-14 items-center gap-4">
        {name}
        <div className={cn("flex flex-1 items-center", layout === "split" ? "justify-between gap-4" : "gap-2")}>{nav}{layout === "split" && <div className="hidden md:block">{searchBox(true)}</div>}</div>
        <div className="hidden items-center gap-2 md:flex">{actions}</div>
        {burger}
      </div>;

  const panel = (
    <div id={panelId} className="akts-nav-panel md:hidden" data-open={open || undefined} inert={!open}>
      <div className="overflow-hidden">
        <div className="flex max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto overscroll-contain pt-2 pb-4">
          {search && <div className="akts-nav-item mb-2" style={{ "--i": 0 } as React.CSSProperties}>{searchBox(false)}</div>}
          {links.map((l, i) => (
            <a key={l.href + l.label} href={l.href} aria-current={l.active ? "page" : undefined} onClick={() => setOpen(false)} style={{ "--i": i + 1 } as React.CSSProperties}
              className="akts-nav-item rounded-[var(--akts-radius-rounded)] px-2 py-2.5 text-[16px] font-medium text-[var(--akts-muted-fg)] outline-none hover:bg-[var(--akts-muted)] hover:text-[var(--akts-fg)] focus-visible:ring-2 focus-visible:ring-[var(--akts-ring)] aria-[current=page]:text-[var(--akts-fg)]">
              {l.label}
            </a>
          ))}
          {actions && <div className="akts-nav-item mt-3 flex flex-col gap-2 [&>*]:w-full" style={{ "--i": links.length + 1 } as React.CSSProperties}>{actions}</div>}
        </div>
      </div>
    </div>
  );

  if (layout === "floating") {
    return (
      <header data-scrolled={isScrolled || undefined} data-open={open || undefined} className={cn("akts-nav-float z-30 px-4", sticky && "sticky top-0", className)} {...props}>
        <div className="akts-nav-pill relative mx-auto px-4">
          {row}
          {panel}
        </div>
      </header>
    );
  }
  return (
    <header data-scrolled={isScrolled || undefined} data-open={open || undefined} className={cn("akts-nav relative z-30", sticky && "sticky top-0", className)} {...props}>
      <div className="relative mx-auto max-w-6xl px-6">
        {row}
        {panel}
      </div>
    </header>
  );
}
