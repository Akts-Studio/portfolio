import * as React from "react";
import { useDil, useT, varlik } from "@/lib/site";
import { Github } from "./ikon";

/* Discord profil kartı.
   Sözleşme: GET https://akts.tr/api/discord (30 sn). Yerelde, ?discord=ornek ile ya da
   API hiç yanıt vermezse assets/discord-ornek.json. Hata olursa son iyi veri tutulur.
   Discord görselleri Türkiye gibi Discord engelli ağlarda açılmaz: sayfa CDN'e hiç gitmez,
   tools/dc-gorsel.mjs ile public/assets/dc/'ye indirilmiş kopyayı kullanır; kopyası yoksa görsel çizilmez. */
const DC_PROFIL = "https://discord.com/users/1507392064206278919";
type Aktivite = { tur?: string; ad?: string; detay?: string; durum?: string; buyukResim?: string; kucukResim?: string; baslangic?: number };
type Veri = {
  ok?: boolean; guncellendi?: string; durum?: string; bio?: string; bioEmojiler?: Record<string, string>;
  kullanici?: { id?: string; kullaniciAdi?: string; gorunenAd?: string; avatar?: string; banner?: string; bannerRengi?: string | null; dekorasyon?: string | null };
  ozelDurum?: { metin?: string; emoji?: string } | null; aktiviteler?: Aktivite[];
  spotify?: { sarki?: string; sanatci?: string; album?: string; kapak?: string; baslangic?: number; bitis?: number } | null;
};
const esc = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
// Yalnız https ya da sitenin kendi göreli yolu; javascript:/data: gibi şemalar geçmez.
const guvenliUrl = (u: unknown) => (typeof u === "string" && (/^https:\/\//.test(u) || /^(assets\/|\/)[\w./?=&%-]+$/.test(u)) ? u : "");
const sure = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sn = s % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${p(m)}:${p(sn)}` : `${p(m)}:${p(sn)}`;
};
const BAGLAR = [["akts.tr", "https://akts.tr"], ["blankreel.com", "https://blankreel.com"], ["studytrack.tr", "https://studytrack.tr"], ["eymenaktas", "https://github.com/eymenaktas"]] as const;
const Kure = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 6h-2.9a15.6 15.6 0 00-1.4-3.6A8 8 0 0118.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.3 8.3 0 010-4h3.4a16.5 16.5 0 000 4H4.3zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 015.1 16zM8 8H5.1a8 8 0 014.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 010-4h4.6a14.7 14.7 0 010 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 01-4.3 3.6zm1.7-5.6a16.5 16.5 0 000-4h3.4a8.3 8.3 0 010 4h-3.4z" /></svg>;

export function DiscordKart() {
  const t = useT();
  const dil = useDil();
  const DURUM: Record<string, string> = dil === "en" ? { online: "Online", idle: "Idle", dnd: "Do Not Disturb", offline: "Offline" } : { online: "Çevrimiçi", idle: "Boşta", dnd: "Rahatsız Etmeyin", offline: "Çevrimdışı" };
  const TUR: Record<string, string> = dil === "en" ? { oynuyor: "Playing", dinliyor: "Listening", izliyor: "Watching", yayinda: "Streaming", yarisiyor: "Competing" } : { oynuyor: "Oynuyor", dinliyor: "Dinliyor", izliyor: "İzliyor", yayinda: "Yayında", yarisiyor: "Yarışıyor" };
  const [v, setV] = React.useState<Veri | null>(null);
  const [yerel, setYerel] = React.useState<Record<string, string>>({});
  const [simdi, setSimdi] = React.useState(() => Date.now());
  const kaydir = React.useRef(0);

  React.useEffect(() => {
    let son: Veri | null = null, kapali = false;
    const liste = fetch(varlik("assets/dc/liste.json"), { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).then((l) => { if (!kapali) setYerel(l || {}); }).catch(() => {});
    const yerelMi = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === "file:" || new URLSearchParams(location.search).get("discord") === "ornek";
    const ornek = async () => {
      const r = await fetch(varlik("assets/discord-ornek.json"), { cache: "no-store" });
      const o: Veri = await r.json();
      // Örnek veri sabit zaman damgası taşır; süre "şimdi" akıyormuş gibi görünsün diye kaydır.
      kaydir.current = Date.parse(o.guncellendi || "") - Date.now() || 0;
      return o;
    };
    const yokla = async () => {
      try {
        let o: Veri;
        if (yerelMi) o = await ornek();
        else {
          const r = await fetch("https://akts.tr/api/discord", { cache: "no-store" });
          if (!r.ok) throw new Error(String(r.status));
          o = await r.json(); kaydir.current = 0;
          if (!o || o.ok === false) throw new Error("ok:false");
        }
        await liste; son = o; if (!kapali) setV(o);
      } catch {
        // Hiç veri yoksa bir kez örneği dene; o da yoksa kart statik kalır (avatar + Nemy + profil bağlantısı).
        if (!son && !yerelMi) try { await liste; son = await ornek(); if (!kapali) setV(son); } catch { /* statik kalır */ }
      }
    };
    yokla();
    const a = setInterval(() => { if (!document.hidden) yokla(); }, 30000);
    const b = setInterval(() => { if (!document.hidden) setSimdi(Date.now()); }, 1000);
    return () => { kapali = true; clearInterval(a); clearInterval(b); };
  }, []);

  const dcG = (u: unknown) => {
    const s = guvenliUrl(u); if (!s) return "";
    const m = /^https:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\/([^?#]+?)(?:\.(?:gif|png|jpe?g|webp))?(?:[?#].*)?$/i.exec(s);
    if (!m) return /discord(app)?\.(com|net)/i.test(s) ? "" : s;
    return yerel[m[1]] ? varlik("assets/dc/" + yerel[m[1]]) : "";
  };
  const k = v?.kullanici || {};
  const durum = v && DURUM[v.durum || ""] ? v.durum! : "offline";
  const av = dcG(k.avatar) || varlik("assets/profile.webp?v=3");
  const deco = dcG(k.dekorasyon);
  const bn = dcG(k.banner);
  const bannerStil: React.CSSProperties = bn ? { background: `center/cover no-repeat url("${bn}")` } : /^#[0-9a-f]{3,8}$/i.test(k.bannerRengi || "") ? { background: k.bannerRengi! } : {};
  const oz = v?.ozelDurum;
  const ozEmoji = oz ? dcG(oz.emoji) : "";
  const bioHtml = (txt: string, em: Record<string, string>) => esc(txt)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, '<code class="dc-code">$1</code>')
    .replace(/:([\w-]+):/g, (m, ad) => { const s = em[ad] && dcG(em[ad]); return s ? `<img class="dc-emoji" src="${esc(s)}" alt=":${esc(ad)}:" width="22" height="22" loading="lazy">` : em[ad] ? "" : m; });
  const an = simdi + kaydir.current;
  const sp = v?.spotify;
  const profil = k.id && /^\d+$/.test(k.id) ? `https://discord.com/users/${k.id}` : DC_PROFIL;

  return (
    <article className="dc" aria-label={t("Discord profili", "Discord profile")}>
      <div className="dc-banner" style={bannerStil} />
      <div className="dc-bas">
        <div className="dc-av">
          <img src={av} width={80} height={80} loading="lazy" decoding="async" alt={t("Nemy'nin Discord avatarı", "Nemy’s Discord avatar")} />
          {deco && <img className="dc-deco" src={deco} alt="" />}
          <span className="dc-nokta" data-d={durum} title={DURUM[durum]}><i /></span>
        </div>
        {oz && (oz.metin || oz.emoji) && (
          <div className="dc-balon">{ozEmoji ? <img className="dc-emoji" src={ozEmoji} alt="" width={18} height={18} /> : oz.emoji && !/^https?:/.test(oz.emoji) ? oz.emoji : null} {oz.metin}</div>
        )}
      </div>
      <div className="dc-govde">
        <div className="dc-ad">{k.gorunenAd || "Nemy"}</div>
        <div className="dc-kul">{(k.kullaniciAdi || "eymenaktas") + " • he/him"}</div>
        <span className="sr-only" aria-live="polite">{v ? t(`Nemy şu an Discord'da: ${DURUM[durum]}`, `Nemy on Discord right now: ${DURUM[durum]}`) : ""}</span>
        {v?.bio && <><div className="dc-ayrac" /><div className="dc-h">{t("Hakkımda", "About me")}</div><div className="dc-bio" dangerouslySetInnerHTML={{ __html: bioHtml(v.bio, v.bioEmojiler || {}) }} /></>}
        <div className="dc-ayrac" />
        <div className="dc-h">{t("Bağlantılar", "Connections")}</div>
        <div className="dc-baglar">
          {BAGLAR.map(([a, u]) => <a key={a} className="dc-bag" href={u} target="_blank" rel="noopener"><i>{a === "eymenaktas" ? <Github /> : <Kure />}</i>{a} ↗</a>)}
        </div>
        {(v?.aktiviteler || []).slice(0, 2).map((a, i) => {
          const b = dcG(a.buyukResim), s = dcG(a.kucukResim);
          return (
            <React.Fragment key={i}>
              <div className="dc-ayrac" /><div className="dc-h">{TUR[a.tur || ""] || TUR.oynuyor}</div>
              <div className="dc-akt">
                <div className="dc-resim">{b ? <img src={b} alt="" loading="lazy" /> : <span className="dc-yer" />}{s && <img className="dc-kucuk" src={s} alt="" />}</div>
                <div className="dc-meta"><b>{a.ad}</b>{a.detay && <span>{a.detay}</span>}{a.durum && <span>{a.durum}</span>}{a.baslangic ? <span className="dc-gecen">{sure(an - +a.baslangic)} {t("geçti", "elapsed")}</span> : null}</div>
              </div>
            </React.Fragment>
          );
        })}
        {sp && sp.sarki && (() => {
          const kp = guvenliUrl(sp.kapak);
          const top = sp.baslangic && sp.bitis ? sp.bitis - sp.baslangic : 0;
          const gec = top ? Math.min(top, Math.max(0, an - sp.baslangic!)) : 0;
          return (
            <>
              <div className="dc-ayrac" /><div className="dc-h">{t("Spotify'da dinliyor", "Listening on Spotify")}</div>
              <div className="dc-akt">
                <div className="dc-resim">{kp ? <img src={kp} alt="" loading="lazy" /> : <span className="dc-yer" />}</div>
                <div className="dc-meta"><b>{sp.sarki}</b><span>{sp.sanatci}</span>{sp.album && <span>{t(`${sp.album} albümünde`, `on ${sp.album}`)}</span>}</div>
              </div>
              {top > 0 && <><div className="dc-cubuk"><i style={{ width: `${((gec / top) * 100).toFixed(2)}%` }} /></div><div className="dc-zaman"><span>{sure(gec)}</span><span>{sure(top)}</span></div></>}
            </>
          );
        })()}
        <a className="dc-btn" href={profil} target="_blank" rel="noopener">{t("Discord’da gör", "View on Discord")}</a>
      </div>
    </article>
  );
}
