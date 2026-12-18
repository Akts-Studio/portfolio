import * as React from "react";
import type { Canli } from "@/data";
import { host, varlik } from "@/lib/site";
import { Kilit } from "./ikon";

const Sinyal = () => <svg viewBox="0 0 16 12"><path d="M15 1v10h-2.4V1zM11 4v7H8.6V4zM7 6.5V11H4.6V6.5zM3 9v2H.6V9z" /></svg>;
const Wifi = () => <svg viewBox="0 0 16 12"><path d="M8 11.5 .6 4.1a10.5 10.5 0 0 1 14.8 0z" /></svg>;
const Pil = () => <svg viewBox="0 0 10 16"><path d="M3 0h4v1.5h1.5c.8 0 1.5.7 1.5 1.5v11.5c0 .8-.7 1.5-1.5 1.5h-7C.7 16 0 15.3 0 14.5V3c0-.8.7-1.5 1.5-1.5H3z" /></svg>;

/** Android telefon (Pixel oranları). Ekran görüntüsünde durum çubuğu yoksa üst rengini alan bir çubuk eklenir. */
export function Android({ shot, durum }: { shot: string; durum?: [string, string] }) {
  return (
    <div className="andr" data-durum={durum ? "" : undefined} style={durum ? ({ "--ust": durum[0], "--dy": durum[1] } as React.CSSProperties) : undefined}>
      <div className="andr-ekran">
        {durum && <div className="andr-durum"><span>9:41</span><span><Wifi /><Sinyal /><Pil /></span></div>}
        <img src={varlik(shot)} alt="" loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

/** WebGL yokken (ya da 3D yüklenene kadar) kartta duran düz cihazlar: dizüstü, telefon, kod kartı. */
export function DuzCihaz({ c }: { c: Canli }) {
  return (
    <div className="cihazlar">
      <div className="laptop">
        <div className="kapak">
          <span className="kamera" />
          <div className="ekran">
            <div className="tarayici"><i /><i /><i /><span><Kilit />{host(c.url)}</span></div>
            <div className={c.kayar ? "ekran-ic kayar" : "ekran-ic"}><img src={varlik(c.ekran)} alt="" loading="lazy" decoding="async" /></div>
          </div>
        </div>
        <div className="govde" />
      </div>
      {c.tel && <div className="telefon"><Android shot={c.tel} /></div>}
      {c.kod && <pre className="kod" dangerouslySetInnerHTML={{ __html: c.kod }} />}
      <div className="golge" />
    </div>
  );
}
