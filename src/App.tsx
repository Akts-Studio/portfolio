import * as React from "react";
import { BECERILER, CALISMALAR, DENEYIM, PROJELER, UYGULAMALAR, type Calisma, type Dil } from "@/data";
import { DilBag, dilKaydet, ilkDil, useT, varlik } from "@/lib/site";
import { Alt, Masaustu, Ok, Telefon, Ust } from "@/components/parca";

const BASLIK = {
  tr: ["Eymen Aktaş · Web, Android ve makine öğrenmesi", "Eymen Aktaş (aka Nemy). PaketSoft'un kurucusu, BlankReel'de developer. Yayındaki e-ticaret, uygulama, oyun ve makine öğrenmesi işleri."],
  en: ["Eymen Aktaş · Web, Android and machine learning", "Eymen Aktaş (aka Nemy). Founder of PaketSoft, developer at BlankReel. Live work in e-commerce, apps, games and machine learning."],
};

function Acilis() {
  const t = useT();
  return (
    <section className="acilis kap" aria-labelledby="ad">
      <h1 id="ad">Eymen Aktaş</h1>
      <img className="portre" src={varlik("assets/profile.jpg")} width={512} height={512} alt={t("Eymen’in logosu: turuncu zeminde Snoopy", "Eymen’s logo: Snoopy on orange")} fetchPriority="high" />
      <div className="giris-yazi">
        <p>{t("PaketSoft’un kurucusuyum, BlankReel’de developer’ım. Online mağaza, mobil uygulama ve oyun geliştiriyor, kendi makine öğrenmesi modellerimi eğitiyorum.",
          "I’m the founder of PaketSoft and a developer at BlankReel. I build online stores, mobile apps and games, and train my own machine learning models.")}</p>
        <p className="acilis-dugme">
          <a className="dugme" href="mailto:eymen@akts.tr">{t("Birlikte çalışalım", "Work with me")}</a>
          <a className="dugme sade" href="https://github.com/eymenaktas">GitHub</a>
        </p>
      </div>
    </section>
  );
}

function Is({ c }: { c: Calisma }) {
  const t = useT();
  return (
    <article className="is" id={c.id}>
      <a className={`cekim ${c.id}`} href={c.url} tabIndex={-1} aria-hidden>
        <Masaustu ad={c.id} />
        {c.tel && <Telefon ad={c.id + "-tel"} />}
      </a>
      <div className="is-yazi">
        <div>
          <h3>{c.ad}</h3>
          <p className="rol">{t(...c.rol)}</p>
        </div>
        <div>
          <p className="ozet">{t(...c.ozet)}</p>
          <ul>{c.madde.map((m) => <li key={m[0]}>{t(...m)}</li>)}</ul>
          <a className="git" href={c.url}>{c.alan}<Ok /></a>
        </div>
      </div>
    </article>
  );
}

function Isler() {
  const t = useT();
  return (
    <section id="isler" className="kap bolum" aria-labelledby="isler-b">
      <h2 id="isler-b">{t("Seçilmiş işler", "Selected work")}</h2>
      <div className="isler">{CALISMALAR.map((c) => <Is c={c} key={c.id} />)}</div>
    </section>
  );
}

function Uygulamalar() {
  const t = useT();
  return (
    <section className="kap bolum" aria-labelledby="uyg-b">
      <h2 id="uyg-b">{t("Mobil uygulamalar", "Mobile apps")}</h2>
      <ul className="uyg">
        {UYGULAMALAR.map((u) => (
          <li key={u.id} id={u.id}>
            <a href={u.url}>
              <span className={`cekim ${u.id}`}><Telefon ad={u.id} /></span>
              <h3>{u.ad}</h3>
              <p>{t(...u.d)}</p>
              <span className="git">{u.alan}<Ok /></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Projeler() {
  const t = useT();
  return (
    <section className="kap bolum" aria-labelledby="prj-b">
      <h2 id="prj-b">{t("Modeller, araçlar, açık kaynak", "Models, tools, open source")}</h2>
      <ul className="liste">
        {PROJELER.map((p) => (
          <li key={p.url}>
            <a href={p.url}>
              <h3>{t(...p.ad)}</h3>
              <p>{t(...p.d)}</p>
              <span className="tur">{p.olcu ? t(...p.olcu) : t(...p.tur)}</span>
              <Ok />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Hakkinda() {
  const t = useT();
  return (
    <section className="kap bolum hakkinda" id="hakkinda" aria-labelledby="hk-b">
      <h2 id="hk-b">{t("Hakkımda", "About")}</h2>
      <div className="hk-yazi">
        <p>{t("Zamanımın çoğu PaketSoft’ta geçiyor: işletmelerin kendi mağazasını açtığı altyapıyı kurdum ve geliştiriyorum. Yanında BlankReel’de, kodla video üreten API’nin developer’ıyım.",
          "Most of my time goes into PaketSoft: I built the platform businesses use to open their own store, and I keep developing it. Alongside that I’m a developer at BlankReel, on the API that makes video with code.")}</p>
        <p>{t("Kod yazmaya Minecraft’ta başladım. TrPrac’ı kurup yönettim, wrus.net’in developer ekibinde eklenti yazdım. Bir işin yalnız kod kısmında değil, insan ve organizasyon kısmında da bulunmuş olmak çok şey öğretti.",
          "I started coding in Minecraft. I founded and ran TrPrac, and wrote plugins on wrus.net’s developer team. Being part of the people and organisation side of a project, not just the code, taught me a lot.")}</p>
        <p>{t("Diğer yarım makine öğrenmesi. Bir kavramı anladığımı düşündüğümde onu yalnız NumPy ile yeniden yazıyor, sonra PyTorch ile kurup karşılaştırıyorum.",
          "My other half is machine learning. When I think I’ve understood a concept, I rewrite it with nothing but NumPy, then build it in PyTorch and compare.")}</p>
      </div>
      <div className="deneyim">
        <h3>{t("Deneyim", "Experience")}</h3>
        <ul>
          {DENEYIM.map((d) => (
            <li key={d.ad}><img src={varlik(d.logo)} width={44} height={44} alt="" loading="lazy" /><b>{d.ad}</b><span>{t(...d.rol)}</span><span className="zaman">{d.simdi ? t("Şu an", "Now") : t("Önce", "Earlier")}</span></li>
          ))}
        </ul>
      </div>
      <h3 className="bec-b">{t("Beceriler", "Skills")}</h3>
      <dl className="beceri">
        {BECERILER.map((b) => <div key={b.ad[1]}><dt>{t(...b.ad)}</dt><dd>{b.oge}</dd></div>)}
      </dl>
    </section>
  );
}

function Iletisim() {
  const t = useT();
  const [ok, setOk] = React.useState(false);
  React.useEffect(() => { if (!ok) return; const z = setTimeout(() => setOk(false), 2200); return () => clearTimeout(z); }, [ok]);
  return (
    <section className="iletisim" id="iletisim" aria-labelledby="il-b">
      <div className="kap">
        <h2 id="il-b">{t("Yaptırmak istediğin bir şey varsa yaz.", "If there’s something you want built, write to me.")}</h2>
        <a className="posta" href="mailto:eymen@akts.tr">eymen@akts.tr</a>
        <div className="iletisim-alt">
          <button type="button" className="dugme" onClick={() => navigator.clipboard.writeText("eymen@akts.tr").then(() => setOk(true), () => {})}>
            <span aria-live="polite">{ok ? t("Kopyalandı", "Copied") : t("Adresi kopyala", "Copy address")}</span>
          </button>
          <a href="https://github.com/eymenaktas">GitHub</a>
          <a href="https://discord.com/users/1507392064206278919">Discord</a>
          <a href="https://akts.tr">akts.tr</a>
        </div>
      </div>
    </section>
  );
}

export function App() {
  const [dil, setDilD] = React.useState<Dil>(ilkDil);
  const setDil = React.useCallback((d: Dil) => { dilKaydet(d); setDilD(d); }, []);
  React.useEffect(() => {
    document.title = BASLIK[dil][0];
    document.querySelector('meta[name="description"]')?.setAttribute("content", BASLIK[dil][1]);
  }, [dil]);
  return (
    <DilBag.Provider value={dil}>
      <Ust setDil={setDil} />
      <main id="ana" tabIndex={-1}>
        <Acilis /><Isler /><Uygulamalar /><Projeler /><Hakkinda /><Iletisim />
      </main>
      <Alt />
    </DilBag.Provider>
  );
}
