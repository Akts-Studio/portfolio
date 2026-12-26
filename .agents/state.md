# Durum — websitesi (eymen.akts.tr)

Güncelleme: 2026-12-26 | Son araç: claude

## 2026-12-26 gece: nötr dil, canlı kayıtlar, etkileşim (DAL `yeni-tasarim`, CANLI DEĞİL)

- Sahneli sürüm beğenilmedi. Şimdi: Geist, nötr zemin, işlerde sessiz site kaydı (`public/assets/kayit`, 60 kare), markaların kendi logoları (`assets/marka`), akts UI `contour-field` arka planı, imleçle eğilen ekranlar, ad üstüne gelince izleyen önizleme (`src/lib/hareket.ts`), kendi bölümü olan Deneyim.
- Tuzak: 24 karelik video oynarken tarayıcı sayfayı 30 kareye düşürüyor; kayıtlar 60 kare olmalı. `contour-field` rengi canvas'ta, `.cizgiler canvas { color: inherit }` şart.
- Hero arka planı akts UI `dither-field` (turuncu), roller turuncu, düğmeler `magnetic`; iletişim perde gibi sayfanın altından çıkar (`.perde`, yapışık; `#iletisim` işareti `main`den hemen sonra).
- Sıradaki: Eymen'in görüşü. Safari ve gerçek telefonda denenmedi.

## 2026-12-26 akşam (ESKİ, beğenilmedi): akts UI ve kaydırma sahneleri (DAL `yeni-tasarim`, CANLI DEĞİL)

- Bileşenler akts UI'den (`node scripts/akts-ui.mjs ~/Developer/akts-studio-ui`, liste `src/registry/akts/SOURCE.json`). `--akts-*` renkleri sitenin `--t` temasına bağlı; `.iletisim` için eşleme yinelenir.
- İşler tam ekran yapışık sahneler. Kaydırma hareketi yalnız CSS `animation-timeline` (JS yok); desteklemeyen tarayıcı son hâli görür. Üzerine gelme `transform`, kaydırma `translate/scale/rotate` kullanır.
- Yörünge çıkarıldı (Eymen). Ölçüm derlenmiş sürümde (vite preview 4402), 6x yavaş işlemcide 16,7 ms.
- Tuzak: bağımlılık ya da vite ayarı değişince dev sunucusunu yeniden başlat, yoksa Tailwind sınıfları gelmez.

## 2026-12-26: kişi odaklı portfolyo (DAL `yeni-tasarim`, CANLI DEĞİL)

- Eymen 3D stüdyo resimlerini, canlı 3D'yi (performans) ve ürün demosu gibi duran örneği beğenmedi: "portfolyo gibi değil". Bu sürüm: ad + Snoopy portresi + kim olduğu, gerçek ekran görüntüleriyle işler, uygulamalar, liste, deneyim, beceriler, iletişim.
- Tema tek sayıdan yürür (`--t`, src/index.css); seçim `eymen-tema`. Ekranlar `public/assets/ekran`.
- Sıradaki: Eymen'in görüşü, onaylarsa main'e al. Yayında akts.tr gizlilik metnine (`landing/src/data/legal.ts`) `eymen-tema` anahtarını ekle.

## 2026-12-12 — baştan yeniden tasarım (DAL `yeniden-tasarim`, CANLI DEĞİL)

Eymen sesli aramada "baştan, scroll animasyonlu" istedi. main'e birleştirme = yayın; Eymen'in onayını bekliyor.
- index.html sıfırdan: ince üst çubuk + okuma çizgisi, dev "Eymen / Aktaş." (kaydırınca satırlar iki yana ayrılır), manifesto (kelimeler kaydırdıkça yanar, sticky), kaydırmaya bağlı iki teknoloji şeridi, öne çıkan 3 uygulama yatay sabit sahnede, numaralı proje dizini, çizilen zaman çizgili roller, hakkında + Discord kartı (JS/CSS aynen taşındı), büyük e-posta, katmanlı "Nemy." sonu.
- `scroll-katman.js` kaldırıldı; yerine sayfa içi motor: `data-k="leave|pin|pass"` öğelerine `--p` yazar. `data-scroll-oran` / `?oran=` / `scrollKatman.oran` hâlâ çalışır (0 = kapalı); pin sahneleri orandan etkilenmez.
- Uygulama ekran görüntüleri artık yerel: `assets/shots/*.jpg` (akts-landing'den kopya). Font CSS yolu göreli.
- Dar ekran (<=820px) ve reduced-motion: yatay sahne dikey kartlara, manifesto düz metne döner.

## Hedef

Kişisel portfolyo. Tek `index.html`; projeler `PROJECTS` dizisinde. Proje yayına
çıkınca ya da kapanınca bu dizi de güncellenir.

## Yapıldı

- [x] StudyTrack, Ezan Vaktim, Maske Pack, BlankReel kartları; OyunHub 40 oyun (f94a1e3). Canlıda.

- [x] Aktaş Fit kartı, Maske Packs → maskepacks.com, trCore açık kaynak (2026-09-25). Canlıda.

- [x] **2026-10-14 yeniden tasarım (CANLI):** editoryal koyu düzen — imlece tepki veren nokta alanı (canvas), harf harf açılan dev isim, kayan teknoloji şeridi, öne çıkan iki telefon, numaralı proje dizini (`PROJECTS` aynı veri), büyük mailto kapanışı. Vurgu rengi Akts turuncu-kırmızısı `#ff5b4a` (açık tema `#c8281c`). Profil fotoğrafı Snoopy (`profile.jpg?v=2`). Eski sürüm yerelde `index.onceki-2026-10-14.html`.

- [x] **2026-10-21 "Nemy" turu (CANLI):** aka Nemy, statik yıldız alanı, kart sahnesi (.fx rim/ark/parlama/filigran, dağıtılma girişi), navbar GitHub/mail/Discord hapları + kaydırınca cam, Discord profil kartı (assets/discord-ornek.json). `akts-3d.js` ve Three vendor silindi; hero CSS ışık halkası + N monogramı. 375/768/1440 temiz; boşta rAF 0/sn, canvas/WebGL 0. Canlı: HTTP 200 + GPU ekran görüntüsü.

## Sıradaki adım

Gizli depolar açılırsa kartlara `repo:` ekle (maske-pack, ezan-vaktim, studytrack, aktas-fit, blankreel/blankreel).

/api/discord canlı verisiyle Discord kartını kontrol et.

## Bilinen tuzaklar

- Cloudflare görselleri önbellekte tutuyor: aynı adla değişen dosyaya `?v=N` ver.

- Yayın: `rsync -a index.html assets akts:/var/www/portfolio/` (önce sunucuda
  `index.html.yedek-*` al). Dal `gizlilik-footer-404`, canlı bundan.
- Karo logoları 64'lük viewBox; akts-landing'deki 48'lik glifler 1.4545 ile ölçeklenip
  2 birim kaydırılıyor.
- Önizleme: `akts-landing/.claude/launch.json` içindeki `portfolyo` (4193).

- [x] **2026-10-22 optimizasyon turu (CANLI, claude):** WebP görseller (profil 73KB→5KB, logolar), Inter latin-ext Türkçe alt kümesi 85→16KB, latin font preload, Discord banner statik webp?size=600, beat animasyonu box-shadow→opacity (boşta CPU 146→2 ms/sn). nginx: /assets/fonts 1y immutable. Mobil transfer 848→174KB.

- [x] **2026-10-22 hero nokta küresi (CANLI, claude):** N + dönen halka yerine `assets/dot-field.js` (canvas 2D, ~1k nokta): ışık imleci izler, imleç noktaları iter, tık/dokunuş dalga yayar. Yalnız ekranda+sekme görünürken, hareket bitince rAF 0; reduced-motion'da tek statik kare. Boşta 2.4 ms/sn (önce 2.2), imleç hareketinde script ~45-65 ms/sn. Boş `assets/vendor` silindi (yerel+sunucu). Landing'e uygulanmadı (Eymen landing'i 21 Ekim öncesine alıyor).


## 2026-10-22 (claude)
Navbar yüzen liquid glass kapsül yapıldı (backdrop blur+saturate, kenar parlaması, SVG kırılma; Discord/GitHub/mail hapları duruyor). CANLI.

## 2026-10-22 navbar ayrı haplar (claude)
Yeşil nokta kalktı, logo (favicon E) hapı; logo / bağlantılar / araçlar(GitHub, mail, tema) / Discord ayrı koyu sıcak cam haplar. SVG kırılma filtresi (titreme), max-width geçişi ve saat kaldırıldı; kaydırınca yalnız yükseklik küçülür. Discord bağlantısı sabit profil linki. CANLI (yedek: index.html.yedek-*).

## 2026-10-22 navbar gösterge (claude, CANLI, 3f63ecb)
`.gl` height geçişi kalktı (kaydırınca .bar-row transform scale), rAF'lı scroll; landing ile aynı BlankReel tarzı kayan cam gösterge (#navInd). Ölçüm: layout 27→4, recalc 152→38 ms. Yedek sunucuda index.html.yedek-20261022-nav.

## 2026-10-22 navbar yok olma + içerik (claude, CANLI, cafa0f3)
Navbar `position:fixed` (sticky + backdrop-filter kareleri düşürüyordu: 34/227 karede çubuk yoktu → 0/234). "İşler" → "Projelerim". Logo: Akts "A" (og görselindeki Eymen logosu; kişisel başka logo bulunamadı, emin değilim). theme-color #e6742e. TrCore kapalı kaynak (depo private), OyunHub 20 seçkin oyun, Maske Packs kartı, Aktaş Fit öne çıkan 3. kart, sayaçlar 13 proje / 3 Android. Yükleme ekranı (≤1.5 sn).

## 2026-10-22 tur 3 (claude, CANLI)
Reveal: eşik .05 + rootMargin 15% alt, süreler .4-.55 sn, stagger 35 ms, tek seferlik (unobserve). Öne çıkan kartlar zikzak. Maske Packs kartı kaldırıldı (12 proje). Logo Snoopy (profile.webp). Projelerim = #is sarmalayıcı (öne çıkan + #dizin). Sayfa sonunda İletişim aktif. Yükleme ekranı görselleri önden çözer, hero/dot-field kapanıştan sonra. Boş kart örnekleri 87→5.

## 2026-10-22 reveal v3 (claude, CANLI)
rootMargin 0 0 40% 0, threshold 0, süre .3 sn (yalnız opacity+transform), kalıcı will-change yok. Hızlı kaydırmada görünüm alanının üstünde kalan öğeler anında (.instant) gösteriliyor. Boş kart örneği 0/276.

## 2026-12-18 akts ui yeniden yazım (claude, dal akts-ui, CANLI DEĞİL)
React 19 + TS + Vite 8 + Tailwind 4 + akts ui. Çok sayfalı derleme (index, gizlilik, 404), statikler public/ altında, 3D vitrin src/uc/ içinde ada. Dil `eymen-dil`, tema `eymen-tema` (eski `eymen-theme` de okunur), `.dark` sınıfı. Yayın akışı artık `npm ci && npm run build` sonrası yalnız dist/'i yüklüyor.

## 2026-12-26 stüdyo tasarımı (claude, dal yeni-tasarim, CANLI DEĞİL)
eymen.akts.tr baştan yazıldı: düz CSS + React, akts ui ve tema düğmesi kalktı, Familjen Grotesk yerelden. Görseller Blender'da çizildi; kaynak `~/Developer/akts-yeni/sahne` (betik kopyası portfolyo deposunda `tools/sahne`). Açılış 17 kare + `src/gen/*.json` işaret yerleri; sahne değişirse ikisi birlikte yenilenir (`hepsi.sh`, sonra `gorsel.py`).
Karar (Eymen): akts.tr kırmızı olmasın, siyah-beyaz; portfolyodaki ad Snoopy logosunun turuncusu (#f1711f).
Sıradaki adım: Eymen onaylarsa `yeni-tasarim`i main'e al (push = yayın), canlıda ekran görüntüsü ve konsolu denetle.

## 2026-12-26 (claude)
- Dolan düğmeler (components/dugme.tsx), el yazısı not, teknoloji şeridi, imzalı footer; yayına verildi.
- Eymen'in onaylamadığı öneriler (hızlı menü, ilerleme çizgisi, sayaç, lav lambası) yalnız yerel `oneriler` dalında.
