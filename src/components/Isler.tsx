import * as React from "react";
import { Card } from "@/registry/akts/card/card";
import type { Icerik } from "@/data";
import { host, useT, varlik } from "@/lib/site";
import { BolumBasi, Yuksel } from "./Bolum";
import { Android } from "./Cihaz";
import { Ok } from "./ikon";

// GitHub'ın dil renkleri: yalnız depo satırındaki küçük noktada
const DIL_RENK: Record<string, string> = { Python: "#3572a5", TypeScript: "#3178c6", JavaScript: "#f1e05a", HTML: "#e34c26", "Jupyter Notebook": "#da5b0b" };
const acikMi = (h: string) => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) > 160; };

export function Isler({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const uyg = icerik.isler.filter((p) => p.shot), diger = icerik.isler.filter((p) => !p.shot);
  return (
    <section className="bolum" id="isler" aria-labelledby="isler-b">
      <div className="kap">
        <BolumBasi no="03" etiket={t("Yaptıklarım", "What I’ve made")} id="isler-b" baslik={t("İşler", "Work")}>
          {t("Açık kaynak modeller, Android uygulamaları ve yayındaki siteler.", "Open-source models, Android apps and sites that are live.")}
        </BolumBasi>

        <div className="alt-bas"><h3>Android</h3><span>{uyg.length} {t("uygulama", "apps")}</span></div>
        <div className="grid gap-4 md:grid-cols-3">
          {uyg.map((p, i) => (
            <Yuksel key={p.ad} gecik={i * 70} className="min-w-0">
              <a className="uyg" href={p.url} target="_blank" rel="noopener" style={{ "--brand": p.renk, "--brand-fg": acikMi(p.renk) ? "#0b0b0c" : "#ffffff" } as React.CSSProperties}>
                <div className="min-w-0">
                  <div className="uyg-ust"><span>{p.tur}</span><span>{host(p.url)}</span></div>
                  {p.logo && <img className="uyg-logo" src={varlik(p.logo)} alt="" width={40} height={40} loading="lazy" />}
                  <h4>{p.ad}</h4>
                  <p>{p.d}</p>
                  {p.sayi && <span className="uyg-sayi">{p.sayi}</span>}
                </div>
                <div className="uyg-tel" aria-hidden><Android shot={p.shot!} durum={p.durum} /></div>
                <span className="ok-kure" aria-hidden><Ok className="size-4" /></span>
              </a>
            </Yuksel>
          ))}
        </div>

        <div className="alt-bas mt-[clamp(48px,8svh,80px)]"><h3>{t("Modeller, siteler ve servisler", "Models, sites and services")}</h3><span>{diger.length}</span></div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {diger.map((p, i) => (
            <Yuksel as="li" key={p.ad} gecik={(i % 3) * 60} className="min-w-0">
              <Card effect="edge" padding="none" className="is-kart h-full">
                <a href={p.url} target="_blank" rel="noopener" className="is-bag">
                  <div className="is-ust">
                    {p.logo ? <img src={varlik(p.logo)} alt="" width={36} height={36} loading="lazy" /> : <i />}
                    <span>{p.tur} · {host(p.url)}</span>
                    <span className="ok-kure ml-auto" aria-hidden><Ok className="size-4" /></span>
                  </div>
                  <div className="is-buyuk">{p.sayi || p.ad}</div>
                  <div>
                    <h4>{p.ad}</h4>
                    <p>{p.d}</p>
                    {p.repo && (
                      <p className="is-repo">
                        {p.dil && <><i style={{ "--brand": DIL_RENK[p.dil] || "var(--akts-dim)" } as React.CSSProperties} />{p.dil} · </>}
                        <span>gh/{p.repo}</span>{p.guncel && <> · {p.guncel}</>}
                      </p>
                    )}
                  </div>
                </a>
              </Card>
            </Yuksel>
          ))}
        </ul>
      </div>
    </section>
  );
}
