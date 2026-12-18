import * as React from "react";
import { Segmented } from "@/registry/akts/segmented/segmented";
import { Button } from "@/registry/akts/button/button";
import { Tooltip } from "@/registry/akts/tooltip/tooltip";
import type { Dil } from "@/data";
import { DilBag, dilKaydet, ilkDil, useT, useTema, varlik } from "@/lib/site";
import { Ay, Gunes } from "./ikon";

/** Gizlilik ve 404 için sade sayfa: üstte ad, dil ve tema; altta kısa künye. */
export function SadeSayfa({ ana, baslik, children }: { ana: string; baslik: Record<Dil, string>; children: React.ReactNode }) {
  const [dil, setDilD] = React.useState<Dil>(ilkDil);
  const setDil = (d: Dil) => { dilKaydet(d); setDilD(d); };
  React.useEffect(() => { document.title = baslik[dil]; }, [dil, baslik]);
  return (
    <DilBag.Provider value={dil}>
      <SadeUst ana={ana} dil={dil} setDil={setDil} />
      <main id="ana" tabIndex={-1} className="sade kap">{children}</main>
      <SadeAlt ana={ana} />
    </DilBag.Provider>
  );
}

function SadeUst({ ana, dil, setDil }: { ana: string; dil: Dil; setDil: (d: Dil) => void }) {
  const t = useT();
  const { tema, degistir } = useTema();
  const etiket = tema === "dark" ? t("Açık temaya geç", "Switch to light theme") : t("Koyu temaya geç", "Switch to dark theme");
  return (
    <>
      <a href="#ana" className="atla">{t("İçeriğe geç", "Skip to content")}</a>
      <header className="sade-ust kap">
        <a href={ana} className="inline-flex items-center gap-2.5 text-[16px] font-semibold tracking-[-0.02em]">
          <img src={varlik("assets/profile.webp?v=3")} alt="" width={28} height={28} className="size-7 rounded-full object-cover ring-1 ring-[var(--akts-hairline)]" />
          Eymen Aktaş
        </a>
        <div className="flex items-center gap-2">
          <Segmented<Dil>
            aria-label={t("Dil", "Language")}
            size="sm"
            value={dil}
            onValueChange={setDil}
            options={[{ value: "tr", label: <span lang="tr" aria-label="Türkçe">TR</span> }, { value: "en", label: <span lang="en" aria-label="English">EN</span> }]}
          />
          <Tooltip content={etiket} side="bottom">
            <Button tone="ghost" size="sm" className="h-9 w-9 px-0" aria-label={etiket} onClick={degistir}>
              {tema === "dark" ? <Gunes className="size-[18px]" /> : <Ay className="size-[17px]" />}
            </Button>
          </Tooltip>
        </div>
      </header>
    </>
  );
}

function SadeAlt({ ana }: { ana: string }) {
  const t = useT();
  return (
    <footer className="sade-alt kap">
      <span>© {new Date().getFullYear()} Eymen Aktaş</span>
      <nav aria-label={t("Bağlantılar", "Links")} className="flex flex-wrap gap-x-5 gap-y-1.5">
        <a href={ana}>eymen.akts.tr</a>
        <a href="https://akts.tr">akts.tr</a>
        <a href="https://github.com/eymenaktas" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </footer>
  );
}
