// Sitenin bütün içeriği, Türkçe ve İngilizce yan yana.
export type Dil = "tr" | "en";
export type Cift = [tr: string, en: string];

export interface Calisma {
  id: string;
  ad: string;
  url: string;
  alan: string;
  rol: Cift;
  ozet: Cift;
  madde: Cift[];
  /** public/assets/sahne altındaki dosya adı (uzantısız) */
  sahne: string;
  alt: Cift;
}

export const CALISMALAR: Calisma[] = [
  {
    id: "paketsoft", ad: "PaketSoft", url: "https://paketsoft.com", alan: "paketsoft.com", sahne: "paketsoft",
    rol: ["Kurucu ve developer", "Founder and developer"],
    ozet: ["İşletmelerin kendi online mağazasını açtığı e-ticaret altyapısı. Ücretsiz alt alan adıyla başlanıyor, istenince kendi alan adına bağlanıyor.",
      "The e-commerce platform businesses use to open their own online store. You start on a free subdomain and connect your own domain when you want."],
    madde: [
      ["Mağaza vitrini, mağaza paneli ve developer API’si", "Storefront, store dashboard and developer API"],
      ["30 hazır sektör teması ve tasarım düzenleyici", "30 ready-made industry themes and a design editor"],
      ["Ödeme, kargo, muhasebe ve SMS dahil 66+ entegrasyon", "66+ integrations including payments, shipping, accounting and SMS"],
    ],
    alt: ["Turuncu bir stüdyoda kargo kolilerinin üstünde PaketSoft ana sayfasını gösteren dizüstü ve telefon", "A laptop and phone showing the PaketSoft home page on top of shipping boxes in an orange studio"],
  },
  {
    id: "avantaj", ad: "Avantaj Depo", url: "https://avantajdepo.com", alan: "avantajdepo.com", sahne: "avantaj",
    rol: ["Mağaza ve stok uygulaması", "Store and stock app"],
    ozet: ["Elektrikli el aletleri, banyo, bahçe ve güvenlik ürünleri satan mağaza. PaketSoft’un üzerinde çalışıyor.",
      "A store selling power tools, bathroom, garden and security products. It runs on PaketSoft."],
    madde: [
      ["Bosch, Einhell, VitrA, Grohe ve Kärcher dahil marka vitrinleri", "Brand showcases including Bosch, Einhell, VitrA, Grohe and Kärcher"],
      ["Ekibe özel stok uygulaması: kamerayla barkod okutup sayım ve depolar arası sevk", "A custom stock app for the team: camera barcode counts and transfers between warehouses"],
    ],
    alt: ["Mavi turuncu depo raflarında Avantaj Depo mağazasını gösteren dizüstü ve telefon", "A laptop and phone showing the Avantaj Depo store on blue and orange warehouse shelves"],
  },
  {
    id: "blankreel", ad: "BlankReel", url: "https://blankreel.com", alan: "blankreel.com", sahne: "blankreel",
    rol: ["Developer", "Developer"],
    ozet: ["Kodla kısa video üreten API. Sahneleri JSON olarak gönderiyorsun; TikTok, Shorts ve Reels için hazır dikey video dönüyor.",
      "An API that makes short video with code. You send the scenes as JSON; you get back a vertical video ready for TikTok, Shorts and Reels."],
    madde: [
      ["Tek istekle render eden REST API ve hazır şablonlar", "A REST API that renders in one request, plus ready templates"],
      ["n8n, Make ve Zapier ile otomasyon, ajanlar için MCP", "Automation with n8n, Make and Zapier, and MCP for agents"],
    ],
    alt: ["Sarı bir stüdyoda film makaralarının arasında BlankReel sitesini gösteren dizüstü ve telefon", "A laptop and phone showing the BlankReel site among film reels in a yellow studio"],
  },
  {
    id: "yorunge", ad: "Yörünge", url: "https://yorunge.akts.tr", alan: "yorunge.akts.tr", sahne: "yorunge",
    rol: ["Tarayıcıda oynanan oyun", "A game that runs in the browser"],
    ozet: ["2–4 kişinin uçan adalarda birlikte bulmaca çözüp kaçtığı macera. Quest 3S’te VR olarak, bilgisayarda ve telefonda aynı odadan oynanıyor.",
      "A co-op adventure where 2–4 people solve puzzles and escape across floating islands. Play in VR on Quest 3S, on a computer or on a phone, all in the same room."],
    madde: [
      ["Kurulum yok, oda kodunu gönderen herkes girer", "Nothing to install: anyone with the room code can join"],
      ["Sesli sohbet, muhafız dövüşleri ve üç zorluk kademesi", "Voice chat, guardian fights and three difficulty levels"],
    ],
    alt: ["Mavi gökyüzünde uçan adalar, değirmen, oyunun tilki pilotu ve Yörünge’yi gösteren dizüstü", "Floating islands, a windmill, the game’s fox pilot and a laptop showing Yörünge against a blue sky"],
  },
];

export interface Uygulama { id: string; ad: string; url: string; alan: string; sahne: string; d: Cift; alt: Cift; odak: string }
export const UYGULAMALAR: Uygulama[] = [
  { id: "mehtapp", ad: "MehtApp", url: "https://ezan.akts.tr", alan: "ezan.akts.tr", sahne: "mehtapp", odak: "49.5%",
    d: ["Reklamsız, hesapsız namaz vakti. Diyanet’in ilçe tablosuyla internetsiz çalışıyor.", "Prayer times with no ads and no account. Works offline with the Diyanet district table."],
    alt: ["Yeşil kemerler ve fenerler arasında MehtApp’i gösteren telefon", "A phone showing MehtApp among green arches and lanterns"] },
  { id: "studytrack", ad: "StudyTrack", url: "https://studytrack.tr", alan: "studytrack.tr", sahne: "studytrack", odak: "47%",
    d: ["Pomodoro, günlük hedef ve seri. Widget’ları ve Galaxy Watch uygulaması var.", "Pomodoro, a daily goal and streaks, with widgets and a Galaxy Watch app."],
    alt: ["Kitap yığınının üstünde StudyTrack’i gösteren iki telefon, yanında saat ve kalemler", "Two phones showing StudyTrack on a stack of books, with a watch and pencils"] },
  { id: "fit", ad: "Aktaş Fit", url: "https://fit.akts.tr", alan: "fit.akts.tr", sahne: "fit", odak: "49%",
    d: ["Yağ yakarken kası korumak için. Tabağın fotoğrafından yemeği ve gramını çıkarıyor.", "For keeping muscle while burning fat. It reads the food and grams off a photo of your plate."],
    alt: ["Kırmızı bir stüdyoda dambılların arasında Aktaş Fit’i gösteren telefon", "A phone showing Aktaş Fit among dumbbells in a red studio"] },
];

export interface Proje { ad: Cift; url: string; logo?: string; d: Cift; olcu?: Cift; tur: Cift }
export const PROJELER: Proje[] = [
  { ad: ["Türkçe Spam Modeli", "Turkish Spam Model"], url: "https://github.com/Akts-Studio/turkce-spam-modeli", logo: "spam.svg", tur: ["Makine öğrenmesi", "Machine learning"], olcu: ["%97,1 doğruluk", "97.1% accuracy"],
    d: ["Türkçe e-postalar için spam sınıflandırıcı. Aktaş Mail’de üretimde çalışıyor.", "A spam classifier for Turkish email, in production in Aktaş Mail."] },
  { ad: ["HL-PULSE", "HL-PULSE"], url: "https://github.com/eymenaktas/TeknoAIHL-Pulse", logo: "hlpulse.svg", tur: ["Makine öğrenmesi", "Machine learning"], olcu: ["macro F1 0,83", "macro F1 0.83"],
    d: ["12 derivasyonlu EKG’den aritmi sınıflandırma. Modelin nereye baktığını da gösteriyor. TEKNOFEST 2026.", "Arrhythmia classification from 12-lead ECG that also shows where the model looks. TEKNOFEST 2026."] },
  { ad: ["Aktaş Mail", "Aktaş Mail"], url: "https://mail.akts.tr", logo: "mail.svg", tur: ["Web uygulaması", "Web app"], 
    d: ["Kendi sunucumda çalışan e-posta uygulaması. Passkey ile parolasız giriş, sandbox’ta açılan güvenli okuyucu.", "An email app running on my own server, with passkey sign-in and a sandboxed reader."] },
  { ad: ["Akts Studio UI", "Akts Studio UI"], url: "https://ui.akts.tr", logo: "akts.svg", tur: ["Tasarım sistemi", "Design system"], olcu: ["453 bileşen", "453 components"],
    d: ["Aynı token’ları ve aynı hareketi paylaşan arayüz bileşenleri.", "Interface components that share the same tokens and the same motion."] },
  { ad: ["kare-kare", "kare-kare"], url: "https://github.com/eymenaktas/karekare", logo: "karekare.svg", tur: ["Claude Code skill’i", "Claude Code skill"],
    d: ["HTML sahnelerinden sese kilitli, kare kare video üretiyor.", "Turns HTML scenes into frame-by-frame video locked to the audio."] },
  { ad: ["Claude VR", "Claude VR"], url: "https://github.com/eymenaktas/claude-vr", logo: "claudevr.svg", tur: ["Açık kaynak", "Open source"],
    d: ["Meta Quest için sesli Claude Code. Resmî değil, topluluk projesi.", "Voice Claude Code for Meta Quest. Unofficial, a community project."] },
  { ad: ["Alev", "Alev"], url: "https://github.com/eymenaktas/alev", logo: "alev.svg", tur: ["Makine öğrenmesi", "Machine learning"],
    d: ["Sıfırdan eğittiğim küçük kodlama modelleri ve komut satırı aracı.", "Small coding models I trained from scratch, plus a command-line tool."] },
  { ad: ["Batarya soğutma", "Battery cooling"], url: "https://github.com/eymenaktas/batarya-sogutma", logo: "batarya.svg", tur: ["Donanım", "Hardware"],
    d: ["Elektrikli araç bataryası için Arduino’lu, pompalı otomatik soğutma.", "Automatic pump cooling for an electric vehicle battery, on Arduino."] },
  { ad: ["MNIST", "MNIST"], url: "https://github.com/eymenaktas/mnist-rakam-tanima", logo: "mnist.svg", tur: ["Makine öğrenmesi", "Machine learning"], olcu: ["%99,41 test", "99.41% test"],
    d: ["Aynı veride MLP ve CNN karşılaştırması, canlı demoyla.", "An MLP and a CNN compared on the same data, with a live demo."] },
];

export const BECERILER: { ad: Cift; oge: string }[] = [
  { ad: ["Web", "Web"], oge: "TypeScript, React, Next.js, Tailwind CSS, three.js" },
  { ad: ["Android", "Android"], oge: "Kotlin, Jetpack Compose, React Native, Wear OS" },
  { ad: ["Makine öğrenmesi", "Machine learning"], oge: "Python, PyTorch, NumPy, ONNX" },
  { ad: ["Sunucu", "Servers"], oge: "Node.js, PostgreSQL, Redis, Docker, Linux" },
  { ad: ["Minecraft", "Minecraft"], oge: "Java, TrPrac, wrus.net" },
];
