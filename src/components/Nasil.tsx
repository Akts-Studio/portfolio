import { Timeline } from "@/registry/akts/timeline/timeline";
import type { Icerik } from "@/data";
import { iki, useT } from "@/lib/site";
import { BolumBasi } from "./Bolum";

export function Nasil({ icerik }: { icerik: Icerik }) {
  const t = useT();
  return (
    <section className="bolum" id="nasil" aria-labelledby="nasil-b">
      <div className="kap grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <BolumBasi no="05" etiket={t("Nasıl çalışıyorum", "How I work")} id="nasil-b" baslik={t("Fikirden yayına", "From idea to launch")} className="md:sticky md:top-28 md:self-start">
          {t("Çoğu iş aynı yoldan geçiyor.", "Most projects take the same path.")}
        </BolumBasi>
        <Timeline
          effect="draw"
          className="adimlar"
          items={icerik.adimlar.map(([h, d], i) => ({
            time: <span className="font-mono">{iki(i + 1)}</span>,
            title: <span className="text-[clamp(20px,2vw,24px)] tracking-[-0.025em]">{h}</span>,
            description: <span className="text-[16px]">{d}</span>,
            status: i === icerik.adimlar.length - 1 ? "current" : "done",
          }))}
        />
      </div>
    </section>
  );
}
