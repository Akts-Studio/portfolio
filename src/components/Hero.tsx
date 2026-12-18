import * as React from "react";
import { CopyButton } from "@/registry/akts/copy-button/copy-button";
import type { Icerik } from "@/data";
import { host, iki, useDil, useSaat, useT, varlik } from "@/lib/site";
import { Arti } from "./ikon";

/** Fotoğraf kartı: üzerine gelince (dokunmatikte düğmeyle) açılır; içinden ekrandan sunucuya işin katmanları çıkar. */
function FotoKart({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const dil = useDil();
  const saat = useSaat(dil);
  const [acik, setAcik] = React.useState(false);
  const sabit = React.useRef(false), bekle = React.useRef(false);
  const icRef = React.useRef<HTMLDivElement>(null);
  const katman = ["web", "mobil", "ml", "sunucu"].map((ik) => icerik.beceri.find((b) => b.ikon === ik)).filter((b) => !!b);
  const ince = React.useMemo(() => matchMedia("(hover:hover) and (pointer:fine)").matches, []);
  React.useEffect(() => { if (icRef.current) icRef.current.inert = !acik; }, [acik]);
  React.useEffect(() => {
    if (!acik) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { sabit.current = false; setAcik(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [acik]);
  return (
    <div
      className="foto-kart"
      data-acik={acik || undefined}
      onPointerEnter={(e) => { if (ince && e.pointerType === "mouse" && !bekle.current) setAcik(true); }}
      onPointerLeave={(e) => { if (e.pointerType !== "mouse") return; bekle.current = false; if (!sabit.current) setAcik(false); }}
    >
      <figure className="foto">
        <img src={varlik("assets/profile.jpg")} alt="Eymen Aktaş" width={512} height={512} fetchPriority="high" decoding="async" />
        <figcaption><span>{t("İstanbul", "Istanbul")}</span><time>{saat}</time></figcaption>
      </figure>
      <div className="foto-ic" ref={icRef} id="foto-ic">
        <div className="foto-bas">
          <span className="etiket">{t("Ne yapıyorum", "What I do")}</span>
          <p>{t("Sunucudan ekrana kadar hepsini kendim kuruyorum.", "From the server to the screen, I build it myself.")}</p>
        </div>
        <ol className="foto-kat">
          {katman.map((b, i) => (
            <li key={b.ikon} style={{ "--i": i, "--brand": b.renk } as React.CSSProperties}>
              <div className="ust"><span className="no">{iki(i + 1)}</span><b>{b.ad}</b><span className="yer">{b.nerede.split(/[,;]/)[0]}</span></div>
              <small>{b.oge.slice(0, 4).join(" · ")}</small>
            </li>
          ))}
        </ol>
      </div>
      <button
        type="button"
        className="foto-btn"
        aria-expanded={acik}
        aria-controls="foto-ic"
        onClick={() => { if (acik) { sabit.current = false; bekle.current = true; setAcik(false); } else { sabit.current = true; setAcik(true); } }}
      >
        <Arti className="size-4" />
        <span>{acik ? t("Kapat", "Close") : t("Ne yapıyorum", "What I do")}</span>
      </button>
    </div>
  );
}

export function Hero({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const dil = useDil();
  const saat = useSaat(dil);
  const aktif = icerik.roller.filter((r) => r.aktif);
  return (
    <section className="acilis" id="acilis" aria-labelledby="ad">
      <div className="kap acilis-izgara">
        <div className="acilis-yazi">
          <p className="aka">aka Nemy</p>
          <h1 id="ad"><span>Eymen</span> <span>Aktaş</span></h1>
          <p className="giris">
            {t("PaketSoft’un kurucusu, BlankReel’de developer. Web, Android ve makine öğrenmesi; Akts Studio’nun arkasındaki kişi.",
              "Founder of PaketSoft, developer at BlankReel. Web, Android and machine learning; the person behind Akts Studio.")}
          </p>
          <ul className="simdi" aria-label={t("Şu anki roller", "Current roles")}>
            {aktif.map((r) => (
              <li key={r.ad}>
                <a href={r.url} target="_blank" rel="noopener" style={{ "--brand": r.zemin } as React.CSSProperties}>
                  {r.logo && <img src={varlik(r.logo)} alt="" width={22} height={22} />}
                  <b>{r.ad}</b><span>{r.rol}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <FotoKart icerik={icerik} />
      </div>
      <div className="kap">
        <dl className="kunye">
          <div><dt>{t("Konum", "Based in")}</dt><dd>{t("İstanbul", "Istanbul")} <time className="saat">{saat}</time></dd></div>
          <div><dt>{t("Odak", "Focus")}</dt><dd>{t("Web, Android, makine öğrenmesi", "Web, Android, machine learning")}</dd></div>
          <div><dt>{t("Stüdyo", "Studio")}</dt><dd><a href="https://github.com/Akts-Studio" target="_blank" rel="noopener">Akts Studio</a> · <a href="https://akts.tr">{host("https://akts.tr")}</a></dd></div>
          <div>
            <dt>{t("E-posta", "Email")}</dt>
            <dd className="flex items-center gap-1.5">
              <a href="mailto:eymen@akts.tr">eymen@akts.tr</a>
              <CopyButton value="eymen@akts.tr" tone="ghost" size="sm" className="size-7 -my-1 shrink-0" label={t("E-postayı kopyala", "Copy email")} copiedLabel={t("Kopyalandı", "Copied")} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
