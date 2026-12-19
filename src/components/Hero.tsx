import * as React from "react";
import { AuroraBackground } from "@/registry/akts/aurora-background/aurora-background";
import { LiquidGlass } from "@/registry/akts/liquid-glass/liquid-glass";
import { TextAnimate } from "@/registry/akts/text-animate/text-animate";
import { CopyButton } from "@/registry/akts/copy-button/copy-button";
import type { Icerik } from "@/data";
import { host, useDil, useSaat, useT, varlik } from "@/lib/site";

/**
 * Sayfanın tek "anı": dev ad, arkasında sakin bir aurora, önünde gerçek kırılmalı bir cam kart.
 * Kart ince imleçte sürüklenir; altından geçen harfler camın kenarında bükülür. Çift tıklayınca yerine döner.
 * Dokunmatikte sabit durur ki sayfa kaydırması bozulmasın.
 */
function CamKimlik({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const dil = useDil();
  const saat = useSaat(dil);
  const ref = React.useRef<HTMLDivElement>(null);
  const [ince, setInce] = React.useState(false);
  const [suruk, setSuruk] = React.useState(false);
  const [oynadi, setOynadi] = React.useState(false);
  const konum = React.useRef({ x: 0, y: 0 });
  const bas = React.useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  React.useEffect(() => { setInce(matchMedia("(hover: hover) and (pointer: fine)").matches); }, []);

  const uygula = (x: number, y: number) => {
    konum.current = { x, y };
    ref.current?.style.setProperty("--kx", `${x}px`);
    ref.current?.style.setProperty("--ky", `${y}px`);
  };
  const aktif = icerik.roller.find((r) => r.aktif);

  return (
    <div
      ref={ref}
      className="kimlik-yer"
      data-suruk={suruk || undefined}
      data-ince={ince || undefined}
      onPointerDown={(e) => {
        if (!ince || e.button !== 0 || (e.target as HTMLElement).closest("a,button")) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        bas.current = { x: e.clientX, y: e.clientY, ox: konum.current.x, oy: konum.current.y };
        setSuruk(true);
      }}
      onPointerMove={(e) => {
        const b = bas.current;
        if (!b) return;
        const sahne = ref.current?.closest(".sahne")?.getBoundingClientRect();
        const kart = ref.current?.getBoundingClientRect();
        let x = b.ox + e.clientX - b.x, y = b.oy + e.clientY - b.y;
        if (sahne && kart) {
          // Kart sahnenin içinde kalsın
          const sol = kart.left + (x - konum.current.x), ust = kart.top + (y - konum.current.y);
          if (sol < sahne.left + 8) x += sahne.left + 8 - sol;
          if (sol + kart.width > sahne.right - 8) x -= sol + kart.width - (sahne.right - 8);
          if (ust < sahne.top + 80) y += sahne.top + 80 - ust;
          if (ust + kart.height > sahne.bottom - 8) y -= ust + kart.height - (sahne.bottom - 8);
        }
        uygula(x, y);
        if (!oynadi && Math.hypot(x - b.ox, y - b.oy) > 6) setOynadi(true);
      }}
      onPointerUp={() => { bas.current = null; setSuruk(false); }}
      onPointerCancel={() => { bas.current = null; setSuruk(false); }}
      onDoubleClick={() => { uygula(0, 0); setOynadi(false); }}
    >
      <LiquidGlass className="kimlik" bezel={24} refraction={30} ior={1.6} dispersion={0.5} frost={2.5} specular={0.85}>
        <div className="kimlik-ic">
          <div className="kimlik-ust">
            <img src={varlik("assets/profile.webp?v=3")} alt="" width={52} height={52} decoding="async" />
            <div className="min-w-0">
              <b>Eymen Aktaş</b>
              <span>aka Nemy</span>
            </div>
            <span className="kimlik-saat"><i aria-hidden />{saat}</span>
          </div>
          <dl className="kimlik-satir">
            <div><dt>{t("Şu an", "Now")}</dt><dd>{aktif ? `${aktif.ad} · ${aktif.rol}` : "Akts Studio"}</dd></div>
            <div><dt>{t("Yer", "Based")}</dt><dd>{t("İstanbul, Türkiye", "Istanbul, Türkiye")}</dd></div>
          </dl>
          {ince && <span className="kimlik-ipucu" aria-hidden>{oynadi ? t("Çift tıkla, yerine dönsün", "Double-click to put it back") : t("Sürükle: cam, altındaki harfleri büker", "Drag me: the glass bends the letters below")}</span>}
        </div>
      </LiquidGlass>
    </div>
  );
}

export function Hero({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const dil = useDil();
  const saat = useSaat(dil);
  const aktif = icerik.roller.filter((r) => r.aktif);
  return (
    <section className="sahne" id="acilis" aria-labelledby="ad">
      <AuroraBackground className="sahne-arka" motion="drift" intensity="subtle" aria-hidden />
      <div className="kap sahne-ic">
        <p className="aka"><span>aka Nemy</span><span aria-hidden>/</span><span>{t("İstanbul", "Istanbul")}</span></p>
        <h1 id="ad" className="dev-ad"><span>Eymen</span> <span>Aktaş</span></h1>
        <CamKimlik icerik={icerik} />
        <div className="sahne-alt">
          <TextAnimate
            key={dil}
            as="p"
            className="giris"
            effect="blur"
            by="word"
            stagger={26}
            text={t("PaketSoft’u kurdum, BlankReel’de kod yazıyorum. Web, Android ve makine öğrenmesi; sunucudan ekrana kadar hepsini kendim kuruyorum.",
              "I founded PaketSoft and write code at BlankReel. Web, Android and machine learning; from the server to the screen, I build it myself.")}
          />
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
