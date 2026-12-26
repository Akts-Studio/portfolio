import * as React from "react";
import type { Cift, Dil } from "@/data";

/** public/ altındaki bir dosyanın adresi. Yayında /assets/…, önizlemede ./assets/… olur. */
export const varlik = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, "");

const DIL_ANAHTAR = "eymen-dil";

/* Dil: ?lang=, kayıtlı seçim, yoksa Türkçe. html[lang]'ı ilk boyamadan önce index.html'deki betik yazar. */
export const ilkDil = (): Dil => (document.documentElement.lang === "en" ? "en" : "tr");
export function dilKaydet(d: Dil) {
  try { localStorage.setItem(DIL_ANAHTAR, d); } catch { /* gizli sekme */ }
  document.documentElement.lang = d;
  const u = new URL(location.href);
  if (u.searchParams.has("lang")) { u.searchParams.delete("lang"); history.replaceState(null, "", u.href); }
}
/* Tema: kayıtlı seçim, yoksa cihazınki. html[data-tema]'yı ilk boyamadan önce HTML'deki betik yazar. */
export function temaKaydet(koyu: boolean) {
  document.documentElement.dataset.tema = koyu ? "koyu" : "acik";
  try { localStorage.setItem("eymen-tema", koyu ? "koyu" : "acik"); } catch { /* gizli sekme */ }
}
export const DilBag = React.createContext<Dil>("tr");
export const useDil = () => React.useContext(DilBag);
/** Türkçe ve İngilizce metinden seçili olanı verir. */
export function useT() {
  const d = useDil();
  return React.useCallback((...[tr, en]: Cift) => (d === "en" ? en : tr), [d]);
}
