import * as React from "react";
import { Ticker } from "@/registry/akts/ticker/ticker";
import type { Icerik } from "@/data";
import { useDil, useT } from "@/lib/site";

/** Açılışın hemen altında, ekrana gelince yuvarlanarak gelen birkaç gerçek sayı. Her biri kendi işinden. */
export function Rakamlar({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const dil = useDil();
  const loc = dil === "en" ? "en-GB" : "tr-TR";
  const yuzde = (n: number, d: number) => {
    const s = <Ticker value={n} effect="roll" locale={loc} format={{ minimumFractionDigits: d, maximumFractionDigits: d }} />;
    return dil === "en" ? <>{s}<small>%</small></> : <><small>%</small>{s}</>;
  };
  const yayinda = icerik.isler.filter((i) => i.url && !i.url.includes("github.com")).length;
  const satir: [React.ReactNode, string, string][] = [
    [<><Ticker value={66} effect="roll" locale={loc} /><small>+</small></>, t("entegrasyon", "integrations"), "PaketSoft"],
    [<Ticker value={30} effect="roll" locale={loc} />, t("hazır mağaza teması", "ready store themes"), "PaketSoft"],
    [yuzde(97.1, 1), t("spam doğruluğu", "spam accuracy"), t("Türkçe spam modeli", "Turkish spam model")],
    [yuzde(99.41, 2), t("rakam tanıma", "digit recognition"), "MNIST"],
    [<Ticker value={yayinda} effect="roll" locale={loc} />, t("site ve uygulama yayında", "sites and apps live"), "akts.tr"],
  ];
  return (
    <section className="rakamlar" aria-label={t("Rakamlarla", "In numbers")}>
      <div className="kap">
        <ul>
          {satir.map(([sayi, ne, nereden], i) => (
            <li key={i}>
              <b>{sayi}</b>
              <span>{ne}</span>
              <small>{nereden}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
