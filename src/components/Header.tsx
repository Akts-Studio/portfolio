import * as React from "react";
import { NavbarBlock } from "@/registry/akts/blocks/navbar";
import { Segmented } from "@/registry/akts/segmented/segmented";
import { Button } from "@/registry/akts/button/button";
import { Tooltip } from "@/registry/akts/tooltip/tooltip";
import { CommandPalette, type CommandGroup } from "@/registry/akts/command/command";
import { Kbd } from "@/registry/akts/kbd/kbd";
import type { Dil } from "@/data";
import { azalt, useT, useTema, varlik } from "@/lib/site";
import { ISLER } from "@/data";
import { Ay, Gunes } from "./ikon";

const BOLUMLER = [
  ["roller", "Roller", "Roles"],
  ["canli", "Canlı", "Live"],
  ["isler", "İşler", "Work"],
  ["beceriler", "Beceriler", "Skills"],
  ["hakkinda", "Hakkında", "About"],
] as const;

/** Ekranın %38'ini geçen son bölüm etkin sayılır. */
function useEtkinBolum(ids: readonly string[]) {
  const [etkin, setEtkin] = React.useState<string | null>(null);
  React.useEffect(() => {
    let raf = 0;
    const bak = () => {
      raf = 0;
      const cizgi = innerHeight * 0.38;
      let id: string | null = null;
      for (const b of ids) { const el = document.getElementById(b); if (!el) continue; const r = el.getBoundingClientRect(); if (r.top <= cizgi && r.bottom > cizgi) id = b; }
      setEtkin(id);
    };
    const tik = () => { if (!raf) raf = requestAnimationFrame(bak); };
    bak();
    addEventListener("scroll", tik, { passive: true });
    addEventListener("resize", tik);
    return () => { removeEventListener("scroll", tik); removeEventListener("resize", tik); cancelAnimationFrame(raf); };
  }, [ids]);
  return etkin;
}

export function Header({ dil, setDil }: { dil: Dil; setDil: (d: Dil) => void }) {
  const t = useT();
  const { tema, degistir } = useTema();
  const etkin = useEtkinBolum(React.useMemo(() => [...BOLUMLER.map((b) => b[0]), "nasil", "iletisim"], []));
  const temaEtiket = tema === "dark" ? t("Açık temaya geç", "Switch to light theme") : t("Koyu temaya geç", "Switch to dark theme");
  const [ara, setAra] = React.useState(false);
  const git = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: azalt() ? "auto" : "smooth" });
  const ac = (u: string) => window.open(u, "_blank", "noopener");
  const gruplar: CommandGroup[] = [
    { heading: t("Sayfada", "On this page"), items: [...BOLUMLER, ["iletisim", "İletişim", "Contact"] as const].map(([id, tr, en]) => ({ label: t(tr, en), onSelect: () => git(id) })) },
    { heading: t("İşler", "Work"), items: ISLER.filter((i) => i.url).map((i) => ({ label: i.ad, description: i.url.replace(/^https?:\/\/(www\.)?/, ""), keywords: [i.tur, i.dil ?? ""], onSelect: () => ac(i.url) })) },
    { heading: t("Eylem", "Actions"), items: [
      { label: t("E-posta yaz", "Write an email"), description: "eymen@akts.tr", onSelect: () => { location.href = "mailto:eymen@akts.tr"; } },
      { label: temaEtiket, shortcut: "", onSelect: degistir },
      { label: dil === "tr" ? "Switch to English" : "Türkçeye geç", onSelect: () => setDil(dil === "tr" ? "en" : "tr") },
      { label: "GitHub", description: "github.com/eymenaktas", onSelect: () => ac("https://github.com/eymenaktas") },
    ] },
  ];
  return (
    <>
      <a href="#ana" className="atla">{t("İçeriğe geç", "Skip to content")}</a>
      <NavbarBlock
        layout="floating"
        effect="glide"
        className="ust-serit"
        brand="Eymen Aktaş"
        logo={<img src={varlik("assets/profile.webp?v=3")} alt="" width={28} height={28} className="size-7 rounded-full object-cover ring-1 ring-[var(--akts-hairline)]" />}
        links={BOLUMLER.map(([id, tr, en]) => ({ label: t(tr, en), href: `#${id}`, active: etkin === id }))}
        menuLabel={{ open: t("Menüyü aç", "Open menu"), close: t("Menüyü kapat", "Close menu") }}
        actions={
          <>
            <Button tone="ghost" size="sm" className="ara-dugme h-9 gap-2 px-2.5 text-[var(--akts-muted-fg)] max-md:hidden" aria-label={t("Ara ve git", "Search and jump")} onClick={() => setAra(true)}>
              <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>
              <Kbd size="sm">⌘K</Kbd>
            </Button>
            <Segmented<Dil>
              aria-label={t("Dil", "Language")}
              size="sm"
              tone="soft"
              value={dil}
              onValueChange={setDil}
              options={[{ value: "tr", label: <span lang="tr" aria-label="Türkçe">TR</span> }, { value: "en", label: <span lang="en" aria-label="English">EN</span> }]}
            />
            <Tooltip content={temaEtiket} side="bottom">
              <Button tone="ghost" size="sm" className="h-9 w-9 px-0 max-md:w-full max-md:justify-start max-md:gap-2.5 max-md:px-3" aria-label={temaEtiket} onClick={degistir}>
                {tema === "dark" ? <Gunes className="size-[18px]" /> : <Ay className="size-[17px]" />}
                <span className="md:hidden" aria-hidden>{temaEtiket}</span>
              </Button>
            </Tooltip>
            <Button asChild size="sm" className="h-9 px-4 md:max-lg:hidden">
              <a href="mailto:eymen@akts.tr">{t("Yaz bana", "Write to me")}</a>
            </Button>
          </>
        }
      />
      <CommandPalette open={ara} onOpenChange={setAra} groups={gruplar} hotkey={["mod", "k"]} tone="liquid" placeholder={t("Bölüm, iş ya da eylem ara…", "Search sections, work or actions…")} empty={t("Bir şey bulunamadı.", "Nothing found.")} resultsLabel={t("{n} sonuç", "{n} results")} label={t("Ara ve git", "Search and jump")} />
    </>
  );
}
