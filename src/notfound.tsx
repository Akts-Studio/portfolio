import * as React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Button } from "@/registry/akts/button/button";
import { SadeSayfa } from "@/components/Sade";
import { useT } from "@/lib/site";
import { Ev } from "@/components/ikon";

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
    <div className="yok">
      <p className="yok-dev" aria-hidden>404</p>
      <div>
        <p className="bolum-etiket"><span>404</span>{t("Hata", "Error")}</p>
        <h1>{t("Bu sayfa yerinde yok.", "This page isn’t here.")}</h1>
        <p className="gz-giris">
          {t(
            "Aradığın sayfa taşınmış ya da hiç olmamış olabilir. Ana sayfadan ya da yayındaki işlerden devam edebilirsin.",
            "The page you’re looking for may have moved or never existed. You can carry on from the home page or the live work.",
          )}
        </p>
        {yol && (
          <p className="yok-yol"><span>{t("İstenen adres", "Requested address")}</span><code>{yol}</code></p>
        )}
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Button asChild shape="pill"><a href="/"><Ev className="size-4" />{t("Ana sayfa", "Home")}</a></Button>
          <Button asChild shape="pill" tone="outline"><a href="/#canli">{t("Yayındaki işler", "Live work")}</a></Button>
          <Button asChild shape="pill" tone="ghost"><a href="mailto:eymen@akts.tr">{t("Yaz bana", "Write to me")}</a></Button>
        </div>
      </div>
    </div>
  );
}

createRoot(document.getElementById("kok")!).render(<SadeSayfa ana="/" baslik={BASLIK}><Bulunamadi /></SadeSayfa>);
