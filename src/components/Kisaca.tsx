import { ScrollReveal } from "@/registry/akts/scroll-reveal/scroll-reveal";
import { useT } from "@/lib/site";

/** Kısaca: okudukça yanan tek cümle. Son kısım vurgu renginde (data-vurgu son kaç kelime olduğunu söyler). */
export function Kisaca() {
  const t = useT();
  const [metin, vurgu] = t(
    ["İki şeyin arasında gidip geliyorum: Minecraft ve makine öğrenmesi. Uzun uzun plan yapmak yerine hızlıca deniyorum, çalışanı tutup gerisini atıyorum.", 4],
    ["I go back and forth between two things: Minecraft and machine learning. Instead of planning for ages I try things fast, keep what works and throw out the rest.", 8],
  ) as [string, number];
  return (
    <section className="kisaca" aria-label={t("Kısaca", "In short")}>
      <div className="kap">
        <p className="bolum-etiket"><span>00</span>{t("Kısaca", "In short")}</p>
        <ScrollReveal key={metin} effect="fade" pace="normal" className="kisaca-metin" data-vurgu={vurgu}>{metin}</ScrollReveal>
      </div>
    </section>
  );
}
