import * as React from "react";
import { Button } from "@/registry/akts/button/button";
import { createRoot } from "react-dom/client";
import "./index.css";
import { SadeSayfa } from "@/components/parca";
import { useT, varlik } from "@/lib/site";

const BASLIK = { tr: "Sayfa bulunamadı · eymen.akts.tr", en: "Page not found · eymen.akts.tr" };

/** İstenen yol, yalnız metin olarak. */
function istenenYol() {
  let yol = location.pathname + location.search;
  try { yol = decodeURIComponent(yol); } catch { /* bozuk kodlama */ }
  if (!yol || yol === "/" || /\/404(\.html)?$/.test(location.pathname)) return null;
  return yol.length > 120 ? yol.slice(0, 117) + "…" : yol;
}

function Bulunamadi() {
  const t = useT();
  const yol = React.useMemo(istenenYol, []);
  return (
    <>
      <h1>{t("Bu sayfa yerinde yok.", "This page isn’t here.")}</h1>
      <p className="giris">{t("Aradığın sayfa taşınmış ya da hiç olmamış olabilir.", "The page you’re looking for may have moved or never existed.")}</p>
      {yol && <p className="soluk">{t("İstenen adres:", "Requested address:")} <code>{yol}</code></p>}
      <p className="sira">
        <Button asChild size="lg"><a href={varlik("")}>{t("Ana sayfa", "Home")}</a></Button>
        <Button asChild size="lg" tone="outline"><a href={varlik("") + "#isler"}>{t("İşleri gör", "See the work")}</a></Button>
      </p>
    </>
  );
}

createRoot(document.getElementById("kok")!).render(<SadeSayfa baslik={BASLIK}><Bulunamadi /></SadeSayfa>);
