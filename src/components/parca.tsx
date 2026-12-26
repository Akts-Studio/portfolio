import * as React from "react";
import type { Dil } from "@/data";
import { DilBag, dilKaydet, ilkDil, temaKaydet, useDil, useT, varlik } from "@/lib/site";

export const Ok = () => (
  <svg className="ok" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12 12 4M5.5 4H12v6.5" /></svg>
);

/** Gerçek ekran görüntüleri: public/assets/ekran. Yanlarındaki metin aynı işi anlattığı için süs sayılır. */
export const Masaustu = ({ ad }: { ad: string }) => {
  const y = (w: number) => varlik(`assets/ekran/${ad}-${w}.webp`);
  return <img className="masa" src={y(1800)} srcSet={`${y(900)} 900w, ${y(1800)} 1800w`} sizes="(max-width: 820px) 94vw, 72vw" width={1800} height={1125} alt="" loading="lazy" decoding="async" />;
};
export const Telefon = ({ ad }: { ad: string }) => (
  <img className="tel" src={varlik(`assets/ekran/${ad}.webp`)} width={540} height={1180} alt="" loading="lazy" decoding="async" />
);

function Tema() {
  const t = useT();
  const [koyu, setKoyu] = React.useState(() => document.documentElement.dataset.tema === "koyu");
  return (
    <button type="button" className="tema" role="switch" aria-checked={koyu} aria-label={t("Koyu tema", "Dark theme")} onClick={() => { temaKaydet(!koyu); setKoyu(!koyu); }}><i aria-hidden /></button>
  );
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
          <Tema />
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
