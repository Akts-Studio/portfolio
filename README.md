# eymen.akts.tr

Kişisel portfolyo sitem.

**Canlı:** [eymen.akts.tr](https://eymen.akts.tr)

## Hakkında

PaketSoft'un kurucusuyum, BlankReel'de developer'ım. Web, Android ve
makine öğrenmesi üzerine çalışıyorum; kod yazmaya Minecraft'ta başladım.

- **PaketSoft** — kurucu ve developer
- **BlankReel** — developer
- **TrPrac** — eski owner
- **wrus.net** — eski developer

Site React 19, TypeScript, Vite 8, Tailwind 4 ve [akts ui](https://github.com/Akts-Studio/ui)
ile yazıldı: Türkçe ve İngilizce, açık ve koyu tema (sistemi izler, seçimi hatırlar),
yayındaki işlerin three.js ile 3D cihaz vitrini (WebGL yoksa düz görünüm), beceriler,
projeler ve canlı Discord kartı.

## Kaynak kod

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # tür denetimi + dist/
npm run preview   # dist/'i yerelde aç
```

- `index.html`, `gizlilik.html`, `404.html`: Vite girişleri (çok sayfalı derleme, adresler aynı)
- `src/components/`: bölümler (Açılış, Kısaca, Roller, Canlı, İşler, Beceriler, Nasıl, Hakkında, İletişim)
- `src/data.ts`: bütün içerik, Türkçe ve İngilizce
- `src/uc/`: 3D vitrin (three.js), React içinde ada olarak yüklenir
- `src/registry/akts/`: akts ui bileşenleri; elle düzenlenmez, `node scripts/akts-ui.mjs <ui-deposu>` ile yenilenir
- `public/`: olduğu gibi kopyalanan dosyalar (`/assets/…`, `/og/…`, `robots.txt`, `sitemap.xml`)

**Yayın:** `main`'e her push'ta GitHub Actions derler ve yalnız `dist/` klasörünü
sunucuya yükler (`.github/workflows/deploy.yml`).

## İletişim

- E-posta: <eymen@akts.tr>
- GitHub: [@eymenaktas](https://github.com/eymenaktas)
