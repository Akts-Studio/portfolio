import * as React from "react";
import { PROJELER, UYGULAMALAR, CALISMALAR } from "@/data";
import { useT, temaKaydet } from "@/lib/site";
import { CommandPalette } from "@/registry/akts/command/command";
import { ScrollProgress } from "@/registry/akts/scroll-progress/scroll-progress";

/** Eymen'in kararını bekleyen öneriler; yalnız ?ek adresinde yüklenir. */
export default function Oneri() {
  const t = useT();
  const [acik, setAcik] = React.useState(new URLSearchParams(location.search).get("ek") === "menu");
  const git = (u: string) => () => { location.href = u; };
  return (
    <>
      <ScrollProgress effect="smooth" thickness={3} className="oneri-cizgi" />
      <CommandPalette open={acik} onOpenChange={setAcik} hotkey={["mod", "k"]} label={t("Hızlı menü", "Quick menu")} placeholder={t("Ara ya da git…", "Search or jump to…")} empty={t("Bulunamadı.", "Nothing found.")} resultsLabel={t("{n} sonuç", "{n} results")}
        groups={[
          { heading: t("Sayfa", "Page"), items: [
            { label: t("Bana yaz", "Write to me"), description: "eymen@akts.tr", onSelect: git("mailto:eymen@akts.tr") },
            { label: t("Temayı değiştir", "Switch theme"), onSelect: () => temaKaydet(document.documentElement.dataset.tema !== "koyu") },
          ] },
          { heading: t("İşler", "Work"), items: [
            ...CALISMALAR.map((c) => ({ label: c.ad, description: c.alan, onSelect: git(c.url) })),
            ...UYGULAMALAR.map((u) => ({ label: u.ad, description: u.url.replace("https://", ""), onSelect: git(u.url) })),
            ...PROJELER.map((p) => ({ label: t(...p.ad), description: t(...p.tur), onSelect: git(p.url) })),
          ] },
        ]} />
    </>
  );
}
