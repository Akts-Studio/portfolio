import { CALISMALAR, UYGULAMALAR } from "@/data";
import * as React from "react";
import type { Dil } from "@/data";
import { NavbarBlock } from "@/registry/akts/blocks/navbar";
import { Segmented } from "@/registry/akts/segmented/segmented";
import { TextAnimate } from "@/registry/akts/text-animate/text-animate";
import { ThemeToggle } from "@/registry/akts/theme-toggle/theme-toggle";
import { DilBag, dilKaydet, ilkDil, temaKaydet, useDil, useT, varlik } from "@/lib/site";

export const Ok = () => (
  <svg className="ok" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12 12 4M5.5 4H12v6.5" /></svg>
);

/** Uygulamaların gerçek ekran görüntüsü; yanındaki metin aynı işi anlattığı için süs sayılır. */
export const Telefon = ({ ad }: { ad: string }) => (
  <img className="tel" src={varlik(`assets/ekran/${ad}.webp`)} width={540} height={1180} alt="" loading="lazy" decoding="async" />
);

/** Bölüm başlığı: ekrana girince kelime kelime yükselir. */
export const Baslik = ({ id, children }: { id: string; children: string }) => (
  <TextAnimate as="h2" id={id} text={children} effect="rise" by="word" stagger={70} key={children} />
);

function Ayarlar({ setDil }: { setDil: (d: Dil) => void }) {
  const t = useT(), dil = useDil();
  const [koyu, setKoyu] = React.useState(() => document.documentElement.dataset.tema === "koyu");
  // Menü ve üst çubuk aynı düğmeyi iki kez çizer; ikisi de html[data-tema]'yı izler.
  React.useEffect(() => {
    const g = new MutationObserver(() => setKoyu(document.documentElement.dataset.tema === "koyu"));
    g.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
    return () => g.disconnect();
  }, []);
  return (
    <div className="flex items-center gap-2">
      <Segmented<Dil> aria-label={t("Dil", "Language")} size="sm" shape="pill" motion="spring" value={dil} onValueChange={setDil}
        options={[{ value: "tr", label: "TR" }, { value: "en", label: "EN" }]} />
      <ThemeToggle system={false} variant="ghost" value={koyu ? "dark" : "light"} onValueChange={(m) => temaKaydet(m === "dark")}
        labels={{ light: t("Açık", "Light"), dark: t("Koyu", "Dark"), group: t("Tema", "Theme"), toggle: (n) => t(`${n[0].toUpperCase() + n.slice(1)} temaya geç`, `Switch to ${n} theme`) }} />
    </div>
  );
}

export function Ust({ setDil, ana = "" }: { setDil: (d: Dil) => void; ana?: string }) {
  const t = useT();
  return (
    <>
      <a className="atla" href="#ana">{t("İçeriğe geç", "Skip to content")}</a>
      <NavbarBlock layout="floating" effect="glide" className="ust" brand="Eymen Aktaş"
        logo={<img src={varlik("assets/profile.jpg")} width={28} height={28} alt="" className="size-7 rounded-[8px]" />}
        links={[
          { label: t("İşler", "Work"), href: ana + "#isler" },
          { label: t("Hakkımda", "About"), href: ana + "#hakkinda" },
          { label: t("İletişim", "Contact"), href: ana + "#iletisim" },
        ]}
        actions={<Ayarlar setDil={setDil} />}
        menuLabel={{ open: t("Menüyü aç", "Open menu"), close: t("Menüyü kapat", "Close menu") }}
        onClick={(e) => {
          // Ana sayfadayken ad yeniden yüklemez, başa döner.
          const a = (e.target as HTMLElement).closest("a");
          if (!ana && a?.getAttribute("href") === "/") { e.preventDefault(); window.scrollTo({ top: 0 }); }
        }} />
    </>
  );
}

const HESAPLAR = [["GitHub", "https://github.com/eymenaktas"], ["Discord", "https://discord.com/users/1507392064206278919"], ["Akts Studio", "https://akts.tr"], ["Akts Studio UI", "https://ui.akts.tr"]];

/** Kapanış: solda el yazısı imza (soldan sağa yazılır gibi açılır), sağda bağlantılar. */
export function Alt() {
  const t = useT();
  const sutun = (b: string, l: string[][]) => <div><h3>{b}</h3><ul>{l.map(([ad, u]) => <li key={u}><a href={u}>{ad}</a></li>)}</ul></div>;
  return (
    <footer className="alt">
      <div className="kap">
        <div className="alt-ust">
          <p className="imza" aria-hidden="true">Eymen Aktaş</p>
          <nav aria-label={t("Alt menü", "Footer")}>
            {sutun(t("İşler", "Work"), CALISMALAR.map((c) => [c.ad, c.url]))}
            {sutun(t("Uygulamalar", "Apps"), UYGULAMALAR.map((u) => [u.ad, u.url]))}
            {sutun(t("Bağlantılar", "Links"), HESAPLAR)}
          </nav>
        </div>
        <div className="alt-son">
          <p>© {new Date().getFullYear()} Eymen Aktaş, aka Nemy</p>
          <a href={varlik("gizlilik.html")}>{t("Gizlilik", "Privacy")}</a>
          <a className="basa" href="#ana" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }); }}>{t("Başa dön", "Back to top")}<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></a>
        </div>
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
