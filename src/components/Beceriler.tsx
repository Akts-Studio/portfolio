import * as React from "react";
import { Marquee, MarqueeItem } from "@/registry/akts/marquee/marquee";
import { Card } from "@/registry/akts/card/card";
import { IKON, type Icerik } from "@/data";
import { useDil, useT, yuzde } from "@/lib/site";
import { BolumBasi, Yuksel } from "./Bolum";

export function Beceriler({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const dil = useDil();
  const toplam = icerik.diller.reduce((a, d) => a + d[1], 0) || 1;
  // Şeritte her araç bir kez: grupların öğeleri, tekrarsız
  const araclar = [...new Set(icerik.beceri.flatMap((b) => b.oge))];
  return (
    <section className="bolum" id="beceriler" aria-labelledby="beceriler-b">
      <div className="kap">
        <BolumBasi no="04" etiket={t("Beceriler", "Skills")} id="beceriler-b" baslik={t("Bildiklerim ve kullandıklarım", "What I know and use")}>
          {t("Her grubun altında onu nerede kullandığım yazıyor; üstteki dağılım GitHub’daki depolarımdan.",
            "Under each group is where I’ve used it; the breakdown at the top comes from my GitHub repositories.")}
        </BolumBasi>
      </div>
      <div className="mb-[clamp(32px,5svh,48px)]">
        <h3 className="sr-only">{t("Kullandığım araçlar", "Tools I use")}</h3>
        <Marquee speed="slow" pause="hover" fade gap="0.625rem" item="pill">
          {araclar.map((a) => <MarqueeItem key={a} label={a} />)}
        </Marquee>
      </div>
      <div className="kap">
        <Yuksel>
          <Card tone="outline" padding="lg" className="diller">
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] font-medium text-[var(--akts-dim)]">
              <h3 className="text-[13px] font-medium tracking-normal">{t("GitHub’daki depolarımın dil dağılımı", "Languages across my GitHub repositories")}</h3>
              <span>{t("Aralık 2026", "December 2026")}</span>
            </div>
            <div className="dil-cubuk" role="img" aria-label={icerik.diller.map((d) => `${d[0]} ${dil === "en" ? `${d[1]} percent` : `yüzde ${String(d[1]).replace(".", ",")}`}`).join(", ")}>
              {icerik.diller.map((d) => <i key={d[0]} style={{ "--brand": d[2], width: `${((d[1] / toplam) * 100).toFixed(2)}%` } as React.CSSProperties} />)}
            </div>
            <ul className="dil-liste">
              {icerik.diller.map((d) => <li key={d[0]} style={{ "--brand": d[2] } as React.CSSProperties}>{d[0]} <span>{yuzde(d[1], dil)}</span></li>)}
            </ul>
          </Card>
        </Yuksel>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {icerik.beceri.map((b, i) => (
            <Yuksel key={b.ikon} gecik={(i % 4) * 50} className="min-w-0">
              <Card effect="edge" padding="none" className="beceri h-full" style={{ "--brand": b.renk } as React.CSSProperties}>
                <div className="beceri-bas">
                  <svg viewBox="0 0 24 24" aria-hidden dangerouslySetInnerHTML={{ __html: IKON[b.ikon] || IKON.web }} />
                  <h3>{b.ad}</h3>
                </div>
                <ul>{b.oge.map((o) => <li key={o}>{o}</li>)}</ul>
                <p><b>{t("Nerede:", "Where:")}</b> {b.nerede}</p>
              </Card>
            </Yuksel>
          ))}
        </div>
      </div>
    </section>
  );
}
