import * as React from "react";
import { Badge } from "@/registry/akts/badge/badge";
import { Button } from "@/registry/akts/button/button";
import { CANLI, type Icerik } from "@/data";
import { azalt, host, iki, useT, varlik } from "@/lib/site";
import { BolumBasi } from "./Bolum";
import { DuzCihaz } from "./Cihaz";
import { Ok, Surukle } from "./ikon";

const sinirla = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Deste: her iş ekran boyu bir kart; kaydırdıkça sıradaki alttan gelip öncekinin
 * üstüne biner, öndeki geri çekilip kararır. İki three.js tuvali (uc.js) sırayla
 * kartlara dağılır: biri etkin kartta, öteki gelen (ya da altta kalan) kartta.
 * WebGL yoksa her kartta düz CSS cihazlar kalır. Bu adanın DOM'u React'in dışında
 * yönetilir; React yalnız kartları çizer.
 */
function useDeste(ref: React.RefObject<HTMLDivElement | null>, tuvalEtiket: string) {
  React.useEffect(() => {
    const deste = ref.current;
    if (!deste) return;
    const dkler = [...deste.querySelectorAll<HTMLElement>(":scope > .dk")];
    if (!dkler.length) return;
    const temizle: (() => void)[] = [];

    // İki tuval: tek sıralı kartlarda biri, çift sıralılarda öteki
    const ucler = dkler.slice(0, 2).map(() => {
      const u = document.createElement("div");
      u.className = "uc gor";
      const c = document.createElement("canvas");
      c.setAttribute("role", "img");
      c.setAttribute("aria-label", tuvalEtiket);
      u.appendChild(c);
      return u;
    });
    const ucKart = ucler.map((u, k) => { dkler[k].querySelector(".dk-yuva")!.appendChild(u); return k; });
    dkler[0].classList.add("uc-burada");
    // k numaralı tuvali i numaralı karta taşır; yeni iş hazır olana kadar kartın kendi görseli kalır
    const ucTasi = (k: number, i: number) => {
      if (!ucler[k] || !dkler[i] || ucKart[k] === i || i % 2 !== k % 2) return;
      dkler[ucKart[k]].classList.remove("uc-burada");
      ucKart[k] = i;
      ucler[k].classList.remove("gor");
      dkler[i].querySelector(".dk-yuva")!.appendChild(ucler[k]);
      deste.dispatchEvent(new CustomEvent("sec", { detail: { i, hizli: true, yer: ucler[k] } }));
    };
    const dkSec = (i: number) => {
      if (!dkler[i]) return;
      deste.dataset.aktif = String(i);
      const r = dkler[i].getBoundingClientRect(), ust = parseFloat(dkler[i].style.getPropertyValue("--ust")) || 12;
      // Etkin kart yerine oturmadıysa üstteki önceki kart görünür; oturduysa sıradaki gelir
      const oteki = r.top > ust + 2 ? i - 1 : i + 1;
      ucTasi(i % 2, i);
      if (oteki >= 0 && oteki < dkler.length) ucTasi(oteki % 2, oteki);
    };
    const hazir = (e: Event) => {
      const { i, yer } = (e as CustomEvent<{ i: number; yer: HTMLElement }>).detail, k = ucler.indexOf(yer as HTMLDivElement);
      if (k < 0 || ucKart[k] !== i || !dkler[i]) return;
      dkler[i].classList.add("uc-burada");
      requestAnimationFrame(() => requestAnimationFrame(() => yer.classList.add("gor")));
    };
    deste.addEventListener("uc-hazir", hazir);
    temizle.push(() => deste.removeEventListener("uc-hazir", hazir));

    // Ekrandan uzun kart önce sonuna kadar kayar, sonra yapışır
    const dkUst = () => dkler.forEach((d) => d.style.setProperty("--ust", Math.min(12, innerHeight - d.offsetHeight - 12) + "px"));
    dkUst();

    const cihazlar = [...deste.querySelectorAll<HTMLElement>(".cihazlar")];
    let raf = 0;
    const kare = () => {
      raf = 0;
      const vh = innerHeight;
      let yeni = 0;
      dkler.forEach((d, i) => { const r = d.getBoundingClientRect(); if (r.top <= vh * 0.45) yeni = i; if (r.top < vh * 0.85) d.classList.add("gor"); });
      dkSec(yeni);
      if (azalt()) return;
      // Düz cihazlar: ekranın ortasına göre hafif öne/arkaya yatar
      for (const c of cihazlar) {
        const r = c.getBoundingClientRect();
        if (r.bottom > -100 && r.top < vh + 100) c.style.setProperty("--s", Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh)).toFixed(4));
      }
      // Öndeki kart, sıradaki üstüne bindikçe geri çekilip kararır
      for (let i = 0; i < dkler.length - 1; i++) {
        const sr = dkler[i + 1].getBoundingClientRect(), ust = parseFloat(dkler[i + 1].style.getPropertyValue("--ust")) || 12;
        if (sr.top > vh) { dkler[i].style.setProperty("--t", "0"); continue; }
        dkler[i].style.setProperty("--t", sinirla((vh - sr.top) / Math.max(1, vh - ust)).toFixed(4));
      }
    };
    const tik = () => { if (!raf) raf = requestAnimationFrame(kare); };
    const boyut = () => { dkUst(); tik(); };
    addEventListener("scroll", tik, { passive: true });
    addEventListener("resize", boyut, { passive: true });
    addEventListener("load", boyut);
    tik();
    temizle.push(() => { removeEventListener("scroll", tik); removeEventListener("resize", boyut); removeEventListener("load", boyut); cancelAnimationFrame(raf); });

    // Düz cihazlar imleçle eğilir: hedefe yayla yaklaşır, bırakınca düzlenir
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) deste.querySelectorAll<HTMLElement>(".sahne").forEach((sahne) => {
      const c = sahne.querySelector<HTMLElement>(".cihazlar");
      if (!c) return;
      let hx = 0, hy = 0, x = 0, y = 0, dongu = 0;
      const adim = () => {
        x += (hx - x) * 0.12; y += (hy - y) * 0.12;
        c.style.setProperty("--ry", (x * 14).toFixed(3) + "deg"); c.style.setProperty("--rx", (-y * 9).toFixed(3) + "deg");
        dongu = Math.abs(hx - x) + Math.abs(hy - y) > 0.001 ? requestAnimationFrame(adim) : 0;
      };
      const basla = () => { if (!dongu) dongu = requestAnimationFrame(adim); };
      const gez = (e: PointerEvent) => { if (azalt()) return; const r = sahne.getBoundingClientRect(); hx = (e.clientX - r.left) / r.width - 0.5; hy = (e.clientY - r.top) / r.height - 0.5; basla(); };
      const cik = () => { hx = hy = 0; basla(); };
      sahne.addEventListener("pointermove", gez); sahne.addEventListener("pointerleave", cik);
      temizle.push(() => { sahne.removeEventListener("pointermove", gez); sahne.removeEventListener("pointerleave", cik); cancelAnimationFrame(dongu); });
    });

    // 3D: WebGL varsa ve deste görünüme yaklaşınca modül yüklenir
    let gl = false;
    try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { /* yok */ }
    if (gl) {
      const veri = CANLI.map((c) => ({ ...c, ekran: varlik(c.ekran), tel: c.tel && varlik(c.tel), dongu: c.dongu?.map(varlik) }));
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("@/uc/uc.js").then((m) => {
          ucler.forEach((yer, k) => m.vitrin(deste, veri, { yer, ilk: ucKart[k], adim: 2, acilis: k === 0 && ucKart[0] === 0 }).catch(() => {}));
        }).catch(() => {});
      }), { rootMargin: "900px 0px" });
      io.observe(deste);
      temizle.push(() => io.disconnect());
    }
    return () => temizle.forEach((f) => f());
    // Ada bir kez kurulur; dil değişince yalnız metinler değişir
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function Canli({ icerik }: { icerik: Icerik }) {
  const t = useT();
  const ref = React.useRef<HTMLDivElement>(null);
  const tuvalEtiket = t("Kartın işi, dönen 3D dizüstü ve telefonda; sürükleyerek çevrilebilir", "The card’s project on a rotating 3D laptop and phone; drag to turn");
  useDeste(ref, tuvalEtiket);
  React.useEffect(() => { ref.current?.querySelectorAll(".uc canvas").forEach((c) => c.setAttribute("aria-label", tuvalEtiket)); }, [tuvalEtiket]);
  const n = icerik.canli.length;
  return (
    <section className="bolum pb-0" id="canli" aria-labelledby="canli-b">
      <div className="kap">
        <BolumBasi no="02" etiket={t("Canlı", "Live")} id="canli-b" baslik={t("Yayındaki işler", "Work that’s live")}>
          {t("Her kart bir iş. Kaydırdıkça sıradaki alttan gelip üstüne biner. Ekranlar sitelerin 12 Aralık 2026’daki hâli, kullanılırken; cihazları sürükleyip çevirebilirsin.",
            "Each card is one project. As you scroll, the next one slides up over it. The screens show the sites as they were on 12 December 2026, in use; you can drag the devices to turn them.")}
        </BolumBasi>
      </div>
      <div className="deste" ref={ref} data-aktif="0">
        {icerik.canli.map((c, i) => (
          <article key={CANLI[i].ad} className="dk" style={{ "--brand": c.renk } as React.CSSProperties} aria-labelledby={`dk-b-${i}`}>
            <div className="dk-ic">
              <div className="dk-sahne">
                <div className="dk-yedek sahne" aria-hidden><DuzCihaz c={CANLI[i]} /></div>
                <div className="dk-yuva" />
                <span className="dk-ipucu"><Surukle className="size-[15px]" />{t("Sürükle, çevir", "Drag to turn")}</span>
              </div>
              <div className="dk-yazi">
                <p className="dk-sira"><span>{iki(i + 1)} / {iki(n)}</span><span className="dk-bar" aria-hidden>{icerik.canli.map((_, j) => <i key={j} data-on={j === i || undefined} />)}</span></p>
                <div className="canli-ust">
                  <img className={c.genis ? "canli-logo genis" : "canli-logo"} src={varlik(c.logo)} alt="" height={52} loading="lazy" />
                  <div className="min-w-0"><small>{c.rol}</small><h3 id={`dk-b-${i}`}>{c.ad}</h3></div>
                </div>
                <p className="ozet">{c.ozet}</p>
                {c.madde.length > 0 && <><h4>{c.baslik}</h4><ul className="madde">{c.madde.map((m) => <li key={m}>{m}</li>)}</ul></>}
                {c.sayilar.length > 0 && <dl className="sayilar">{c.sayilar.map(([a, b]) => <div key={b}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
                {c.yigin.length > 0 && <ul className="yigin" aria-label={t("Kullanılanlar", "Built with")}>{c.yigin.map((y) => <li key={y}><Badge tone="outline" size="lg" className="bg-[color-mix(in_oklab,var(--akts-bg)_55%,transparent)]">{y}</Badge></li>)}</ul>}
                <Button asChild shape="pill" className="git">
                  <a href={c.url} target="_blank" rel="noopener"><span className="truncate">{t(`${host(c.url)} sitesini aç`, `Open ${host(c.url)}`)}</span><Ok className="size-4" /></a>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
