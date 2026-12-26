import * as React from "react";
import { CALISMALAR, DENEYIM, PROJELER, UYGULAMALAR, type Calisma, type Dil } from "@/data";
import { DilBag, dilKaydet, ilkDil, useT, varlik } from "@/lib/site";
import { Amblem, Anma, Kayit, Marka } from "@/components/kayit";
import { Alt, Baslik, Ok, Telefon, Ust } from "@/components/parca";
import { Dugme } from "@/components/dugme";
import { TEKNOLOJILER } from "@/marka/teknolojiler";
import { Annotation } from "@/registry/akts/annotation/annotation";
import { Marquee, MarqueeItem } from "@/registry/akts/marquee/marquee";
import { useEgim } from "@/lib/hareket";
import { ContourField } from "@/registry/akts/contour-field/contour-field";
import { CopyButton } from "@/registry/akts/copy-button/copy-button";
import { DitherField } from "@/registry/akts/dither-field/dither-field";
import { FocusGrid } from "@/registry/akts/focus-grid/focus-grid";
import { RollText } from "@/registry/akts/roll-text/roll-text";
import { ScrollReveal } from "@/registry/akts/scroll-reveal/scroll-reveal";

const BASLIK = {
  tr: ["Eymen Aktaş · Web, Android ve makine öğrenmesi", "Eymen Aktaş (aka Nemy). PaketSoft'un kurucusu, BlankReel'de developer. Yayındaki e-ticaret, uygulama, oyun ve makine öğrenmesi işleri."],
  en: ["Eymen Aktaş · Web, Android and machine learning", "Eymen Aktaş (aka Nemy). Founder of PaketSoft, developer at BlankReel. Live work in e-commerce, apps, games and machine learning."],
};

const TURUNCU = ["#f1711f"];

function Acilis() {
  const t = useT();
  return (
    <section className="acilis kap" aria-labelledby="ad">
      <DitherField className="zemin-ef" colors={TURUNCU} fade={false} />
      <div className="kim">
        <img src={varlik("assets/profile.jpg")} width={512} height={512} alt={t("Eymen’in logosu: turuncu zeminde Snoopy", "Eymen’s logo: Snoopy on orange")} fetchPriority="high" />
        <h1 id="ad">Eymen Aktaş</h1>
      </div>
      <p className="soz">
        {t("Online mağaza, mobil uygulama ve makine öğrenmesi modelleri geliştiriyorum.", "I build online stores, mobile apps and machine learning models.")}{" "}
        <span>
          {t("", "Founder of ")}<Anma id="paketsoft" ad="PaketSoft" href="https://paketsoft.com" />{t("’un kurucusuyum, ", ", developer at ")}
          <Anma id="blankreel" ad="BlankReel" href="https://blankreel.com" />{t("’de developer’ım.", ".")}
        </span>
      </p>
      <div className="acilis-dugme">
        <Annotation className="not" side="bottom" curve="arc" flip note={t("bir fikrin varsa buradan yaz!", "got an idea? write me here!")}>
          <Dugme href="mailto:eymen@akts.tr">{t("Birlikte çalışalım", "Work with me")}</Dugme>
        </Annotation>
        <Dugme href="https://github.com/eymenaktas" tone="outline">GitHub</Dugme>
      </div>
    </section>
  );
}

function Is({ c }: { c: Calisma }) {
  const t = useT();
  return (
    <article className="is">
      <div className="yuzey"><Kayit ad={c.id} etiket={t(`${c.ad} sitesinin kaydı`, `Recording of the ${c.ad} site`)} /></div>
      <div className="is-yazi">
        <h3><Marka id={c.id} ad={c.ad} /></h3>
        <div>
          <p className="ozet">{t(...c.ozet)}</p>
          <ul>{c.madde.map((m) => <li key={m[0]}>{t(...m)}</li>)}</ul>
        </div>
        <div className="is-son">
          <p>{t(...c.rol)}</p>
          <a className="git" href={c.url}>{c.alan}<Ok /></a>
        </div>
      </div>
    </article>
  );
}

function Isler() {
  const t = useT();
  return (
    <section id="isler" className="kap" aria-labelledby="isler-b">
      <h2 id="isler-b" className="sr-only">{t("Seçilmiş işler", "Selected work")}</h2>
      {CALISMALAR.map((c) => <Is c={c} key={c.id} />)}
    </section>
  );
}

function EgikTelefon({ id }: { id: string }) {
  const egim = useEgim<HTMLSpanElement>();
  return <span className="yuzey" ref={egim}><Telefon ad={id} /></span>;
}

function Uygulamalar() {
  const t = useT();
  return (
    <section className="kap bolum" aria-labelledby="uyg-b">
      <Baslik id="uyg-b">{t("Mobil uygulamalar", "Mobile apps")}</Baslik>
      <FocusGrid className="uyg" effect="dim" lift={false}>
        {UYGULAMALAR.map((u) => (
          <a href={u.url} key={u.id} id={u.id}>
            <EgikTelefon id={u.id} />
            <h3><img src={varlik(`assets/logo/${u.id}.${u.id === "studytrack" ? "webp" : "svg"}`)} width={32} height={32} alt="" loading="lazy" />{u.ad}</h3>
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
              <img src={varlik(`assets/logo/${p.logo}`)} width={40} height={40} alt="" loading="lazy" />
              <div><h3>{t(...p.ad)}</h3><p>{t(...p.d)}</p></div>
              <span className="tur">{p.olcu ? t(...p.olcu) : t(...p.tur)}</span>
              <Ok />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Her satır ekrana girdikçe çizgi oraya iner ve logo yerine oturur; imleçle öteki satırlar geri çekilir. */
function Deneyim() {
  const t = useT();
  return (
    <section className="kap bolum" aria-labelledby="dn-b">
      <Baslik id="dn-b">{t("Deneyim", "Experience")}</Baslik>
      <ol className="deneyim">
        {DENEYIM.map((d) => <DeneyimSatiri d={d} key={d.ad} />)}
      </ol>
    </section>
  );
}
function DeneyimSatiri({ d }: { d: (typeof DENEYIM)[number] }) {
  const t = useT(), egim = useEgim<HTMLLIElement>();
  return (
    <li ref={egim}>
      <span className="karo" aria-hidden><Amblem id={d.id} /></span>
      <h3>{d.ad}</h3>
      <p>{t(...d.rol)}</p>
      <span className={d.simdi ? "zaman simdi" : "zaman"}>{d.simdi ? t("Şu an", "Now") : t("Önce", "Earlier")}</span>
    </li>
  );
}

function Hakkinda() {
  const t = useT();
  return (
    <section className="kap bolum hakkinda" id="hakkinda" aria-labelledby="hk-b">
      <Baslik id="hk-b">{t("Hakkımda", "About")}</Baslik>
      <ScrollReveal className="hk-ilk" pace="fast">{t("Zamanımın çoğu PaketSoft’ta geçiyor: işletmelerin kendi mağazasını açtığı altyapıyı kurdum ve geliştiriyorum. Yanında BlankReel’de, kodla video üreten API’nin developer’ıyım.",
          "Most of my time goes into PaketSoft: I built the platform businesses use to open their own store, and I keep developing it. Alongside that I’m a developer at BlankReel, on the API that makes video with code.")}</ScrollReveal>
      <div className="hk-yazi">
        <p>{t("Kod yazmaya Minecraft’ta başladım. TrPrac’ın owner’ıydım, wrus.net’in developer ekibindeydim. Bir işin yalnız kod kısmında değil, insan ve organizasyon kısmında da bulunmuş olmak çok şey öğretti.",
          "I started coding in Minecraft. I was the owner of TrPrac and part of wrus.net’s developer team. Being part of the people and organisation side of a project, not just the code, taught me a lot.")}</p>
        <p>{t("Diğer yarım makine öğrenmesi. Bir kavramı anladığımı düşündüğümde onu yalnız NumPy ile yeniden yazıyor, sonra PyTorch ile kurup karşılaştırıyorum.",
          "My other half is machine learning. When I think I’ve understood a concept, I rewrite it with nothing but NumPy, then build it in PyTorch and compare.")}</p>
      </div>
    </section>
  );
}

/** İki sıra, ters yönde akar; üstüne gelince yavaşlar ve ötekiler söner. Azaltılmış harekette düz dizilir. */
function Teknolojiler() {
  const t = useT();
  return (
    <section className="tekno" aria-labelledby="tk-b">
      <h2 id="tk-b" className="kap">{t("Kullandığım teknolojiler", "What I build with")}</h2>
      {TEKNOLOJILER.map((sira, i) => (
        <Marquee key={i} direction={i ? "right" : "left"} duration={i ? 64 : 56} pause="slow" effect="dim" gap="14px" repeat={3} item="logo">
          {sira.map((x) => <MarqueeItem key={x.ad} className="tk" icon={<svg viewBox="0 0 24 24" aria-hidden><path fill={x.renk} d={x.d} /></svg>} label={x.ad} />)}
        </Marquee>
      ))}
    </section>
  );
}

/** Sayfa perde gibi yukarı kalkar, iletişim altından çıkar (akts UI curtain-footer deseni, sayfanın kendi kaydırmasıyla). */
function Perde({ children }: { children: React.ReactNode }) {
  const isaret = React.useRef<HTMLDivElement>(null);
  const [yakin, setYakin] = React.useState(false);
  React.useEffect(() => {
    const g = new IntersectionObserver(([e]) => setYakin(e.isIntersecting), { rootMargin: "200px 0px" });
    g.observe(isaret.current!);
    return () => g.disconnect();
  }, []);
  return (
    <>
      <div id="iletisim" ref={isaret} />
      {/* Klavyeyle gelinen bağlantı sayfanın altında kalmasın. */}
      <div className="perde" onFocus={(e) => { if (e.target.matches(":focus-visible")) scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }); }}>
        {yakin && <ContourField className="cizgiler" terrain="tide" density="fine" />}
        {children}
      </div>
    </>
  );
}

function Iletisim() {
  const t = useT();
  return (
    <section className="iletisim" aria-labelledby="il-b">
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

const Oneri = React.lazy(() => import("@/components/oneri"));
const EK = new URLSearchParams(location.search).has("ek");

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
      {EK && <React.Suspense><Oneri /></React.Suspense>}
      <div className="sayfa">
        <main id="ana" tabIndex={-1}>
          <Acilis /><Isler /><Uygulamalar /><Projeler /><Deneyim /><Hakkinda /><Teknolojiler />
        </main>
        <Perde><Iletisim /><Alt /></Perde>
      </div>
    </DilBag.Provider>
  );
}
