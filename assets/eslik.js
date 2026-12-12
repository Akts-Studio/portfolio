/* ═══════════════════════════════════════════════════════════════
   Eşlikçi blok: 3×3×3 küp, sayfanın köşesinde seninle ilerler.
   Kaydırdıkça döner; okuduğun kadar küp turuncuya döner, sayfanın
   sonunda 27'si de yanar. Tıklayınca başa döner.
   Tek başına çalışır (eymen.akts.tr ve akts.tr aynı dosyayı kullanır).
   Hareket azaltılmışsa dönüş durur, dolum çalışır. WebGL yoksa
   çağıran taraf bu dosyayı hiç yüklemez.
   ═══════════════════════════════════════════════════════════════ */
import * as THREE from "./vendor/three.module.min.js";
import { RoundedBoxGeometry } from "./vendor/RoundedBoxGeometry.js";
import { RoomEnvironment } from "./vendor/RoomEnvironment.js";

const azalt = matchMedia("(prefers-reduced-motion: reduce)");
const sinir = (v, a, b) => v < a ? a : v > b ? b : v;
const acik = () => document.documentElement.dataset.theme === "light"
  || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: light)").matches);

export function eslik(el, ayar = {}) {
  const canvas = el.querySelector("canvas"); if (!canvas || el.__eslik) return;
  el.__eslik = true;
  let r;
  try {
    r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch { return; }
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.NeutralToneMapping;
  r.setClearColor(0x000000, 0);

  const sahne = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(r);
  sahne.environment = pm.fromScene(new RoomEnvironment(), .035).texture; pm.dispose();
  const isik = new THREE.DirectionalLight(0xffffff, 1.5); isik.position.set(3, 6, 5); sahne.add(isik);

  const cam = new THREE.PerspectiveCamera(24, 1, .1, 40);
  cam.position.set(0, 3.3, 9.6); cam.lookAt(0, 0, 0);

  const mal = new THREE.MeshPhysicalMaterial({ roughness: .34, clearcoat: .8, clearcoatRoughness: .16 });
  const kup = new THREE.InstancedMesh(new RoundedBoxGeometry(.9, .9, .9, 4, .14), mal, 27);
  const don = new THREE.Group(); don.add(kup); sahne.add(don);
  don.rotation.x = .5;

  // Yanma sırası: soldan sağa katman katman (girdi → gizli → çıktı)
  const yer = [];
  for (let x = -1; x <= 1; x++) for (let y = 1; y >= -1; y--) for (let z = 1; z >= -1; z--) yer.push(new THREE.Vector3(x, y, z));

  let taban, vurgu;
  const renk = () => {
    const a = acik();
    taban = new THREE.Color(a ? (ayar.tabanAcik ?? 0x26272c) : (ayar.taban ?? 0xece8e1));
    vurgu = new THREE.Color(a ? (ayar.vurguAcik ?? 0xd2600f) : (ayar.vurgu ?? 0xf08a4b));
    ciz = true;
  };
  let ciz = true;
  renk();
  new MutationObserver(renk).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });

  const boyut = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); ciz = true;
  };
  new ResizeObserver(boyut).observe(canvas); boyut();

  // Kaydırma: ilerleme ve hız
  let ilerleme = 0, sonY = scrollY, hiz = 0, aci = -.7;
  const olc = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    ilerleme = sinir(scrollY / max, 0, 1);
    el.style.setProperty("--ilerleme", ilerleme.toFixed(4));
  };
  olc();
  addEventListener("scroll", olc, { passive: true });
  addEventListener("resize", olc, { passive: true });

  const yanik = new Float32Array(27); // 0..1 her küp için, yumuşak geçiş
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), bir = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), cr = new THREE.Color();
  let son = 0, raf = 0, gorunur = !document.hidden;

  const kare = now => {
    raf = 0;
    const dt = Math.min(.05, son ? (now - son) / 1000 : .016); son = now;
    const dur = azalt.matches;
    const dy = scrollY - sonY; sonY = scrollY;
    hiz += (sinir(dy / Math.max(dt, .001) / 900, -6, 6) - hiz) * Math.min(1, dt * 8);
    aci += ((dur ? 0 : .28) + (dur ? 0 : hiz)) * dt;
    don.rotation.y = aci;
    don.rotation.x = .5 + (dur ? 0 : sinir(hiz * .05, -.18, .18));

    const hedef = ilerleme * 27;
    let hareket = Math.abs(hiz) > .01;
    yer.forEach((p, i) => {
      const h = sinir(hedef - i, 0, 1);
      const once = yanik[i];
      yanik[i] = dur ? h : once + (h - once) * Math.min(1, dt * 7);
      if (Math.abs(yanik[i] - once) > .0005) hareket = true;
      const a = yanik[i];
      // Yanarken küp bir an dışarı çıkıp yerine oturur
      const cikis = Math.sin(Math.PI * a) * .22;
      v.copy(p).multiplyScalar(1.04 + cikis * .3);
      m4.compose(v, q, bir); kup.setMatrixAt(i, m4);
      kup.setColorAt(i, cr.copy(taban).lerp(vurgu, a));
    });
    kup.instanceMatrix.needsUpdate = true; kup.instanceColor.needsUpdate = true;
    if (!dur || hareket || ciz) { r.render(sahne, cam); ciz = false; }
    if (!el.classList.contains("gl")) el.classList.add("gl");
    if (gorunur) raf = requestAnimationFrame(kare); else son = 0;
  };
  document.addEventListener("visibilitychange", () => {
    gorunur = !document.hidden;
    if (gorunur && !raf) raf = requestAnimationFrame(kare);
  });
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); el.classList.remove("gl"); el.hidden = true; });
  raf = requestAnimationFrame(kare);
}
