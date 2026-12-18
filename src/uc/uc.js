/* ═══════════════════════════════════════════════════════════════
   eymen.akts.tr · Gerçek 3D
   Canlı bölümü: dizüstü ve telefon three.js ile modellenmiş; kendi
   ekseninde döner (önden bakarken yavaşlar, arkadayken hızlanır),
   sürükleyince çevrilir. Ekranlarda sitelerin 12 Aralık 2026'da
   alınmış gerçek kareleri kullanılıyormuş gibi oynar: imleç gezer,
   tıklar, sayfa kayar.
   Hakkında: 3×3×3 blok. Bir Minecraft bloğu, bir paket ve bir
   tensör; turuncu küpler ağdan geçen sinyal.
   Görünmeyen sahne çizilmez. Hareket azaltılmışsa dönüş ve döngü
   durur, sürükleme çalışır. WebGL yoksa CSS cihazlar yerinde kalır.
   ═══════════════════════════════════════════════════════════════ */
import * as THREE from "./vendor/three.module.min.js";
import { RoundedBoxGeometry } from "./vendor/RoundedBoxGeometry.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";
import { mergeVertices } from "./vendor/BufferGeometryUtils.js";

const azaltMQ = matchMedia("(prefers-reduced-motion: reduce)");
const ince = matchMedia("(hover: hover) and (pointer: fine)").matches;
const DPR = Math.min(window.devicePixelRatio || 1, ince ? 2 : 1.75);
const TAU = Math.PI * 2;
const sinirla = (v, a, b) => v < a ? a : v > b ? b : v;
const yumusak = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const cik = t => 1 - Math.pow(1 - t, 3);
// Tema: akts ui gibi koyu tema <html class="dark"> ile gelir
const acik = () => !document.documentElement.classList.contains("dark");
const yukle = src => new Promise((ok, red) => { const i = new Image(); i.decoding = "async"; i.onload = () => ok(i); i.onerror = red; i.src = src; });
const FONT = '-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
const MONO = 'ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,monospace';

/* ── Ortak döngü: yalnız görünen sahneler çizilir ── */
const sahneler = new Set();
let raf = 0, son = 0;
const dongu = now => {
  raf = 0;
  const dt = Math.min(.05, son ? (now - son) / 1000 : .016); son = now;
  for (const s of sahneler) s.kare(now / 1000, dt);
  if (sahneler.size) raf = requestAnimationFrame(dongu); else son = 0;
};
const calis = () => { if (!raf && sahneler.size) raf = requestAnimationFrame(dongu); };
const gozcu = new IntersectionObserver(es => es.forEach(e => {
  const s = e.target.__uc; if (!s) return;
  e.isIntersecting ? sahneler.add(s) : sahneler.delete(s); calis();
}), { rootMargin: "80px 0px" });
const temaDinle = new Set();
new MutationObserver(() => temaDinle.forEach(f => f())).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

/* ── Geometri yardımcıları ── */
function yd(w, h, r) {
  const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
  s.absarc(x, y, r, 0, Math.PI / 2);
  s.absarc(-x, y, r, Math.PI / 2, Math.PI);
  s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5);
  s.absarc(x, -y, r, Math.PI * 1.5, TAU);
  return s;
}
// Düz, köşeleri yuvarlak yüz; UV 0–1 (ekran dokusu için)
function yuz(w, h, r, seg = 20) {
  const g = new THREE.ShapeGeometry(yd(w, h, r), seg), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
  return g;
}
// Köşeleri yuvarlak, kenarları pahlı kalıp; z'de ortalı, yanlar pürüzsüz gölgeli
function kalip(w, h, r, d, b, seg = 16) {
  let g = new THREE.ExtrudeGeometry(yd(w - 2 * b, h - 2 * b, Math.max(r - b, .002)), {
    depth: Math.max(d - 2 * b, .001), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: seg });
  g.translate(0, 0, -(d - 2 * b) / 2);
  g.deleteAttribute("normal");
  g = mergeVertices(g, 1e-4);
  g.computeVertexNormals();
  return g;
}
function golgeDoku(en, boy, yaricap, bulanik) {
  const c = document.createElement("canvas"), k = 256 / Math.max(en, boy);
  c.width = Math.round(en * k + bulanik * 4); c.height = Math.round(boy * k + bulanik * 4);
  const x = c.getContext("2d");
  x.shadowColor = "rgba(0,0,0,1)"; x.shadowBlur = bulanik; x.shadowOffsetX = 4000;
  x.beginPath(); x.roundRect(bulanik * 2 - 4000, bulanik * 2, en * k, boy * k, yaricap * k); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return { t, sx: c.width / k, sz: c.height / k };
}
function golge(en, boy, yaricap, bulanik, opak) {
  const { t, sx, sz } = golgeDoku(en, boy, yaricap, bulanik);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, opacity: opak }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1;
  return m;
}
function renderer(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  r.setPixelRatio(DPR);
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.NeutralToneMapping;
  r.toneMappingExposure = 1.02;
  r.setClearColor(0x000000, 0);
  return r;
}
function ortam(r, sahne) {
  const p = new THREE.PMREMGenerator(r);
  sahne.environment = p.fromScene(new RoomEnvironment(), .035).texture;
  p.dispose();
  const k = new THREE.DirectionalLight(0xffffff, 1.6); k.position.set(3, 6, 5); sahne.add(k);
  const d = new THREE.DirectionalLight(0xfff1e6, .6); d.position.set(-5, 2, -3); sahne.add(d);
}
const tonla = (hex, hedef, t) => new THREE.Color(hex).lerp(new THREE.Color(hedef), t);

/* ── Malzemeler ── */
const MAL = {
  alu: () => new THREE.MeshPhysicalMaterial({ color: 0xc9cbd0, metalness: 1, roughness: .33, envMapIntensity: 1.05 }),
  aluParlak: () => new THREE.MeshPhysicalMaterial({ color: 0xbcbec4, metalness: 1, roughness: .17 }),
  cam: () => new THREE.MeshPhysicalMaterial({ color: 0x040405, metalness: 0, roughness: .1, clearcoat: 1, clearcoatRoughness: .04 }),
  tus: () => new THREE.MeshStandardMaterial({ color: 0x141416, roughness: .58, metalness: .05 }),
  kuyu: () => new THREE.MeshStandardMaterial({ color: 0x1c1c1f, roughness: .85, metalness: 0 }),
  mente: () => new THREE.MeshStandardMaterial({ color: 0x232327, roughness: .45, metalness: .6 }),
  ekran: tex => new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: tex, roughness: .12, metalness: 0, envMapIntensity: .5, toneMapped: false }),
};

/* ═══════════ Ekran: sitenin kullanım döngüsü ═══════════ */
const EW = 1024, KROM = 40, EH = KROM + 636;
class Ekran {
  constructor({ kareler, uzun, host, renk, hedef }) {
    this.c = document.createElement("canvas"); this.c.width = EW; this.c.height = EH;
    this.x = this.c.getContext("2d");
    this.kareler = kareler; this.uzun = uzun; this.host = host; this.renk = renk; this.hedef = hedef || [];
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.son = -1; this.imlec = { x: EW * .7, y: EH * .7 };
  }
  krom() {
    const x = this.x;
    x.fillStyle = "#ececef"; x.fillRect(0, 0, EW, KROM);
    x.fillStyle = "#d3d3d8"; x.fillRect(0, KROM - 1, EW, 1);
    ["#ff5f57", "#febc2e", "#28c840"].forEach((r, i) => { x.fillStyle = r; x.beginPath(); x.arc(20 + i * 19, KROM / 2, 6, 0, TAU); x.fill(); });
    x.strokeStyle = "#8a8a92"; x.lineWidth = 2; x.lineCap = "round"; x.lineJoin = "round";
    x.beginPath(); x.moveTo(98, 14); x.lineTo(92, 20); x.lineTo(98, 26); x.moveTo(116, 14); x.lineTo(122, 20); x.lineTo(116, 26); x.stroke();
    const w = 420, l = (EW - w) / 2;
    x.fillStyle = "#fff"; x.beginPath(); x.roundRect(l, 7, w, KROM - 14, 7); x.fill();
    x.font = `500 14px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "center";
    const tw = x.measureText(this.host).width, kx = EW / 2 - tw / 2 - 10;
    x.fillStyle = "#77777f"; x.beginPath(); x.roundRect(kx - 5, 18, 10, 8, 1.5); x.fill();
    x.strokeStyle = "#77777f"; x.lineWidth = 1.6; x.beginPath(); x.arc(kx, 18, 3.3, Math.PI, 0); x.stroke();
    x.fillStyle = "#3a3a40"; x.fillText(this.host, EW / 2 + 6, KROM / 2 + 1);
  }
  cerceve(img, y) {
    if (!img) return;
    this.x.drawImage(img, 0, KROM + y, EW, (EW / img.width) * img.height);
  }
  // t saniye; hareket azaltılmışsa ilk kare durur
  ciz(t, dur) {
    const x = this.x, H = EH - KROM;
    let hx, hy, tik = -1, kayma = 0, ilerle = 0;
    x.save(); x.beginPath(); x.rect(0, KROM, EW, H); x.clip();
    x.fillStyle = "#fff"; x.fillRect(0, KROM, EW, H);
    if (this.uzun) {
      const img = this.uzun, olc = EW / img.width, enCok = img.height * olc - H;
      const duraklar = [0, .24, .5, .76, 1], BEK = 1.9, GEC = 1.5, DON = 2.2;
      const tur = duraklar.length * BEK + (duraklar.length - 1) * GEC + DON;
      const u = dur ? 0 : t % tur;
      let y = 0, a = 0, i = 0;
      for (; i < duraklar.length; i++) {
        if (a + BEK > u) { y = duraklar[i]; tik = u - a; break; }
        a += BEK;
        if (i < duraklar.length - 1) { if (a + GEC > u) { y = duraklar[i] + (duraklar[i + 1] - duraklar[i]) * yumusak((u - a) / GEC); kayma = 1; break; } a += GEC; }
        else { y = 1 - yumusak((u - a) / DON); kayma = 1; break; }
      }
      ilerle = y;
      x.drawImage(img, 0, (y * enCok) / olc, img.width, H / olc, 0, KROM, EW, H);
      const h = this.hedef[Math.min(i, this.hedef.length - 1)] || [.5, .5];
      hx = h[0]; hy = h[1];
    } else {
      const n = this.kareler.length, T = 3.6, BEK = 2.65;
      const u = dur ? 0 : t % (T * n), i = Math.floor(u / T), f = u - i * T, j = (i + 1) % n;
      if (f < BEK || n < 2) { this.cerceve(this.kareler[i], 0); tik = f; }
      else {
        const e = yumusak((f - BEK) / (T - BEK)), yon = j === 0 ? -1 : 1;
        this.cerceve(this.kareler[i], -yon * e * H);
        this.cerceve(this.kareler[j], yon * (1 - e) * H);
        kayma = 1;
      }
      ilerle = n > 1 ? (i + (f < BEK ? 0 : yumusak((f - BEK) / (T - BEK)) * (j === 0 ? -i : 1))) / (n - 1) : 0;
      const h = this.hedef[i] || [.5, .5]; hx = h[0]; hy = h[1];
    }
    // Kaydırma çubuğu: kayarken belirir
    this.cubuk = (this.cubuk || 0) + ((kayma ? 1 : 0) - (this.cubuk || 0)) * .12;
    if (this.cubuk > .02) {
      const ch = H * .22, cy = KROM + 4 + (H - ch - 8) * sinirla(ilerle, 0, 1);
      x.globalAlpha = this.cubuk * .9; x.fillStyle = "rgba(0,0,0,.42)"; x.beginPath(); x.roundRect(EW - 9, cy, 5, ch, 2.5); x.fill(); x.globalAlpha = 1;
    }
    x.restore();
    this.krom();
    // İmleç: bekleme başında hedefe süzülür, sonra tıklar
    const hedX = hx * EW, hedY = KROM + hy * H;
    if (!dur && tik >= 0) {
      const g = cik(sinirla((tik - .15) / 1.1, 0, 1));
      if (tik < .2) this.bas = { x: this.imlec.x, y: this.imlec.y };
      const b = this.bas || this.imlec;
      this.imlec.x = b.x + (hedX - b.x) * g; this.imlec.y = b.y + (hedY - b.y) * g;
    } else if (dur) { this.imlec.x = hedX; this.imlec.y = hedY; }
    const tikA = tik - 1.45;
    if (!dur && tikA > 0 && tikA < .7) {
      const p = tikA / .7;
      x.fillStyle = this.renk; x.globalAlpha = .38 * (1 - p);
      x.beginPath(); x.arc(this.imlec.x, this.imlec.y, 8 + 30 * cik(p), 0, TAU); x.fill(); x.globalAlpha = 1;
    }
    this.imlecCiz(this.imlec.x, this.imlec.y, !dur && tikA > 0 && tikA < .16 ? .86 : 1);
    this.tex.needsUpdate = true;
  }
  imlecCiz(px, py, s) {
    const x = this.x;
    x.save(); x.translate(px, py); x.scale(1.35 * s, 1.35 * s);
    x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 4; x.shadowOffsetY = 1.5;
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 17); x.lineTo(4.2, 13.2); x.lineTo(7, 19.6); x.lineTo(9.8, 18.4); x.lineTo(7.1, 12.2); x.lineTo(12.6, 12.2); x.closePath();
    x.fillStyle = "#fff"; x.fill(); x.shadowColor = "transparent";
    x.beginPath(); x.moveTo(1.6, 3.6); x.lineTo(1.6, 13.4); x.lineTo(4.6, 10.6); x.lineTo(7.5, 17.4); x.lineTo(8.3, 17); x.lineTo(5.5, 10.4); x.lineTo(9.3, 10.4); x.closePath();
    x.fillStyle = "#111"; x.fill();
    x.restore();
  }
}

/* ═══════════ Telefon ekranı ═══════════ */
const TW = 512, TH = Math.round(512 / .4595);
class TelEkran {
  constructor({ img, video, renk }) {
    this.c = document.createElement("canvas"); this.c.width = TW; this.c.height = TH;
    this.x = this.c.getContext("2d"); this.img = img; this.video = video; this.renk = renk;
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.dakika = "";
  }
  ciz(t, dur) {
    const x = this.x, img = this.img, SB = 52;
    const ust = this.video ? 0 : SB;
    x.fillStyle = "#000"; x.fillRect(0, 0, TW, TH);
    const alan = TH - ust, s0 = Math.max(TW / img.width, alan / img.height);
    const s = this.video && !dur ? s0 * (1 + .06 * ((t % 9) / 9)) : s0;
    const w = img.width * s, h = img.height * s;
    x.save(); x.beginPath(); x.rect(0, ust, TW, alan); x.clip();
    x.drawImage(img, (TW - w) / 2, ust + (alan - h) * (this.video ? .5 : 0), w, h);
    x.restore();
    if (!this.video) {
      if (!this.zemin) { const d = x.getImageData(TW / 2, ust + 6, 1, 1).data; this.zemin = `rgb(${d[0]},${d[1]},${d[2]})`; this.koyu = d[0] * .3 + d[1] * .59 + d[2] * .11 < 140; }
      x.fillStyle = this.zemin; x.fillRect(0, 0, TW, ust);
    }
    // Durum çubuğu: saat İstanbul'un şu anki saati
    const d = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });
    const renk = this.video || this.koyu ? "#fff" : "#111";
    x.fillStyle = renk; x.font = `600 21px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "left";
    x.fillText(d, 46, 30);
    x.globalAlpha = .9;
    for (let i = 0; i < 4; i++) { x.beginPath(); x.roundRect(TW - 132 + i * 7, 36 - 5 - i * 3, 5, 5 + i * 3, 1.5); x.fill(); }
    x.strokeStyle = renk; x.lineWidth = 1.6; x.beginPath(); x.roundRect(TW - 92, 21, 36, 18, 5); x.stroke();
    x.beginPath(); x.roundRect(TW - 89, 24, 26, 12, 2.5); x.fill();
    x.beginPath(); x.roundRect(TW - 54, 27, 3, 6, 1); x.fill();
    x.globalAlpha = 1;
    if (this.video) {
      const p = dur ? .35 : (t % 9) / 9;
      x.fillStyle = "rgba(255,255,255,.28)"; x.fillRect(28, TH - 46, TW - 56, 4);
      x.fillStyle = "#fff"; x.fillRect(28, TH - 46, (TW - 56) * p, 4);
    } else if (!dur) {
      const u = t % 5.2;
      if (u > 3.6 && u < 4.4) {
        const p = (u - 3.6) / .8;
        x.fillStyle = "rgba(120,120,128,.55)"; x.globalAlpha = 1 - p;
        x.beginPath(); x.arc(TW * .52, TH * .58 - 60 * cik(p), 26 + 10 * p, 0, TAU); x.fill(); x.globalAlpha = 1;
      }
    }
    // Ev çubuğu
    x.fillStyle = this.video || this.koyu ? "rgba(255,255,255,.85)" : "rgba(0,0,0,.75)";
    x.beginPath(); x.roundRect(TW / 2 - 70, TH - 18, 140, 6, 3); x.fill();
    this.tex.needsUpdate = true;
  }
}

/* ═══════════ Kod kartı (BlankReel) ═══════════ */
const KOD_R = { b: "#7cc4ff", u: "#ffcf7a", em: "#9be39b", s: "#8a93a3" };
function kodParcala(html) {
  const out = [], re = /<(b|u|em|s)>([\s\S]*?)<\/\1>|([^<]+)/g; let m;
  while ((m = re.exec(html))) out.push(m[3] !== undefined ? { y: m[3], r: "#d5dae3" } : { y: m[2], r: KOD_R[m[1]] });
  return out;
}
class KodKart {
  constructor(html) {
    this.c = document.createElement("canvas"); this.c.width = 768; this.c.height = 512;
    this.x = this.c.getContext("2d"); this.p = kodParcala(html);
    this.top = this.p.reduce((a, b) => a + b.y.length, 0);
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.son = -2;
  }
  ciz(t, dur) {
    const tur = 11, u = dur ? tur : t % tur, n = Math.floor(sinirla((u - .4) / 6, 0, 1) * this.top);
    const imlec = Math.floor(t * 2) % 2;
    const anahtar = n * 2 + imlec; if (anahtar === this.son) return; this.son = anahtar;
    const x = this.x;
    x.clearRect(0, 0, 768, 512);
    x.fillStyle = "#0e1016"; x.beginPath(); x.roundRect(0, 0, 768, 512, 30); x.fill();
    x.fillStyle = "rgba(255,255,255,.06)"; x.fillRect(0, 54, 768, 1);
    ["#ff5f57", "#febc2e", "#28c840"].forEach((r, i) => { x.fillStyle = r; x.beginPath(); x.arc(34 + i * 22, 28, 7, 0, TAU); x.fill(); });
    x.font = `500 19px ${MONO}`; x.fillStyle = "#8a93a3"; x.textBaseline = "middle"; x.fillText("render.sh", 112, 29);
    x.font = `500 23px ${MONO}`; x.textBaseline = "alphabetic";
    let kalan = n, cx = 34, cy = 102; const satir = 40;
    for (const p of this.p) {
      if (kalan <= 0) break;
      const yazi = p.y.slice(0, kalan); kalan -= yazi.length;
      const sat = yazi.split("\n");
      x.fillStyle = p.r;
      sat.forEach((s, i) => { if (i) { cx = 34; cy += satir; } x.fillText(s, cx, cy); cx += x.measureText(s).width; });
    }
    if (imlec || n < this.top) { x.fillStyle = "#f5c518"; x.fillRect(cx + 2, cy - 21, 11, 26); }
    this.tex.needsUpdate = true;
  }
}

/* ═══════════ Modeller ═══════════ */
function dizustu(ekranTex) {
  const W = 3.04, D = 2.12, TB = .056, H = 2.06, LT = .034;
  const g = new THREE.Group(), alu = MAL.alu();
  const taban = new THREE.Mesh(kalip(W, D, .13, TB, .018, 20), alu);
  taban.rotation.x = -Math.PI / 2; taban.position.y = TB / 2; g.add(taban);
  const ust = TB + .0006;
  const kuyu = new THREE.Mesh(yuz(2.66, 1.02, .035), MAL.kuyu()); kuyu.rotation.x = -Math.PI / 2; kuyu.position.set(0, ust, -.3); g.add(kuyu);
  // Klavye: gerçek tuş dizilimi
  const sira = [
    { h: .55, w: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
    { h: 1, w: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
    { h: 1, w: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5] },
    { h: 1, w: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25] },
    { h: 1, w: [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.7] },
    { h: 1, w: [1, 1, 1, 1.25, 4.75, 1.25, 1, 1, 1, 1], ok: true },
  ];
  const BOS = .017, ICW = 2.58, U = (ICW - 13 * BOS) / 14, RH = (.95 - 5 * BOS) / 5.55;
  const tuslar = [];
  let z = -.3 - .95 / 2;
  for (const s of sira) {
    const derin = RH * s.h, top = s.w.reduce((a, b) => a + b, 0), olc = 14 / top;
    let x0 = -ICW / 2;
    s.w.forEach((w, i) => {
      const gen = w * olc * U + (w * olc - 1) * BOS;
      const ok = s.ok && i >= s.w.length - 3;
      tuslar.push([x0 + gen / 2, z + derin / 2 + (ok ? derin * .25 : 0), gen, ok ? derin * .5 : derin]);
      if (ok && i === s.w.length - 2) tuslar.push([x0 + gen / 2, z + derin * .25 - derin * .5 + .002, gen, derin * .46]);
      x0 += gen + BOS;
    });
    z += derin + BOS;
  }
  const tg = new RoundedBoxGeometry(1, 1, 1, 2, .14), tm = new THREE.InstancedMesh(tg, MAL.tus(), tuslar.length), m4 = new THREE.Matrix4();
  tuslar.forEach(([x, z, w, d], i) => { m4.compose(new THREE.Vector3(x, ust + .006, z), new THREE.Quaternion(), new THREE.Vector3(w, .012, d)); tm.setMatrixAt(i, m4); });
  g.add(tm);
  const iz = new THREE.Mesh(yuz(1.26, .78, .05), MAL.aluParlak()); iz.rotation.x = -Math.PI / 2; iz.position.set(0, ust + .0004, .62); g.add(iz);
  // Hoparlör ızgaraları
  const delik = new THREE.CircleGeometry(.0065, 8), dm = new THREE.MeshBasicMaterial({ color: 0x2a2a2e });
  const delikler = [];
  for (const sx of [-1, 1]) for (let r = 0; r < 34; r++) for (let c = 0; c < 4; c++) delikler.push([sx * (1.415 + c * .021 - .03), -.3 - .47 + r * .0285]);
  const dim = new THREE.InstancedMesh(delik, dm, delikler.length), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  delikler.forEach(([x, z], i) => { m4.compose(new THREE.Vector3(x, ust + .0005, z), q, new THREE.Vector3(1, 1, 1)); dim.setMatrixAt(i, m4); });
  g.add(dim);
  const mente = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, W * .84, 28), MAL.mente());
  mente.rotation.z = Math.PI / 2; mente.position.set(0, TB + .008, -D / 2 + .05); g.add(mente);
  // Kapak: menteşe ekseninde döner
  const kapak = new THREE.Group(); kapak.position.set(0, TB + .012, -D / 2 + .045); g.add(kapak);
  const govde = new THREE.Mesh(kalip(W, H, .13, LT, .012, 20), alu); govde.position.set(0, H / 2, -LT / 2); kapak.add(govde);
  const cam = new THREE.Mesh(yuz(W - .028, H - .028, .118), MAL.cam()); cam.position.set(0, H / 2, .0008); kapak.add(cam);
  const SW = 2.87, SH = SW / (EW / EH), alt = .07;
  const ekran = new THREE.Mesh(yuz(SW, SH, .022), MAL.ekran(ekranTex)); ekran.position.set(0, alt + SH / 2, .0016); kapak.add(ekran);
  const kam = new THREE.Mesh(new THREE.CircleGeometry(.014, 20), new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: .1, clearcoat: 1 }));
  kam.position.set(0, alt + SH + (H - .014 - alt - SH) / 2, .0018); kapak.add(kam);
  g.userData = { kapak, ekran, W, D };
  return g;
}

function telefon(ekranTex, renk) {
  const W = .716, H = 1.476, D = .078, R = .118;
  const g = new THREE.Group();
  const kasa = new THREE.MeshPhysicalMaterial({ color: tonla(renk, 0x9a9aa0, .62), metalness: 1, roughness: .24 });
  const arka = new THREE.MeshPhysicalMaterial({ color: tonla(renk, 0x2a2a2e, .5), metalness: 0, roughness: .38, clearcoat: 1, clearcoatRoughness: .3 });
  g.add(new THREE.Mesh(kalip(W, H, R, D, .016, 24), kasa));
  const on = new THREE.Mesh(yuz(W - .012, H - .012, R - .006, 24), MAL.cam()); on.position.z = D / 2 + .0004; g.add(on);
  const ekran = new THREE.Mesh(yuz(W - .066, H - .066, R - .033, 24), MAL.ekran(ekranTex)); ekran.position.z = D / 2 + .0009; g.add(ekran);
  const ada = new THREE.Mesh(yuz(.2, .058, .029, 12), new THREE.MeshBasicMaterial({ color: 0x000000 })); ada.position.set(0, H / 2 - .095, D / 2 + .0013); g.add(ada);
  const sirt = new THREE.Mesh(yuz(W - .012, H - .012, R - .006, 24), arka); sirt.rotation.y = Math.PI; sirt.position.z = -D / 2 - .0004; g.add(sirt);
  // Kamera adası ve lensler
  const ks = new THREE.Mesh(kalip(.31, .31, .08, .016, .006, 12), arka); ks.position.set(W / 2 - .2, H / 2 - .2, -D / 2 - .007); g.add(ks);
  const halka = new THREE.CylinderGeometry(.056, .056, .02, 36), lensCam = new THREE.CircleGeometry(.044, 32);
  const lensM = new THREE.MeshPhysicalMaterial({ color: 0x07070c, roughness: .05, clearcoat: 1, clearcoatRoughness: .02, iridescence: .6, iridescenceIOR: 1.6 });
  for (const [lx, ly] of [[.073, .073], [-.073, -.002], [.073, -.075]]) {
    const h = new THREE.Mesh(halka, kasa); h.rotation.x = Math.PI / 2; h.position.set(W / 2 - .2 - lx, H / 2 - .2 + ly, -D / 2 - .024); g.add(h);
    const l = new THREE.Mesh(lensCam, lensM); l.rotation.y = Math.PI; l.position.set(W / 2 - .2 - lx, H / 2 - .2 + ly, -D / 2 - .0345); g.add(l);
  }
  const flas = new THREE.Mesh(new THREE.CircleGeometry(.018, 20), new THREE.MeshStandardMaterial({ color: 0xe9e3d6, roughness: .35 }));
  flas.rotation.y = Math.PI; flas.position.set(W / 2 - .2 + .075, H / 2 - .2 + .085, -D / 2 - .0152); g.add(flas);
  // Yan tuşlar
  const tusG = kalip(.016, .2, .007, .034, .005, 6);
  const t1 = new THREE.Mesh(tusG, kasa); t1.rotation.y = Math.PI / 2; t1.position.set(W / 2 + .003, .23, 0); g.add(t1);
  for (const [y, b] of [[.36, .09], [.18, .16], [-.02, .16]]) { const t = new THREE.Mesh(kalip(.016, b, .007, .034, .005, 6), kasa); t.rotation.y = Math.PI / 2; t.position.set(-W / 2 - .003, y, 0); g.add(t); }
  g.userData = { H, ekran, kasa, arka };
  return g;
}

function kodKarti(tex) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(kalip(1.56, 1.06, .07, .022, .008, 12), new THREE.MeshPhysicalMaterial({ color: 0x0c0e13, roughness: .3, clearcoat: 1, clearcoatRoughness: .12 })));
  const on = new THREE.Mesh(yuz(1.5, 1.0, .052, 12), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  on.position.z = .0115; g.add(on);
  return g;
}

/* ── Sürükle ve döndür: hız korunur, bırakınca süzülür ── */
function surukle(el, durum) {
  let id = null, sx = 0, st = 0;
  el.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    id = e.pointerId; sx = e.clientX; st = performance.now(); durum.tut = true; durum.hiz = 0;
    el.setPointerCapture(id); el.classList.add("tutuyor");
  });
  el.addEventListener("pointermove", e => {
    if (e.pointerId !== id) return;
    const now = performance.now(), dx = e.clientX - sx, dt = Math.max(1, now - st) / 1000;
    const da = dx / Math.max(260, el.clientWidth) * Math.PI * 1.6;
    durum.aci += da; durum.hiz = durum.hiz * .6 + (da / dt) * .4; sx = e.clientX; st = now;
  });
  const birak = e => { if (e.pointerId !== id) return; id = null; durum.tut = false; durum.hiz = sinirla(durum.hiz, -9, 9); el.classList.remove("tutuyor"); };
  el.addEventListener("pointerup", birak); el.addEventListener("pointercancel", birak);
  if (ince) { el.addEventListener("pointerenter", () => durum.uzerinde = true); el.addEventListener("pointerleave", () => durum.uzerinde = false); }
}

function kamera(cam, w, h, rx, ry, hedef, yuk) {
  cam.aspect = w / h;
  const v = cam.fov * Math.PI / 180, yat = 2 * Math.atan(Math.tan(v / 2) * cam.aspect);
  const d = Math.max(rx / Math.sin(yat / 2), ry / Math.tan(v / 2) + rx * .55) * 1.02;
  cam.userData.d = d; cam.userData.hedef = hedef; cam.userData.yuk = yuk;
  cam.updateProjectionMatrix();
}
function kameraYerlestir(cam, egim) {
  const { d, hedef } = cam.userData;
  cam.position.set(0, hedef.y + Math.sin(egim) * d, hedef.z + Math.cos(egim) * d);
  cam.lookAt(hedef);
}

/* ═══════════ Canlı vitrin: tek sahne, işler sırayla ═══════════
   Kart değişince tuval yeni karta taşınır ve yeni iş doğrudan,
   kapak açık hâlde görünür; eski iş hiç gösterilmez. */
export async function vitrin(fig, CANLI, ayar = {}) {
  // ayar.yer: bu sahnenin tuvali; ayar.adim: kaçar kart atlayarak ilerlediği
  const yer = ayar.yer || fig.querySelector(".uc"), adim = ayar.adim || 1, canvas = yer?.querySelector("canvas"); if (!canvas || !CANLI.length) return;
  let r;
  try { r = renderer(canvas); } catch { return; }
  const sahne = new THREE.Scene(); ortam(r, sahne);
  const cam = new THREE.PerspectiveCamera(24, 1.22, .1, 60);
  const anizo = r.capabilities.getMaxAnisotropy();
  const bosTex = new THREE.CanvasTexture(Object.assign(document.createElement("canvas"), { width: 4, height: 4 }));

  const set = new THREE.Group(); sahne.add(set);
  const lap = dizustu(bosTex); set.add(lap);
  const lapGolge = golge(3.2, 2.2, .2, 26, .5); lapGolge.position.y = .001; set.add(lapGolge);
  const tel = telefon(bosTex, "#888888"); tel.position.set(1.66, .76, .64); tel.rotation.set(-.06, -.46, 0); set.add(tel);
  const telGolge = golge(.74, .2, .1, 18, .42); telGolge.position.set(1.66, .002, .7); telGolge.rotation.z = .46; set.add(telGolge);
  const kodTut = new THREE.Group(); kodTut.position.set(-1.72, .72, .66); kodTut.rotation.set(-.04, .42, 0); set.add(kodTut);
  let kodMesh = null;
  const golgeK = () => acik() ? .32 : .62;
  const golgeTema = () => { lapGolge.material.opacity = golgeK(); };
  golgeTema(); temaDinle.add(golgeTema);

  // İşlerin ekranları ilk gerektiğinde kurulur
  const hazir = new Map(), hazirSon = new Map();
  const hazirla = i => {
    i = (i + CANLI.length) % CANLI.length;
    if (hazir.has(i)) return hazir.get(i);
    const c = CANLI[i];
    const p = (async () => {
      const d = c.dongu || [];
      const im = await Promise.all([...d.map(yukle), c.kayar ? yukle(c.ekran) : null, c.tel ? yukle(c.tel) : null].map(x => x && x.catch(() => null)));
      const kareler = im.slice(0, d.length).filter(Boolean), uzun = c.kayar ? im[d.length] : null, telImg = c.tel ? im[im.length - 1] : null;
      const ekran = new Ekran({ kareler: kareler.length ? kareler : [], uzun, host: c.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), renk: c.renk, hedef: c.hedef });
      if (!kareler.length && !uzun) { const y = await yukle(c.ekran).catch(() => null); if (y) ekran.kareler = [y]; }
      ekran.tex.anisotropy = anizo;
      const telE = telImg ? new TelEkran({ img: telImg, video: !!c.telVideo, renk: c.renk }) : null;
      if (telE) telE.tex.anisotropy = 4;
      const kodK = c.kod ? new KodKart(c.kod) : null;
      const kodM = kodK ? kodKarti(kodK.tex) : null;
      return { c, ekran, telE, kodK, kodM, kasa: tonla(c.renk, 0x9a9aa0, .62), arka: tonla(c.renk, 0x2a2a2e, .5) };
    })();
    hazir.set(i, p); p.then(v => hazirSon.set(i, v)); return p;
  };
  let is = null, t0 = 0;
  const uygula = h => {
    is = h; t0 = -1;
    lap.userData.ekran.material.emissiveMap = h.ekran.tex; lap.userData.ekran.material.needsUpdate = true;
    if (h.telE) {
      tel.userData.ekran.material.emissiveMap = h.telE.tex; tel.userData.ekran.material.needsUpdate = true;
      tel.userData.kasa.color.copy(h.kasa); tel.userData.arka.color.copy(h.arka);
    }
    if (kodMesh) kodTut.remove(kodMesh);
    kodMesh = h.kodM; if (kodMesh) kodTut.add(kodMesh);
  };

  const on = () => innerWidth <= 900 ? 0 : .3;
  const durum = { aci: on() - .9, hiz: 0, tut: false, uzerinde: false, yavas: 1 };
  surukle(yer, durum);
  const hedef = new THREE.Vector3(0, .98, .2);
  const boyut = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    r.setSize(w, h, false);
    kamera(cam, w, h, 2.36, 1.16, hedef);
  };
  new ResizeObserver(boyut).observe(canvas); boyut();

  const kapak = lap.userData.kapak, KAPALI = 1.5, YARI = .95, ACIK = -.3;
  // gecis.p: 0 → 1; .4'te ekranlar değişir
  let gecis = null, telOlc = 0, kodOlc = 0, sonCiz = 0, ilk = true;
  kapak.rotation.x = azaltMQ.matches ? ACIK : KAPALI;
  let istenen = -1;
  const basla = async (i, acilis, hizli) => {
    const h = hazirla(i);
    // Kart değişti: tuval yeni karta taşındı. Yeni iş hazır olunca doğrudan,
    // kapak açık gösterilir; sayfa tuvali ancak o zaman görünür yapar.
    if (hizli) {
      istenen = i; gecis = null;
      const bitir = v => {
        if (istenen !== i) return;
        uygula(v); kapak.rotation.x = ACIK;
        telOlc = v.telE ? 1 : 0; kodOlc = v.kodM ? 1 : 0;
        fig.dispatchEvent(new CustomEvent("uc-hazir", { detail: { i, yer } }));
      };
      if (hazirSon.has(i)) bitir(hazirSon.get(i)); else h.then(bitir, () => {});
      hazirla(i + adim); hazirla(i - adim);
      return;
    }
    if (acilis) { uygula(await h); gecis = { p: .4, acilis: true, a0: durum.aci, a1: durum.aci }; }
    else {
      const a0 = durum.aci, f = on() - .28;
      let a1 = a0 + Math.PI * 1.15; a1 += ((f - a1) % TAU + TAU) % TAU;
      if (gecis && !gecis.acilis && !gecis.alindi) { gecis.h = h; gecis.bekle = null; return; }
      gecis = { p: 0, h, a0, a1 };
    }
    // Komşuları önceden hazırla
    hazirla(i + adim); hazirla(i - adim);
  };
  fig.addEventListener("sec", e => { if (!e.detail.yer || e.detail.yer === yer) basla(e.detail.i, false, e.detail.hizli); });

  const s = {
    kare(t, dt) {
      const dur = azaltMQ.matches;
      // Geçiş
      let kapakHedef = ACIK, telH = is?.telE ? 1 : 0, kodH = is?.kodM ? 1 : 0;
      if (gecis) {
        const sure = dur ? .2 : gecis.acilis ? 1.6 : 1.35;
        if (dur) gecis.p = Math.max(gecis.p, .4);
        if (!(gecis.h && gecis.p >= .4 && !gecis.alindi)) gecis.p = Math.min(1, gecis.p + dt / sure);
        if (gecis.h && gecis.p >= .4 && !gecis.alindi) {
          if (!gecis.bekle) { const g = gecis, hh = g.h; g.bekle = hh.then(h => { if (gecis === g && g.h === hh) { uygula(h); g.alindi = true; } }); }
        }
        const p = gecis.h && !gecis.alindi ? Math.min(gecis.p, .4) : gecis.p;
        if (p < .4) { const e = yumusak(p / .4); kapakHedef = ACIK + (YARI - ACIK) * e; telH = kodH = 0; }
        else {
          const e = cik((p - .4) / .6);
          kapakHedef = (gecis.acilis ? KAPALI : YARI) + (ACIK - (gecis.acilis ? KAPALI : YARI)) * e;
          if (gecis.acilis) { telH *= cik(sinirla((p - .55) / .45, 0, 1)); kodH *= cik(sinirla((p - .6) / .4, 0, 1)); }
        }
        if (!gecis.acilis && !dur) { durum.aci = gecis.a0 + (gecis.a1 - gecis.a0) * yumusak(p); durum.hiz = 0; }
        if (gecis.p >= 1) gecis = null;
      }
      const kh = dur ? ACIK : kapakHedef;
      kapak.rotation.x += (kh - kapak.rotation.x) * (dur ? 1 : Math.min(1, dt * 14));
      // Telefon ve kod kartı yaylı ölçekle girer/çıkar
      const yay = (v, h, k) => v + (h - v) * Math.min(1, dt * k);
      telOlc = dur ? telH : yay(telOlc, telH, telH > telOlc ? 7 : 14);
      kodOlc = dur ? kodH : yay(kodOlc, kodH, kodH > kodOlc ? 7 : 14);
      tel.visible = telOlc > .01; tel.scale.setScalar(Math.max(.001, telOlc));
      telGolge.visible = tel.visible; telGolge.scale.setScalar(Math.max(.001, telOlc));
      kodTut.visible = kodOlc > .01; kodTut.scale.setScalar(Math.max(.001, kodOlc));
      // Dönüş: önden bakarken yavaş, arkada hızlı; üzerindeyken iyice yavaşlar
      durum.yavas += ((durum.uzerinde ? .22 : 1) - durum.yavas) * Math.min(1, dt * 3);
      if (!durum.tut && !(gecis && !gecis.acilis && !dur)) {
        const f = ((durum.aci - on()) % TAU + TAU) % TAU;
        const oto = dur ? 0 : (.11 + .66 * (1 - Math.cos(f)) / 2) * durum.yavas;
        durum.aci += (oto + durum.hiz) * dt;
        durum.hiz *= Math.exp(-dt * 2.4);
        if (Math.abs(durum.hiz) < .002) durum.hiz = 0;
      }
      set.rotation.y = durum.aci;
      tel.position.y = .76 + (dur ? 0 : Math.sin(t * 1.1) * .035);
      telGolge.material.opacity = golgeK() * .8 * (1 - (tel.position.y - .73) * 3);
      kodTut.position.y = .72 + (dur ? 0 : Math.sin(t * .9 + 1.4) * .03);
      const rr = canvas.getBoundingClientRect();
      const sk = sinirla((rr.top + rr.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
      kameraYerlestir(cam, .26 + (dur ? 0 : sk * .07));
      if (is) {
        if (t0 < 0) t0 = t;
        const u = t - t0;
        if (u - sonCiz > 1 / 30 || u < sonCiz || ilk) {
          sonCiz = u;
          is.ekran.ciz(u, dur);
          if (is.telE) is.telE.ciz(u, dur);
          if (is.kodK) is.kodK.ciz(u, dur);
        }
      }
      r.render(sahne, cam);
      if (ilk && is) { ilk = false; fig.classList.add("gl"); }
    },
  };
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); sahneler.delete(s); fig.classList.remove("gl"); });
  const basIs = ayar.ilk ?? (+fig.dataset.aktif || 0);
  if (ayar.acilis === false) basla(basIs, false, true); else await basla(basIs, true);
  yer.__uc = s; gozcu.observe(yer);
}

/* ═══════════ Hakkında: 3×3×3 blok ═══════════ */
export async function blok(el) {
  const canvas = el.querySelector("canvas"); if (!canvas) return;
  let r;
  try { r = renderer(canvas); } catch { el.remove(); return; }
  const sahne = new THREE.Scene(); ortam(r, sahne);
  const cam = new THREE.PerspectiveCamera(26, 1, .1, 60);
  const mal = new THREE.MeshPhysicalMaterial({ roughness: .34, metalness: 0, clearcoat: .8, clearcoatRoughness: .16 });
  const geo = new RoundedBoxGeometry(.9, .9, .9, 5, .14);
  const kupler = new THREE.InstancedMesh(geo, mal, 27);
  const kuy = new THREE.Group(); kuy.add(kupler);
  const tut = new THREE.Group(); tut.add(kuy); sahne.add(tut);
  tut.position.y = .15;
  kuy.rotation.x = .56;
  const yer = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) yer.push(new THREE.Vector3(x, y, z));
  const zemin = golge(3.4, 3.4, 1.7, 34, .5); zemin.position.y = -2.25; sahne.add(zemin);
  let taban, vurgu;
  const renkler = () => {
    taban = new THREE.Color(acik() ? 0x26272c : 0xece8e1);
    vurgu = new THREE.Color(acik() ? 0xd2600f : 0xf08a4b);
    zemin.material.opacity = acik() ? .26 : .55;
  };
  renkler(); temaDinle.add(renkler);
  // Sinyal: her turda katman katman birkaç küp yanar (girdi → gizli → çıktı)
  let tohum = 7;
  const rast = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  const DARBE = 2.6, turlar = new Map();
  const secim = k => {
    if (!turlar.has(k)) {
      const s = new Set();
      [3, 4, 2].forEach((adet, L) => { const aday = yer.map((p, i) => [p, i]).filter(([p]) => p.x === L - 1); while (adet--) s.add(aday.splice(Math.floor(rast() * aday.length), 1)[0][1]); });
      turlar.set(k, s); if (turlar.size > 4) turlar.delete(turlar.keys().next().value);
    }
    return turlar.get(k);
  };
  const durum = { aci: -.6, hiz: 0, tut: false, uzerinde: false, yavas: 1 };
  surukle(canvas, durum);
  const boyut = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; r.setSize(w, h, false); kamera(cam, w, h, 2.75, 2.6, new THREE.Vector3(0, -.12, 0)); };
  new ResizeObserver(boyut).observe(canvas); boyut();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), bir = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), cr = new THREE.Color();
  let ilk = true;
  const s = {
    kare(t, dt) {
      const dur = azaltMQ.matches;
      durum.yavas += ((durum.uzerinde ? .3 : 1) - durum.yavas) * Math.min(1, dt * 3);
      if (!durum.tut) { durum.aci += ((dur ? 0 : .32 * durum.yavas) + durum.hiz) * dt; durum.hiz *= Math.exp(-dt * 2.2); }
      tut.rotation.y = durum.aci;
      tut.position.y = .15 + (dur ? 0 : Math.sin(t * .8) * .06);
      const nefes = dur ? 1.04 : 1.04 + .05 * Math.sin(t * .7);
      const k = Math.floor(t / DARBE), f = t - k * DARBE, aktif = [secim(k), secim(k - 1)], fa = [f, f + DARBE];
      yer.forEach((p, i) => {
        let a = 0;
        if (!dur) for (let j = 0; j < 2; j++) if (aktif[j].has(i)) { const u = (fa[j] - (p.x + 1) * .34) / 1.15; if (u > 0 && u < 1) a = Math.max(a, Math.pow(Math.sin(Math.PI * u), 2)); }
        v.copy(p).multiplyScalar(nefes);
        if (a) v.addScaledVector(p, .16 * a);
        m4.compose(v, q, bir); kupler.setMatrixAt(i, m4);
        kupler.setColorAt(i, cr.copy(taban).lerp(vurgu, a));
      });
      kupler.instanceMatrix.needsUpdate = true; kupler.instanceColor.needsUpdate = true;
      kameraYerlestir(cam, .2);
      r.render(sahne, cam);
      if (ilk) { ilk = false; el.classList.add("gl"); }
    },
  };
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); sahneler.delete(s); });
  canvas.__uc = s; gozcu.observe(canvas);
}
