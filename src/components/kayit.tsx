import * as React from "react";
import { createPortal } from "react-dom";
import { useEgim, useIzle } from "@/lib/hareket";
import { useT, varlik } from "@/lib/site";

/** Sitenin sessiz kaydı. Yalnız ekrandayken indirilir ve oynar; hareket azaltılmışsa ilk kare kalır. */
export function Kayit({ ad, etiket }: { ad: string; etiket: string }) {
  const t = useT(), v = React.useRef<HTMLVideoElement>(null), elle = React.useRef(false);
  const [oynuyor, setOynuyor] = React.useState(false);
  const egim = useEgim<HTMLDivElement>();
  React.useEffect(() => {
    const el = v.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) elle.current = true;
    const g = new IntersectionObserver(([e]) => { if (!e.isIntersecting) el.pause(); else if (!elle.current) el.play().catch(() => {}); }, { threshold: .35 });
    g.observe(el);
    return () => g.disconnect();
  }, []);
  const cevir = () => { const el = v.current!; elle.current = !el.paused; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  return (
    <div className="kayit" ref={egim}>
      <video ref={v} src={varlik(`assets/kayit/${ad}.mp4`)} poster={varlik(`assets/kayit/${ad}.webp`)} width={1280} height={800} muted loop playsInline preload="none"
        aria-label={etiket} onPlay={() => setOynuyor(true)} onPause={() => setOynuyor(false)} />
      <button type="button" onClick={cevir} aria-label={oynuyor ? t("Kaydı durdur", "Pause recording") : t("Kaydı oynat", "Play recording")}>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>{oynuyor ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.8v10.4L13 8z" />}</svg>
      </button>
    </div>
  );
}

/** Cümlenin içindeki marka: üstüne gelince sitesinin küçük kaydı imleci izler. Dokunmatikte düz bağlantıdır. */
export function Anma({ id, ad, href }: { id: string; ad: string; href: string }) {
  const [acik, setAcik] = React.useState(false);
  const { ref, basla } = useIzle(acik);
  return (
    <>
      <a className="anma" href={href} onPointerEnter={(e) => { if (e.pointerType === "mouse") { basla(e); setAcik(true); } }} onPointerLeave={() => setAcik(false)}>
        <img src={varlik(`assets/logo/${id}.svg`)} alt="" />{ad}
      </a>
      {createPortal(<div className="izleyen" ref={ref} data-acik={acik || undefined} aria-hidden><div>{acik && <video src={varlik(`assets/kayit/${id}.mp4`)} poster={varlik(`assets/kayit/${id}.webp`)} muted loop autoPlay playsInline />}</div></div>, document.body)}
    </>
  );
}

/** Markanın kendi logosu. Avantaj Depo'nun koyu gövdesi koyu temada kaybolmasın diye beyaz dış çizgili sürümü var. */
export function Marka({ id, ad }: { id: string; ad: string }) {
  if (id === "avantaj") return (
    <span className="marka" role="img" aria-label={ad}>
      <img className="acikta" src={varlik("assets/marka/avantaj.webp")} alt="" /><img className="koyuda" src={varlik("assets/marka/avantaj-koyu.webp")} alt="" />
    </span>
  );
  return <span className={`marka ${id}`} role="img" aria-label={ad} dangerouslySetInnerHTML={{ __html: YAZI[id] }} />;
}
import paketsoft from "@/marka/paketsoft.svg?raw";
import blankreel from "@/marka/blankreel.svg?raw";
const YAZI: Record<string, string> = { paketsoft, blankreel };

/** Yalnız amblem; Deneyim karoları için. */
export const Amblem = ({ id }: { id: string }) =>
  id === "blankreel"
    ? <svg viewBox="0 0 249 220" fill="currentColor" fillRule="evenodd"><path d={/scale\([^)]*\)" d="([^"]+)"/.exec(blankreel)![1]} /></svg>
    : <img src={varlik(id === "paketsoft" ? "assets/logo/paketsoft.svg" : `assets/marka/${id}.webp`)} alt="" />;
