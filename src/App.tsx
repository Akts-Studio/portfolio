import * as React from "react";
import { icerik as icerikAl, type Dil } from "@/data";
import { DilBag, dilKaydet, ilkDil } from "@/lib/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Kisaca } from "@/components/Kisaca";
import { Rakamlar } from "@/components/Rakamlar";
import { Roller } from "@/components/Roller";
import { Canli } from "@/components/Canli";
import { Isler } from "@/components/Isler";
import { Beceriler } from "@/components/Beceriler";
import { Nasil } from "@/components/Nasil";
import { Hakkinda } from "@/components/Hakkinda";
import { Iletisim } from "@/components/Iletisim";
import { Footer } from "@/components/Footer";

const BASLIK = {
  tr: ["Eymen Aktaş (aka Nemy) · Web, Android ve makine öğrenmesi · Akts Studio", "Eymen Aktaş, aka Nemy. PaketSoft'un kurucusu, BlankReel'de developer. Web, Android ve makine öğrenmesi; yayındaki işleri gerçek ekranlarıyla."],
  en: ["Eymen Aktaş (aka Nemy) · Web, Android and machine learning · Akts Studio", "Eymen Aktaş, aka Nemy. Founder of PaketSoft, developer at BlankReel. Web, Android and machine learning; live work shown with its real screens."],
};

export function App() {
  const [dil, setDilD] = React.useState<Dil>(ilkDil);
  const icerik = React.useMemo(() => icerikAl(dil), [dil]);
  const setDil = React.useCallback((d: Dil) => { dilKaydet(d); setDilD(d); }, []);
  React.useEffect(() => {
    document.title = BASLIK[dil][0];
    document.querySelector('meta[name="description"]')?.setAttribute("content", BASLIK[dil][1]);
  }, [dil]);
  return (
    <DilBag.Provider value={dil}>
      <Header dil={dil} setDil={setDil} />
      <main id="ana" tabIndex={-1}>
        <Hero icerik={icerik} />
        <Rakamlar icerik={icerik} />
        <Kisaca />
        <Roller icerik={icerik} />
        <Canli icerik={icerik} />
        <Isler icerik={icerik} />
        <Beceriler icerik={icerik} />
        <Nasil icerik={icerik} />
        <Hakkinda />
        <Iletisim icerik={icerik} />
      </main>
      <Footer />
    </DilBag.Provider>
  );
}
