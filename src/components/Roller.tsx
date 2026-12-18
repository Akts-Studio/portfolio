import * as React from "react";
import { Card } from "@/registry/akts/card/card";
import { Badge } from "@/registry/akts/badge/badge";
import { Button } from "@/registry/akts/button/button";
import { Timeline } from "@/registry/akts/timeline/timeline";
import type { Icerik } from "@/data";
import { host, iki, useT, varlik } from "@/lib/site";
import { BolumBasi, Yuksel } from "./Bolum";
import { Ok } from "./ikon";

export function Roller({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const aktif = icerik.roller.filter((r) => r.aktif), eski = icerik.roller.filter((r) => !r.aktif);
  return (
    <section className="bolum" id="roller" aria-labelledby="roller-b">
      <div className="kap">
        <BolumBasi no="01" etiket={t("Şu an", "Right now")} id="roller-b" baslik={t("Roller", "Roles")}>
          {t("Bugün iki işin içindeyim: biri kendi kurduğum, diğeri ekibinde olduğum. Kod yazmaya ise Minecraft sunucularında başladım.",
            "Today I’m in two jobs: one I founded, one whose team I’m on. I started writing code on Minecraft servers.")}
        </BolumBasi>
        <div className="grid gap-4 md:grid-cols-2">
          {aktif.map((r, i) => (
            <Yuksel as="article" key={r.ad} gecik={i * 70} className="min-w-0" aria-labelledby={`rol-${i}`}>
              <Card effect="edge" padding="none" className="rol-kart h-full overflow-hidden" style={{ "--brand": r.zemin, "--brand-fg": r.metin } as React.CSSProperties}>
                <div className="rol-panel">
                  <div className="rol-ust">
                    <Badge size="md" dot className="rol-durum">{t("Aktif", "Active")}</Badge>
                    <span className="font-mono text-[12px] tabular-nums opacity-70">{iki(i + 1)} / {iki(aktif.length)}</span>
                  </div>
                  {r.logo && <img className="rol-logo" src={varlik(r.logo)} alt="" width={128} height={128} loading="lazy" />}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
                  <small className="text-[13px] font-medium text-[var(--akts-dim)]">{r.rol}</small>
                  <h3 id={`rol-${i}`} className="text-[clamp(32px,3.6vw,46px)] font-bold leading-none tracking-[-0.045em]">{r.tam || r.ad}</h3>
                  <p className="text-[16px] leading-[1.6] text-[var(--akts-muted-fg)]">{r.d}</p>
                  {r.ad === "PaketSoft" && (
                    <a className="referans" href="https://avantajdepo.com" target="_blank" rel="noopener">
                      <span className="text-[12.5px] font-medium text-[var(--akts-dim)]">{t("Referans", "Reference")}</span>
                      <img src={varlik("assets/logo/avantajdepo.webp")} alt="" height={20} loading="lazy" />
                      <b>Avantaj Depo</b>
                      <Ok className="ml-auto size-4 text-[var(--akts-dim)]" />
                    </a>
                  )}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
                    <ul className="flex flex-wrap gap-1.5" aria-label={t("Alan", "Area")}>
                      {(r.etiket || []).map((e) => <li key={e}><Badge tone="outline" size="lg">{e}</Badge></li>)}
                    </ul>
                    {r.url && (
                      <Button asChild size="sm" shape="pill" className="h-9 pl-4 pr-3">
                        <a href={r.url} target="_blank" rel="noopener">{host(r.url)}<Ok className="size-4" /></a>
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </Yuksel>
          ))}
        </div>

        <div className="mt-[clamp(48px,8svh,80px)] grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Yuksel>
            <h3 className="text-[clamp(24px,2.4vw,30px)] font-bold tracking-[-0.03em]">{t("Başladığım yer", "Where I started")}</h3>
            <p className="mt-2 max-w-[34ch] text-[16px] text-[var(--akts-muted-fg)]">
              {t("Minecraft sunucuları. Kod, ekip ve bir sunucuyu ayakta tutmak burada başladı.", "Minecraft servers. Code, teams and keeping a server alive all started here.")}
            </p>
          </Yuksel>
          <Yuksel gecik={80}>
          <Timeline
            variant="cards"
            effect="none"
            items={eski.map((r) => ({
              icon: r.logo ? <img src={varlik(r.logo)} alt="" className="size-6 rounded-full object-cover" /> : undefined,
              time: <>Minecraft · {r.rol}</>,
              title: <span className="text-[19px] tracking-[-0.02em]">{r.ad}</span>,
              description: r.d,
            }))}
            className="eski-tl"
          />
          </Yuksel>
        </div>
      </div>
    </section>
  );
}
