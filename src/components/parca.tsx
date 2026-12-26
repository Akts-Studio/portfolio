import * as React from "react";
import type { Dil } from "@/data";
import { DilBag, dilKaydet, ilkDil, useDil, useT, varlik } from "@/lib/site";

export const Ok = () => (
  <svg className="ok" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12 12 4M5.5 4H12v6.5" /></svg>
);

/** Stüdyo görseli: 1000 ve 2000 genişlikte iki boy. */
export function Cizim({ ad, alt, odak, boy = "100vw" }: { ad: string; alt: string; odak?: string; boy?: string }) {
  const y = (w: number) => varlik(`assets/sahne/${ad}-${w}.webp`);
  return <img src={y(2000)} srcSet={`${y(1000)} 1000w, ${y(2000)} 2000w`} sizes={boy} width={2000} height={1250} alt={alt} loading="lazy" decoding="async" style={odak ? { objectPosition: `${odak} 50%` } : undefined} />;
}

export function Ust({ setDil, ana = "" }: { setDil: (d: Dil) => void; ana?: string }) {
  const t = useT(), dil = useDil();
  return (
    <header className="ust">
      <a className="atla" href="#ana">{t("İçeriğe geç", "Skip to content")}</a>
      <div className="kap">
        <a className="ust-ad" href={ana || "#ana"}>Eymen Aktaş</a>
        <nav aria-label={t("Sayfa", "Page")}>
          <a href={ana + "#isler"}>{t("İşler", "Work")}</a>
          <a href={ana + "#hakkinda"}>{t("Hakkımda", "About")}</a>
          <a href={ana + "#iletisim"}>{t("İletişim", "Contact")}</a>
          <button type="button" lang={dil === "tr" ? "en" : "tr"} onClick={() => setDil(dil === "tr" ? "en" : "tr")}>{dil === "tr" ? "English" : "Türkçe"}</button>
        </nav>
      </div>
    </header>
  );
}

export function Alt() {
  const t = useT();
  return (
    <footer className="alt">
      <div className="kap">
        <p>© {new Date().getFullYear()} Eymen Aktaş, aka Nemy</p>
        <p><a href="https://github.com/Akts-Studio">Akts Studio</a><a href={varlik("gizlilik.html")}>{t("Gizlilik", "Privacy")}</a></p>
      </div>
    </footer>
  );
}

/** Gizlilik ve 404 için çerçeve. */
export function SadeSayfa({ baslik, children }: { baslik: Record<Dil, string>; children: React.ReactNode }) {
  const [dil, setDilD] = React.useState<Dil>(ilkDil);
  const setDil = (d: Dil) => { dilKaydet(d); setDilD(d); };
  React.useEffect(() => { document.title = baslik[dil]; }, [dil, baslik]);
  return (
    <DilBag.Provider value={dil}>
      <Ust setDil={setDil} ana={import.meta.env.BASE_URL} />
      <main id="ana" className="kap sade" tabIndex={-1}>{children}</main>
      <Alt />
    </DilBag.Provider>
  );
}
