import * as React from "react";
import type { Dil } from "@/data";

/** public/ altındaki bir dosyanın adresi. Yayında /assets/…, önizlemede ./assets/… olur. */
export const varlik = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, "");

const DIL_ANAHTAR = "eymen-dil";
const TEMA_ANAHTAR = "eymen-tema";
const oku = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const yaz = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* gizli sekme */ } };

/* ── Dil: ?lang=, kayıtlı seçim, yoksa Türkçe. İlk boyamadan önce index.html'deki betik html[lang]'ı yazar. ── */
export function ilkDil(): Dil {
  return document.documentElement.lang === "en" ? "en" : "tr";
}
export function dilKaydet(d: Dil) {
  yaz(DIL_ANAHTAR, d);
  document.documentElement.lang = d;
  const u = new URL(location.href);
  if (u.searchParams.has("lang")) { u.searchParams.delete("lang"); history.replaceState(null, "", u.href); }
}
export const DilBag = React.createContext<Dil>("tr");
export const useDil = () => React.useContext(DilBag);
/** Türkçe ve İngilizce metinden seçili olanı verir. */
export const useT = () => { const d = useDil(); return React.useCallback(<A,>(tr: A, en: A) => (d === "en" ? en : tr), [d]); };

/* ── Tema: kayıtlı seçim, yoksa sistemin ayarı. Geçiş animasyonsuz (akts-swap). ── */
export type Tema = "light" | "dark";
const sistem = () => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") as Tema;
export function useTema() {
  const [tema, setTema] = React.useState<Tema>(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));
  const uygula = React.useCallback((t: Tema) => {
    const h = document.documentElement;
    h.classList.add("akts-swap");
    h.classList.toggle("dark", t === "dark");
    h.style.colorScheme = t;
    requestAnimationFrame(() => requestAnimationFrame(() => h.classList.remove("akts-swap")));
    setTema(t);
  }, []);
  // Kullanıcı seçmediyse sistemi izle
  React.useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const f = () => { const k = oku(TEMA_ANAHTAR); if (k !== "light" && k !== "dark") uygula(sistem()); };
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [uygula]);
  const degistir = React.useCallback(() => {
    const yeni: Tema = document.documentElement.classList.contains("dark") ? "light" : "dark";
    yaz(TEMA_ANAHTAR, yeni);
    uygula(yeni);
  }, [uygula]);
  return { tema, degistir };
}

/** İstanbul saati, dakikada bir güncellenir. */
export function useSaat(dil: Dil) {
  const bicim = React.useMemo(() => new Intl.DateTimeFormat(dil === "en" ? "en-GB" : "tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }), [dil]);
  const [s, setS] = React.useState(() => bicim.format(new Date()));
  React.useEffect(() => {
    const f = () => setS(bicim.format(new Date()));
    f();
    const id = setInterval(f, 20000);
    return () => clearInterval(id);
  }, [bicim]);
  return s;
}

export const azalt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const host = (u: string) => String(u).replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").replace(/^github\.com\//, "gh/");
export const iki = (n: number) => String(n).padStart(2, "0");
/** Yüzde: Türkçede %46,2, İngilizcede 46.2% */
export const yuzde = (n: number, d: Dil) => (d === "en" ? `${n}%` : `%${String(n).replace(".", ",")}`);
/* Ekrana girince bir kez görünür olur. Tek, rAF'lı bir kaydırma dinleyicisi bekleyen öğelere bakar;
   hızlı kaydırmada (ya da çapa bağlantısıyla atlayınca) görünüm alanının üstünde kalan öğeler de hemen açılır. */
const bekleyen = new Map<Element, () => void>();
let raf = 0;
const bak = () => {
  raf = 0;
  const sinir = innerHeight * 0.9;
  for (const [el, ac] of bekleyen) if (el.getBoundingClientRect().top < sinir) { bekleyen.delete(el); ac(); }
  if (!bekleyen.size) { removeEventListener("scroll", tik); removeEventListener("resize", tik); }
};
const tik = () => { if (!raf) raf = requestAnimationFrame(bak); };
export function useGorunur<T extends Element>() {
  const ref = React.useRef<T>(null);
  const [gor, setGor] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || azalt()) { setGor(true); return; }
    if (!bekleyen.size) { addEventListener("scroll", tik, { passive: true }); addEventListener("resize", tik); }
    bekleyen.set(el, () => setGor(true));
    tik();
    return () => { bekleyen.delete(el); };
  }, []);
  return [ref, gor] as const;
}
