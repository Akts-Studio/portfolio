import { CopyButton } from "@/registry/akts/copy-button/copy-button";
import { Tooltip } from "@/registry/akts/tooltip/tooltip";
import type { Icerik } from "@/data";
import { useT } from "@/lib/site";
import { Yuksel } from "./Bolum";
import { Ok } from "./ikon";

export function Iletisim({ icerik }: { icerik: Icerik }) {
  const t = useT();
  return (
    <section className="son" id="iletisim" aria-labelledby="iletisim-b">
      <div className="kap">
        <p className="bolum-etiket"><span>07</span>{t("İletişim", "Contact")}</p>
        <Yuksel as="h2" id="iletisim-b" className="son-baslik"><a href="mailto:eymen@akts.tr">{t("Bir şey mi yapıyoruz?", "Shall we make something?")}</a></Yuksel>
        <ul className="bag">
          {icerik.bag.map(([k, v, u], i) => (
            <Yuksel as="li" key={u} gecik={i * 40}>
              <a href={u} target={u.startsWith("http") ? "_blank" : undefined} rel={u.startsWith("http") ? "noopener" : undefined}>
                <small>{k}</small><span>{v}</span><span className="ok-kure" aria-hidden><Ok className="size-4" /></span>
              </a>
              {u.startsWith("mailto:") && (
                <Tooltip content={t("Kopyala", "Copy")} side="top">
                  <CopyButton value={v} tone="outline" shape="pill" size="sm" className="bag-kopya" label={t("E-postayı kopyala", "Copy email")} copiedLabel={t("Kopyalandı", "Copied")} />
                </Tooltip>
              )}
            </Yuksel>
          ))}
        </ul>
      </div>
      <p className="imza" aria-hidden><span>Nemy</span></p>
    </section>
  );
}
