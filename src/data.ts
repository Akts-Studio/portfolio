// Sitenin içeriği. Türkçe asıl metin; İngilizce eşler aşağıda, icerik("en") ile üstüne yazılır.
// Görsel yolları public/ altına göredir; çizerken varlik() ile tabana bağlanır.
export type Dil = "tr" | "en";
export interface Rol { ad: string; tam?: string; rol: string; aktif?: boolean; url?: string; logo?: string; zemin?: string; metin?: string; d: string; etiket?: string[] }
export interface Is { ad: string; repo?: string; dil?: string; guncel?: string; logo?: string; tur: string; renk: string; url: string; d: string; sayi?: string; shot?: string; durum?: [string, string] }
export interface Canli { ad: string; rol: string; url: string; renk: string; logo: string; genis?: boolean; ozet: string; baslik: string; madde: string[]; sayilar: [string, string][]; yigin: string[]; ekran: string; tel?: string; kayar?: boolean; telVideo?: boolean; dongu?: string[]; hedef?: [number, number][]; kod?: string }
export interface Beceri { ad: string; ikon: string; renk: string; oge: string[]; nerede: string }

export const ROLLER: Rol[] = [
  { ad: "PaketSoft", rol: "Kurucu & Developer", aktif: true, url: "https://paketsoft.com", logo: "assets/paketsoft.svg", zemin: "#c2410c", metin: "#fff4ec",
    d: "İşletmelerin kendi online mağazasını açtığı e-ticaret altyapısı: 30 hazır sektör teması, tasarım düzenleyici, sipariş ve stok yönetimi, müşteri paneli. Ödeme, kargo, muhasebe ve SMS dahil 66+ entegrasyon, %0 satış komisyonu; kendi sunucumda çalışıyor.",
    etiket: ["E-ticaret", "Next.js", "PostgreSQL"] },
  { ad: "BlankReel", rol: "Developer", aktif: true, url: "https://blankreel.com", logo: "assets/blankreel.svg", zemin: "#e4e4e7", metin: "#0a0a0a",
    d: "Kodla kısa video üreten bir SaaS: TikTok, Shorts ve Reels için dikey videoyu API’den tek istekle render ediyor. Next.js, Remotion ve Supabase üzerinde çalışıyorum.",
    etiket: ["SaaS", "Remotion", "API"] },
  { ad: "TrPrac", rol: "Owner", logo: "assets/trprac.webp",
    d: "Practice sunucusunu sıfırdan kurup yönettim: oyun modları, queue ve maç sistemi, ekip organizasyonu ve altyapı. Bir sunucuyu ayakta tutmanın koddan çok daha fazlası olduğunu burada öğrendim." },
  { ad: "wrus.net", rol: "Developer", logo: "assets/wrus.webp",
    d: "Sunucunun developer ekibindeydim; plugin geliştirme ve oyun içi sistemler üzerine çalıştım. Farklı bir ekiple çalışmanın nasıl olduğunu görmek iyi geldi." },
];
export const ISLER: Is[] = [
 {
  "ad": "Aktaş Mail",
  "repo": "Akts-Studio/aktas-mail",
  "dil": "TypeScript",
  "guncel": "Kasım 2026",
  "logo": "assets/logo/mail.svg",
  "tur": "Açık kaynak",
  "renk": "#4d90ff",
  "url": "https://mail.akts.tr",
  "d": "Kendi sunucumda çalışan e-posta uygulaması. Passkey ile parolasız giriş, sandbox'ta açılan güvenli okuyucu, anlık bildirim.",
  "sayi": "Postfix + Dovecot"
 },
 {
  "ad": "Türkçe Spam Modeli",
  "repo": "Akts-Studio/turkce-spam-modeli",
  "dil": "Python",
  "guncel": "Eylül 2026",
  "logo": "assets/logo/spam.svg",
  "tur": "Açık kaynak",
  "renk": "#26c281",
  "url": "https://github.com/Akts-Studio/turkce-spam-modeli",
  "d": "Türkçe e-postalar için spam sınıflandırıcı. ONNX olarak dağıtılıyor; Aktaş Mail'de üretimde.",
  "sayi": "%97,1 doğruluk"
 },
 {
  "ad": "HL-PULSE",
  "repo": "eymenaktas/TeknoAIHL-Pulse",
  "dil": "Python",
  "guncel": "Ağustos 2026",
  "logo": "assets/logo/hlpulse.svg",
  "tur": "Açık kaynak",
  "renk": "#ff5c7a",
  "url": "https://github.com/eymenaktas/TeknoAIHL-Pulse",
  "d": "12 derivasyonlu EKG'den aritmi sınıflandırma; saliency haritasıyla modelin nereye baktığını gösteriyor. TEKNOFEST 2026.",
  "sayi": "macro F1 0,83"
 },
 {
  "ad": "MNIST",
  "repo": "eymenaktas/mnist-rakam-tanima",
  "dil": "Jupyter Notebook",
  "guncel": "Ekim 2026",
  "logo": "assets/logo/mnist.svg",
  "tur": "Açık kaynak",
  "renk": "#f5a23a",
  "url": "https://github.com/eymenaktas/mnist-rakam-tanima",
  "d": "Aynı veride MLP ve CNN karşılaştırması; Gradio ile canlı demo.",
  "sayi": "%99,41 test"
 },
 {
  "ad": "StudyTrack",
  "durum": ["#cce0d4", "#16241b"],
  "logo": "assets/logo/studytrack.webp",
  "tur": "Android",
  "renk": "#cde0d4",
  "url": "https://studytrack.tr",
  "d": "Pomodoro, günlük hedef ve seri. Widget'lar ve Galaxy Watch uygulaması.",
  "sayi": "Expo + RN",
  "shot": "assets/shots/studytrack.jpg"
 },
 {
  "ad": "MehtApp",
  "logo": "assets/logo/mehtapp.svg",
  "tur": "Android",
  "renk": "#0b3b2e",
  "url": "https://ezan.akts.tr",
  "d": "Reklamsız, hesapsız namaz vakti. Diyanet'in ilçe tablosu, internetsiz çalışıyor.",
  "sayi": "Kilit ekranı",
  "shot": "assets/shots/mehtapp.jpg"
 },
 {
  "ad": "Aktaş Fit",
  "durum": ["#0b0b0b", "#f5f5f7"],
  "logo": "assets/logo/fit.svg",
  "tur": "Android",
  "renk": "#2a0b0b",
  "url": "https://fit.akts.tr",
  "d": "Yağ yakarken kası korumak için. Tabağın fotoğrafından kalemleri ve gramı çıkarıyor.",
  "sayi": "Fotoğraftan kalori",
  "shot": "assets/shots/aktasfit.jpg"
 },
 {
  "ad": "BlankReel",
  "logo": "assets/logo/blankreel.svg",
  "tur": "SaaS",
  "renk": "#e4e4e7",
  "url": "https://blankreel.com",
  "d": "TikTok, Shorts ve Reels için dikey videoyu API'den tek istekle render ediyor.",
  "sayi": "1080p 60 FPS"
 },
 {
  "ad": "OyunHub",
  "logo": "assets/logo/oyunhub.svg",
  "tur": "Site",
  "renk": "#ff4d1f",
  "url": "https://oyun.akts.tr",
  "d": "En çok oynanan 20 oyunluk Türkçe portal; bir kısmını sıfırdan yazdım.",
  "sayi": "20 oyun"
 },
 {
  "ad": "kare-kare",
  "repo": "eymenaktas/karekare",
  "dil": "HTML",
  "guncel": "Kasım 2026",
  "logo": "assets/logo/karekare.svg",
  "tur": "Claude Code skill",
  "renk": "#7a66ff",
  "url": "https://github.com/eymenaktas/karekare",
  "d": "HTML sahnelerinden sese kilitli, kare kare video üreten skill. Sesi TTS ile yazdırıyor, Whisper ile hizalıyor, ffmpeg ile birleştiriyor.",
  "sayi": "HTML → video"
 },
 {
  "ad": "Claude VR",
  "repo": "eymenaktas/claude-vr",
  "dil": "JavaScript",
  "guncel": "Kasım 2026",
  "logo": "assets/logo/claudevr.svg",
  "tur": "Açık kaynak",
  "renk": "#e8743b",
  "url": "https://github.com/eymenaktas/claude-vr",
  "d": "Meta Quest için sesli Claude Code: dikte, sesli yanıt ve “Hey Claude”, oyun oynarken bile. Resmî değil, topluluk projesi.",
  "sayi": "Meta Quest"
 },
 {
  "ad": "Alev",
  "repo": "eymenaktas/alev",
  "dil": "Python",
  "guncel": "Kasım 2026",
  "logo": "assets/logo/alev.svg",
  "tur": "Açık kaynak",
  "renk": "#ff6a3d",
  "url": "https://github.com/eymenaktas/alev",
  "d": "Sıfırdan eğittiğim küçük kodlama modelleri, AlevPython ve AlevWeb, ve ateş maskotlu bir komut satırı aracı.",
  "sayi": "Mini modeller"
 },
 {
  "ad": "Batarya soğutma",
  "repo": "eymenaktas/batarya-sogutma",
  "dil": "HTML",
  "guncel": "Kasım 2026",
  "logo": "assets/logo/batarya.svg",
  "tur": "Donanım",
  "renk": "#4fd16a",
  "url": "https://github.com/eymenaktas/batarya-sogutma",
  "d": "Elektrikli araç bataryası için pompalı otomatik soğutma; aynı işi klasik kontrolle ve makine öğrenmesiyle yapan Arduino kodu.",
  "sayi": "Arduino"
 },
 {
  "ad": "akts.tr",
  "repo": "Akts-Studio/akts-landing",
  "guncel": "Aralık 2026",
  "logo": "assets/logo/akts.svg?v=5",
  "tur": "Açık kaynak",
  "renk": "#141414",
  "url": "https://akts.tr",
  "d": "Alan adı altındaki tüm siteleri ve servisleri toplayan karşılama sayfası.",
  "sayi": "React"
 }
];
// Yayındaki işler. Ekranlar 12 Aralık 2026'da canlı sitelerden çekildi.
export const CANLI: Canli[] = [
  { ad: "PaketSoft", rol: "Kurucu ve developer", url: "https://paketsoft.com", renk: "#e0651f", logo: "assets/logo/paketsoft.svg",
    ozet: "İşletmelerin kendi online mağazasını açtığı e-ticaret altyapısı. Ücretsiz alt alan adıyla başlanıyor, istenince kendi alan adına bağlanıyor.",
    baslik: "Yaptıklarım",
    madde: ["Mağaza vitrini, mağaza paneli ve developer API’si", "30 hazır sektör teması ve tasarım düzenleyici", "Ödeme, kargo, muhasebe ve SMS dahil 66+ entegrasyon"],
    sayilar: [["30", "hazır tema"], ["66+", "entegrasyon"], ["%0", "satış komisyonu"]],
    yigin: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Tailwind CSS", "GSAP", "three.js"],
    ekran: "assets/shots/paketsoft.webp", tel: "assets/shots/paketsoft-mobil.webp",
    dongu: ["assets/shots/loop/paketsoft-1.webp", "assets/shots/loop/paketsoft-2.webp", "assets/shots/loop/paketsoft-3.webp", "assets/shots/loop/paketsoft-4.webp"], hedef: [[.39, .69], [.45, .42], [.48, .28], [.27, .55]] },
  { ad: "Avantaj Depo", rol: "PaketSoft ile kurulan mağaza ve stok uygulaması", url: "https://avantajdepo.com", renk: "#ff7a00", logo: "assets/logo/avantajdepo.webp", genis: true,
    ozet: "Elektrikli el aletleri, banyo, bahçe ve güvenlik ürünleri satan mağaza; PaketSoft’un üzerinde yayında. Mağazanın yanında ekibin stok tuttuğu özel bir uygulama da yazdım. Dizüstündeki ekran sitenin baştan sona bugünkü hâli.",
    baslik: "Mağazada",
    madde: ["Einhell, Bosch, VitrA, Grohe ve Kärcher dahil marka vitrinleri", "Kategori sayfaları, kampanyalar ve havale/EFT’ye %5 indirim", "Mobilde alt menü, barkodla arama ve hızlı iletişim", "Ekibe özel stok uygulaması: iOS, Android ve masaüstünde kamerayla barkod okutup sayım, depolar arası sevk ve ürün sorgulama"],
    sayilar: [["6", "kategori"], ["12", "marka"], ["%5", "havale indirimi"]],
    yigin: ["PaketSoft", "Mobil uyumlu tema", "Expo", "React Native"],
    ekran: "assets/shots/avantaj-uzun.webp", kayar: true, tel: "assets/shots/avantaj-mobil.webp",
    hedef: [[.5, .35], [.3, .55], [.68, .5], [.45, .62], [.55, .4]] },
  { ad: "BlankReel", rol: "Developer", url: "https://blankreel.com", renk: "#f5c518", logo: "assets/logo/blankreel.svg",
    ozet: "Kodla kısa video üreten API. Sahneleri JSON olarak gönderiyorsun; TikTok, Shorts ve Reels için hazır dikey video dönüyor.",
    baslik: "Üründe",
    madde: ["Tek istekle render eden REST API ve hazır şablonlar", "n8n, Make ve Zapier ile otomasyon", "Ajanlar için MCP bağlantısı"],
    sayilar: [["1080p", "dikey video"], ["60", "FPS"]],
    yigin: ["Next.js", "Remotion", "Supabase", "TypeScript"],
    ekran: "assets/shots/blankreel.webp", tel: "assets/shots/blankreel-tel.webp", telVideo: true,
    dongu: ["assets/shots/loop/blankreel-1.webp", "assets/shots/loop/blankreel-2.webp", "assets/shots/loop/blankreel-3.webp"], hedef: [[.93, .12], [.83, .72], [.55, .72]],
    kod: `<b>POST</b> /api/v1/render\n{\n  <u>"template_id"</u>: <em>"tpl_official_storytelling"</em>,\n  <u>"scenes"</u>: [{\n    <u>"text"</u>: <em>"In 1994, a deep-sea diver…"</em>,\n    <u>"duration"</u>: 5.3\n  }]\n}` },
  { ad: "akts.tr", rol: "Tasarım ve kod", url: "https://akts.tr", renk: "#e0453a", logo: "assets/logo/akts.svg?v=5",
    ozet: "Akts Studio’nun ana sayfası: yayındaki uygulamalar, siteler ve servisler tek yerde, her biri gerçek ekranıyla.",
    baslik: "Yaptıklarım",
    madde: ["Uygulamaları telefon ekranlarıyla gösteren vitrin", "Açık ve koyu tema, mobil menü", "main’e her push’ta GitHub Actions ile otomatik yayın"],
    sayilar: [],
    yigin: ["React 19", "Vite", "TypeScript", "Tailwind CSS"],
    ekran: "assets/shots/akts.webp", tel: "assets/shots/mehtapp.jpg",
    dongu: ["assets/shots/loop/akts-1.webp", "assets/shots/loop/akts-2.webp", "assets/shots/loop/akts-3.webp"], hedef: [[.86, .11], [.5, .72], [.24, .8]] },
];
// GitHub'daki depolarımın dil dağılımı (profil istatistiği, Aralık 2026)
export const DILLER: [string, number, string][] = [["HTML", 46.2, "#e34c26"], ["TypeScript", 20.3, "#3178c6"], ["CSS", 12.5, "#663399"], ["Python", 11.2, "#3572a5"], ["JavaScript", 6.2, "#f1e05a"], ["Java", 1.9, "#b07219"], ["Diğer", 1.7, "#8b8b93"]];
export const IKON: Record<string, string> = {
  web: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  mobil: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  ml: '<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="12" r="2"/><path d="M8 6.5 16 11M8 17.5l8-4.5M6 8v8"/>',
  sunucu: '<rect x="3.5" y="4" width="17" height="7" rx="2"/><rect x="3.5" y="13" width="17" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  mc: '<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9.5 4.5 2.5-4.5 2.5Z"/>',
  ai: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/>',
  donanim: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
};
export const BECERI: Beceri[] = [
  { ad: "Web", ikon: "web", renk: "#4d90ff", oge: ["TypeScript", "JavaScript", "React", "Next.js", "Vite", "Tailwind CSS", "GSAP", "three.js", "HTML ve CSS"], nerede: "PaketSoft, akts.tr, bu sayfa" },
  { ad: "Android", ikon: "mobil", renk: "#3ddc84", oge: ["Kotlin", "Jetpack Compose", "Expo", "React Native", "Wear OS", "Gradle"], nerede: "MehtApp, Aktaş Fit, StudyTrack ve saat uygulaması" },
  { ad: "Makine öğrenmesi", ikon: "ml", renk: "#ff7a93", oge: ["Python", "PyTorch", "NumPy", "ONNX", "Jupyter", "Gradio"], nerede: "Türkçe spam modeli, HL-PULSE, MNIST, Alev" },
  { ad: "Sunucu ve altyapı", ikon: "sunucu", renk: "#9aa7ff", oge: ["Node.js", "PostgreSQL", "MySQL", "Redis", "Postfix", "Dovecot", "Docker", "Linux", "GitHub Actions"], nerede: "Aktaş Mail, PaketSoft’un sunucuları, otomatik yayınlar" },
  { ad: "Minecraft", ikon: "mc", renk: "#7bc96f", oge: ["Java", "Eklenti geliştirme", "Sunucu kurulumu", "Ekip yönetimi"], nerede: "TrPrac, wrus.net; kod yazmaya burada başladım" },
  { ad: "Video ve otomasyon", ikon: "video", renk: "#f5c518", oge: ["Remotion", "ffmpeg", "Headless Chrome", "TTS", "Whisper"], nerede: "BlankReel, kare-kare" },
  { ad: "Yazdığım skill ve araçlar", ikon: "ai", renk: "#ff9a6b", oge: ["Claude Code skill’leri", "MCP", "Sesli komut", "Ajan araçları"], nerede: "kare-kare, Claude VR, Kovan" },
  { ad: "Donanım", ikon: "donanim", renk: "#9ff57a", oge: ["Arduino", "C++", "Sensörler", "Pompa kontrolü"], nerede: "Elektrikli araç bataryası için soğutma" },
];
export const ADIMLAR: [string, string][] = [
  ["Önce kendi ihtiyacım", "Çoğu iş benim bir derdimden çıkıyor. Mail sunucum spam alınca Türkçe spam modelini yazdım; şimdi Aktaş Mail’de çalışıyor."],
  ["Hızlı dene", "Uzun plan yerine AI ile hızlıca bir sürüm çıkarıyorum. Çalışanı tutuyor, gerisini atıyorum."],
  ["Ölç", "Modeli test setinde, siteyi gerçek ekranlarda deniyorum. Bu sayfadaki sayılar oradan: %97,1, macro F1 0,83, %99,41."],
  ["Kendi sunucumda yayınla", "Siteler ve servisler yönettiğim sunucularda; akts.tr ve PaketSoft’ta main’e her push GitHub Actions ile yayına çıkıyor."],
];
export const BAG: [string, string, string][] = [
  ["Mail", "eymen@akts.tr", "mailto:eymen@akts.tr"],
  ["GitHub", "eymenaktas", "https://github.com/eymenaktas"],
  ["Stüdyo", "Akts Studio", "https://github.com/Akts-Studio"],
  ["Discord", "nemy", "https://discord.com/users/1507392064206278919"],
  ["Ana site", "akts.tr", "https://akts.tr"],
];

export const AY_EN: Record<string, string> = { Ocak: "January", Şubat: "February", Mart: "March", Nisan: "April", Mayıs: "May", Haziran: "June", Temmuz: "July", Ağustos: "August", Eylül: "September", Ekim: "October", Kasım: "November", Aralık: "December" };
export const ROLLER_EN: Record<string, Partial<Rol>> = {
  PaketSoft: { rol: "Founder & developer", etiket: ["E-commerce", "Next.js", "PostgreSQL"],
    d: "The e-commerce platform businesses use to open their own online store: 30 ready-made industry themes, a design editor, order and stock management, a customer area. 66+ integrations including payments, shipping, accounting and SMS, 0% sales commission; it runs on my own server." },
  BlankReel: { rol: "Developer", etiket: ["SaaS", "Remotion", "API"],
    d: "A SaaS that makes short videos with code: it renders vertical video for TikTok, Shorts and Reels from a single API request. I work on Next.js, Remotion and Supabase." },
  TrPrac: { rol: "Owner",
    d: "I built and ran a practice server from scratch: game modes, the queue and match system, team organisation and infrastructure. This is where I learned that keeping a server alive takes far more than code." },
  "wrus.net": { rol: "Developer",
    d: "I was on the server’s developer team, working on plugin development and in-game systems. It was good to see what working with a different team is like." },
};
export const ISLER_EN: Record<string, Partial<Is>> = {
  "Aktaş Mail": { tur: "Open source", d: "An email app running on my own server. Passwordless sign-in with passkeys, a reader that opens mail in a sandbox, instant notifications." },
  "Türkçe Spam Modeli": { ad: "Turkish Spam Model", tur: "Open source", d: "A spam classifier for Turkish email. Shipped as ONNX; in production in Aktaş Mail.", sayi: "97.1% accuracy" },
  "HL-PULSE": { tur: "Open source", d: "Arrhythmia classification from 12-lead ECG, with a saliency map showing where the model looks. TEKNOFEST 2026.", sayi: "macro F1 0.83" },
  MNIST: { tur: "Open source", d: "An MLP and a CNN compared on the same data, with a live Gradio demo.", sayi: "99.41% test" },
  StudyTrack: { d: "Pomodoro, a daily goal and streaks. Widgets and a Galaxy Watch app." },
  MehtApp: { d: "Prayer times with no ads and no account. Uses the Diyanet district table and works offline.", sayi: "Lock screen" },
  "Aktaş Fit": { d: "For keeping muscle while burning fat. It reads the items and grams off a photo of your plate.", sayi: "Calories from a photo" },
  BlankReel: { d: "Renders vertical video for TikTok, Shorts and Reels from a single API request." },
  OyunHub: { tur: "Site", d: "A Turkish portal with the 20 most played games; I wrote some of them from scratch.", sayi: "20 games" },
  "kare-kare": { d: "A skill that turns HTML scenes into frame-by-frame video locked to the audio. It writes the voice with TTS, aligns it with Whisper and joins it with ffmpeg." },
  "Claude VR": { tur: "Open source", d: "Voice Claude Code for Meta Quest: dictation, spoken replies and “Hey Claude”, even while gaming. Unofficial, a community project." },
  Alev: { tur: "Open source", d: "Small coding models I trained from scratch, AlevPython and AlevWeb, plus a command-line tool with a fire mascot.", sayi: "Mini models" },
  "Batarya soğutma": { ad: "Battery cooling", tur: "Hardware", d: "Automatic pump cooling for an electric vehicle battery; Arduino code that does the same job with classic control and with machine learning." },
  "akts.tr": { tur: "Open source", d: "The landing page that brings together every site and service under the domain." },
};
export const CANLI_EN: Record<string, Partial<Canli>> = {
  PaketSoft: { rol: "Founder and developer", baslik: "What I built",
    ozet: "The e-commerce platform businesses use to open their own online store. You start on a free subdomain and connect your own domain when you want.",
    madde: ["Storefront, store dashboard and developer API", "30 ready-made industry themes and a design editor", "66+ integrations including payments, shipping, accounting and SMS"],
    sayilar: [["30", "ready themes"], ["66+", "integrations"], ["0%", "sales commission"]] },
  "Avantaj Depo": { rol: "A store built with PaketSoft, plus a stock app", baslik: "In the store",
    ozet: "A store selling power tools, bathroom, garden and security products, live on PaketSoft. Alongside the store I also wrote a custom app the team keeps stock with. The laptop screen shows today’s site from top to bottom.",
    madde: ["Brand showcases including Einhell, Bosch, VitrA, Grohe and Kärcher", "Category pages, campaigns and 5% off bank transfers", "Bottom menu on mobile, barcode search and quick contact", "A custom stock app for the team: camera barcode counts, transfers between warehouses and product lookup on iOS, Android and desktop"],
    sayilar: [["6", "categories"], ["12", "brands"], ["5%", "transfer discount"]], yigin: ["PaketSoft", "Mobile-friendly theme", "Expo", "React Native"] },
  BlankReel: { rol: "Developer", baslik: "In the product",
    ozet: "An API that makes short video with code. You send the scenes as JSON; you get back a vertical video ready for TikTok, Shorts and Reels.",
    madde: ["A REST API that renders in one request, plus ready templates", "Automation with n8n, Make and Zapier", "An MCP connection for agents"],
    sayilar: [["1080p", "vertical video"], ["60", "FPS"]] },
  "akts.tr": { rol: "Design and code", baslik: "What I built",
    ozet: "Akts Studio’s home page: the apps, sites and services that are live, all in one place, each with its real screen.",
    madde: ["A showcase that shows the apps on phone screens", "Light and dark theme, mobile menu", "Automatic deploys with GitHub Actions on every push to main"] },
};
export const BECERI_EN: Record<string, Partial<Beceri>> = {
  Web: { oge: ["TypeScript", "JavaScript", "React", "Next.js", "Vite", "Tailwind CSS", "GSAP", "three.js", "HTML and CSS"], nerede: "PaketSoft, akts.tr, this page" },
  Android: { nerede: "MehtApp, Aktaş Fit, StudyTrack and the watch app" },
  "Makine öğrenmesi": { ad: "Machine learning", nerede: "Turkish spam model, HL-PULSE, MNIST, Alev" },
  "Sunucu ve altyapı": { ad: "Servers and infrastructure", nerede: "Aktaş Mail, PaketSoft’s servers, automatic deploys" },
  Minecraft: { oge: ["Java", "Plugin development", "Server setup", "Team management"], nerede: "TrPrac, wrus.net; this is where I started coding" },
  "Video ve otomasyon": { ad: "Video and automation", nerede: "BlankReel, kare-kare" },
  "Yazdığım skill ve araçlar": { ad: "Skills and tools I wrote", oge: ["Claude Code skills", "MCP", "Voice commands", "Agent tools"], nerede: "kare-kare, Claude VR, Kovan" },
  Donanım: { ad: "Hardware", oge: ["Arduino", "C++", "Sensors", "Pump control"], nerede: "Cooling for an electric vehicle battery" },
};
export const ADIMLAR_EN: [string, string][] = [
  ["My own need first", "Most projects start from a problem of mine. When my mail server got spam, I wrote the Turkish spam model; it now runs in Aktaş Mail."],
  ["Try it fast", "Instead of a long plan, I get a version out quickly with AI. I keep what works and throw out the rest."],
  ["Measure", "I test models on a test set and sites on real screens. The numbers on this page come from there: 97.1%, macro F1 0.83, 99.41%."],
  ["Ship on my own server", "Sites and services run on servers I manage; on akts.tr and PaketSoft every push to main goes live through GitHub Actions."],
];
export const BAG_EN: Record<string, string> = { Mail: "Mail", GitHub: "GitHub", Stüdyo: "Studio", Discord: "Discord", "Ana site": "Main site" };


/** Seçilen dilde içerik. Her çağrı kendi kopyasını döner; Türkçe asıl veri değişmez. */
export function icerik(dil: Dil) {
  const kopya = <T,>(v: T): T => structuredClone(v);
  const roller = kopya(ROLLER), isler = kopya(ISLER), canli = kopya(CANLI), beceri = kopya(BECERI);
  let adimlar = kopya(ADIMLAR), bag = kopya(BAG), diller = kopya(DILLER);
  if (dil === "en") {
    // ad değişmeden önce eşleşsin diye her biri kendi Türkçe adıyla aranır
    const es = <T extends { ad: string }>(arr: T[], map: Record<string, Partial<T>>) => arr.forEach((o) => { const e = map[o.ad]; if (e) Object.assign(o, e); });
    es(roller, ROLLER_EN); es(canli, CANLI_EN); es(beceri, BECERI_EN);
    isler.forEach((o) => { const e = ISLER_EN[o.ad]; if (e) Object.assign(o, e); if (o.guncel) o.guncel = o.guncel.replace(/^\S+/, (a) => AY_EN[a] || a); });
    adimlar = kopya(ADIMLAR_EN);
    bag = bag.map(([k, v, u]) => [BAG_EN[k] || k, v, u]);
    diller = diller.map((d) => (d[0] === "Diğer" ? ["Other", d[1], d[2]] : d));
  }
  return { roller, isler, canli, beceri, adimlar, bag, diller };
}
export type Icerik = ReturnType<typeof icerik>;
