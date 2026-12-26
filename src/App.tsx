import * as React from "react";
import { BECERILER, CALISMALAR, DENEYIM, PROJELER, UYGULAMALAR, type Calisma, type Dil } from "@/data";
import { DilBag, dilKaydet, ilkDil, useT, varlik } from "@/lib/site";
import { Alt, Baslik, Masaustu, Ok, Telefon, Ust } from "@/components/parca";
import { Button } from "@/registry/akts/button/button";
import { CopyButton } from "@/registry/akts/copy-button/copy-button";
import { FocusGrid } from "@/registry/akts/focus-grid/focus-grid";
import { RollText } from "@/registry/akts/roll-text/roll-text";
import { ScrollReveal } from "@/registry/akts/scroll-reveal/scroll-reveal";
import { TextAnimate } from "@/registry/akts/text-animate/text-animate";
import { Timeline } from "@/registry/akts/timeline/timeline";

const BASLIK = {
  tr: ["Eymen Aktaş · Web, Android ve makine öğrenmesi", "Eymen Aktaş (aka Nemy). PaketSoft'un kurucusu, BlankReel'de developer. Yayındaki e-ticaret, uygulama, oyun ve makine öğrenmesi işleri."],
  en: ["Eymen Aktaş · Web, Android and machine learning", "Eymen Aktaş (aka Nemy). Founder of PaketSoft, developer at BlankReel. Live work in e-commerce, apps, games and machine learning."],
};

function Acilis() {
  const t = useT();
  return (
    <section className="acilis kap" aria-labelledby="ad">
      <TextAnimate as="h1" id="ad" text="Eymen Aktaş" effect="rise" by="letter" stagger={34} inView={false} />
      <img className="portre" src={varlik("assets/profile.jpg")} width={512} height={512} alt={t("Eymen’in logosu: turuncu zeminde Snoopy", "Eymen’s logo: Snoopy on orange")} fetchPriority="high" />
      <div className="giris-yazi">
        <p>{t("PaketSoft’un kurucusuyum, BlankReel’de developer’ım. Online mağaza, mobil uygulama ve oyun geliştiriyor, kendi makine öğrenmesi modellerimi eğitiyorum.",
          "I’m the founder of PaketSoft and a developer at BlankReel. I build online stores, mobile apps and games, and train my own machine learning models.")}</p>
        <p className="acilis-dugme">
          <Button asChild size="lg"><a href="mailto:eymen@akts.tr">{t("Birlikte çalışalım", "Work with me")}</a></Button>
          <Button asChild size="lg" tone="outline"><a href="https://github.com/eymenaktas">GitHub</a></Button>
        </p>
      </div>
    </section>
  );
}

/** Bir iş, bir ekran. Büyük ekranda sahneler üst üste kayar; altta kalan geri çekilir (index.css, "Sahneler"). */
function Sahne({ c, sira }: { c: Calisma; sira: number }) {
  const t = useT();
  // Klavyeyle altta kalmış bir sahneye dönülürse sayfa o sahnenin yerine gider.
  const odak = (e: React.FocusEvent<HTMLElement>) => {
    if (!e.target.matches(":focus-visible")) return;
    const ust = e.currentTarget.parentElement!, sabit = getComputedStyle(e.currentTarget).position === "sticky";
    if (sabit) window.scrollTo({ top: ust.getBoundingClientRect().top + scrollY + sira * e.currentTarget.offsetHeight });
  };
  return (
    <article className={`sahne ${c.id}`} onFocus={odak} style={{ "--ad": `--s${sira}`, "--ust": `--s${sira + 1}` } as React.CSSProperties}>
      <div className="sahne-ic">
        <div className="sahne-yazi">
          <h3>{c.ad}</h3>
          <p className="rol">{t(...c.rol)}</p>
          <p className="ozet">{t(...c.ozet)}</p>
          <ul>{c.madde.map((m) => <li key={m[0]}>{t(...m)}</li>)}</ul>
          <Button asChild size="lg"><a href={c.url}>{c.alan}<Ok /></a></Button>
        </div>
        <div className="sahne-ekran" aria-hidden>
          <Masaustu ad={c.id} />
          {c.tel && <Telefon ad={c.id + "-tel"} />}
        </div>
      </div>
    </article>
  );
}

function Isler() {
  const t = useT();
  return (
    <section id="isler" aria-labelledby="isler-b">
      <h2 id="isler-b" className="sr-only">{t("Seçilmiş işler", "Selected work")}</h2>
      <div className="sahneler">{CALISMALAR.map((c, i) => <Sahne c={c} sira={i} key={c.id} />)}</div>
    </section>
  );
}

function Uygulamalar() {
  const t = useT();
  return (
    <section className="kap bolum" aria-labelledby="uyg-b">
      <Baslik id="uyg-b">{t("Mobil uygulamalar", "Mobile apps")}</Baslik>
      <FocusGrid className="uyg" effect="dim" lift={false}>
        {UYGULAMALAR.map((u) => (
          <a href={u.url} key={u.id} id={u.id}>
            <span className={`cekim ${u.id}`}><Telefon ad={u.id} /></span>
            <h3>{u.ad}</h3>
            <p>{t(...u.d)}</p>
            <span className="git">{u.alan}<Ok /></span>
          </a>
        ))}
      </FocusGrid>
    </section>
  );
}

function Projeler() {
  const t = useT();
  // Satırın arkasındaki iz, imleci ya da klavye odağını satırdan satıra kayarak izler.
  const [iz, setIz] = React.useState<{ y: number; h: number; on: boolean; ilk: boolean }>({ y: 0, h: 0, on: false, ilk: true });
  const git = (e: React.SyntheticEvent<HTMLElement>) => {
    const li = e.currentTarget;
    setIz((o) => ({ y: li.offsetTop, h: li.offsetHeight, on: true, ilk: !o.on }));
  };
  const birak = () => setIz((o) => ({ ...o, on: false }));
  return (
    <section className="kap bolum" aria-labelledby="prj-b">
      <Baslik id="prj-b">{t("Modeller, araçlar, açık kaynak", "Models, tools, open source")}</Baslik>
      <ul className="liste" onPointerLeave={birak} onBlur={birak}>
        <li aria-hidden role="presentation" className="iz" data-on={iz.on || undefined} data-ilk={iz.ilk || undefined} style={{ translate: `0 ${iz.y}px`, height: iz.h }} />
        {PROJELER.map((p) => (
          <li key={p.url} onPointerEnter={(e) => e.pointerType === "mouse" && git(e)} onFocus={git}>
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
      <Baslik id="hk-b">{t("Hakkımda", "About")}</Baslik>
      <ScrollReveal className="hk-ilk">{t("Zamanımın çoğu PaketSoft’ta geçiyor: işletmelerin kendi mağazasını açtığı altyapıyı kurdum ve geliştiriyorum. Yanında BlankReel’de, kodla video üreten API’nin developer’ıyım.",
          "Most of my time goes into PaketSoft: I built the platform businesses use to open their own store, and I keep developing it. Alongside that I’m a developer at BlankReel, on the API that makes video with code.")}</ScrollReveal>
      <div className="hk-yazi">
        <p>{t("Kod yazmaya Minecraft’ta başladım. TrPrac’ı kurup yönettim, wrus.net’in developer ekibinde eklenti yazdım. Bir işin yalnız kod kısmında değil, insan ve organizasyon kısmında da bulunmuş olmak çok şey öğretti.",
          "I started coding in Minecraft. I founded and ran TrPrac, and wrote plugins on wrus.net’s developer team. Being part of the people and organisation side of a project, not just the code, taught me a lot.")}</p>
        <p>{t("Diğer yarım makine öğrenmesi. Bir kavramı anladığımı düşündüğümde onu yalnız NumPy ile yeniden yazıyor, sonra PyTorch ile kurup karşılaştırıyorum.",
          "My other half is machine learning. When I think I’ve understood a concept, I rewrite it with nothing but NumPy, then build it in PyTorch and compare.")}</p>
      </div>
      <div className="deneyim">
        <h3>{t("Deneyim", "Experience")}</h3>
        <Timeline effect="draw" items={DENEYIM.map((d) => ({
          title: d.ad, description: t(...d.rol), time: d.simdi ? t("Şu an", "Now") : t("Önce", "Earlier"),
          status: d.simdi ? "current" as const : "done" as const,
          icon: <img src={varlik(d.logo)} width={34} height={34} alt="" loading="lazy" />,
        }))} />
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
  return (
    <section className="iletisim" id="iletisim" aria-labelledby="il-b">
      <div className="iletisim-zemin" aria-hidden />
      <div className="kap">
        <Baslik id="il-b">{t("Yaptırmak istediğin bir şey varsa yaz.", "If there’s something you want built, write to me.")}</Baslik>
        <RollText className="posta" href="mailto:eymen@akts.tr" text="eymen@akts.tr" />
        <div className="iletisim-alt">
          <CopyButton value="eymen@akts.tr" variant="label" size="lg" tone="solid" effect="morph" label={t("Adresi kopyala", "Copy address")} copiedLabel={t("Kopyalandı", "Copied")} />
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
  // Sayfa tarayıcıda çizildiği için /#iletisim gibi adresler ilk yüklemede bölümü bulamaz.
  React.useEffect(() => { if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }); }, []);
  return (
    <DilBag.Provider value={dil}>
      <Ust setDil={setDil} />
      <main id="ana" tabIndex={-1}>
        <div>{/* Açılış yalnız işler üstünden geçerken yapışık kalır. */}<Acilis /><Isler /></div><Uygulamalar /><Projeler /><Hakkinda /><Iletisim />
      </main>
      <Alt />
    </DilBag.Provider>
  );
}
