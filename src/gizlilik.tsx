import { createRoot } from "react-dom/client";
import "./index.css";
import { SadeSayfa } from "@/components/Sade";
import { useT } from "@/lib/site";
import { Geri } from "@/components/ikon";

const BASLIK = { tr: "Gizlilik · eymen.akts.tr", en: "Privacy · eymen.akts.tr" };

function Metin() {
  const t = useT();
  const mail = <a className="baglanti" href="mailto:eymen@akts.tr">eymen@akts.tr</a>;
  return (
    <article className="gizlilik">
      <p className="bolum-etiket">{t("Son güncelleme 18 Aralık 2026", "Last updated 18 December 2026")}</p>
      <h1>{t("Gizlilik", "Privacy")}</h1>
      <p className="gz-giris">
        {t(
          "Bu metin eymen.akts.tr için geçerli. Site statik bir sayfa: üyelik, form, yorum, analitik, reklam ve çerez yok. Senden kişisel bir veri toplanmaz.",
          "This applies to eymen.akts.tr. The site is a static page: no accounts, forms, comments, analytics, ads or cookies. No personal data is collected from you.",
        )}
      </p>

      <h2>{t("Veri sorumlusu", "Controller")}</h2>
      <p>Eymen Aktaş · {mail}</p>

      <h2>{t("Toplanmayanlar", "What is not collected")}</h2>
      <ul>
        <li>{t("Google Analytics, Plausible, Matomo ya da başka bir analitik aracı", "Google Analytics, Plausible, Matomo or any other analytics tool")}</li>
        <li>{t("Reklam ağı, piksel ya da yeniden hedefleme etiketi", "Ad networks, pixels or retargeting tags")}</li>
        <li>{t("Çerez, hiçbir türü", "Cookies of any kind")}</li>
        <li>{t("İletişim formu, bülten kaydı ya da üyelik", "Contact forms, newsletter sign-ups or accounts")}</li>
      </ul>

      <h2>{t("Tarayıcında kalanlar", "What stays in your browser")}</h2>
      <p>
        {t(
          "Seçtiğin dil ve tema, bir sonraki ziyarette hatırlanması için tarayıcının yerel deposunda (localStorage) iki küçük kayıt olarak tutulur: eymen-dil ve eymen-tema. Bu kayıtlar cihazından çıkmaz, sunucuya gönderilmez; tarayıcının site verilerini silerek kaldırabilirsin.",
          "The language and theme you pick are kept as two small entries in your browser’s local storage (localStorage), eymen-dil and eymen-tema, so they are remembered next time. They never leave your device and are not sent to any server; clearing the site data in your browser removes them.",
        )}
      </p>

      <h2>{t("Discord kartı", "Discord card")}</h2>
      <p>
        {t(
          "Hakkında bölümündeki Discord kartı, Eymen’in Discord durumunu göstermek için akts.tr’deki kendi API’mize istek atar. Bu istek senin hakkında bir şey göndermez; yanıtta yalnız Eymen’in herkese açık profil bilgisi gelir.",
          "The Discord card in the About section requests Eymen’s Discord status from our own API on akts.tr. The request sends nothing about you; the reply only carries Eymen’s public profile.",
        )}
      </p>

      <h2>{t("Yazı tipleri ve dış kaynaklar", "Fonts and third parties")}</h2>
      <p>
        {t(
          "Sayfa cihazının kendi sistem yazı tipini kullanır; Google Fonts veya başka bir yazı tipi servisine istek gitmez. Görseller ve betikler aynı sunucudan gelir.",
          "The page uses your device’s own system font; no request goes to Google Fonts or any other font service. Images and scripts are served from the same server.",
        )}
      </p>

      <h2>{t("Sunucu kayıtları ve Cloudflare", "Server logs and Cloudflare")}</h2>
      <p>
        {t(
          "Site Türkiye’de barındırılan bir sunucuda nginx ile yayımlanıyor; erişim kayıtları on dört gün saklanıp siliniyor. Alan adı Cloudflare üzerinden geçtiği için istekler önce Cloudflare’ın yurt dışındaki uç sunucularına ulaşıyor.",
          "The site is served by nginx on a server hosted in Türkiye; access logs are kept for fourteen days and then deleted. The domain goes through Cloudflare, so requests first reach Cloudflare’s edge servers abroad.",
        )}
      </p>

      <h2>{t("Tam metin", "Full policy")}</h2>
      <p>
        {t(
          "Bu site akts.tr alan adının parçası. Sunucu kayıtları, Cloudflare, yurt dışına aktarım ve KVKK m.11 haklarını içeren eksiksiz metin tek yerde tutuluyor ve bu siteyi de kapsıyor:",
          "This site is part of the akts.tr domain. The complete text, covering server logs, Cloudflare, transfers abroad and your rights under KVKK art. 11, is kept in one place and covers this site too:",
        )}{" "}
        <a className="baglanti" href="https://akts.tr/gizlilik.html">{t("akts.tr gizlilik metni", "akts.tr privacy policy")}</a>.
      </p>

      <h2>{t("İletişim", "Contact")}</h2>
      <p>{t("Her soru için:", "For any question:")} {mail}</p>

      <a className="gz-don" href="./"><Geri className="size-4" />{t("Ana sayfaya dön", "Back to the home page")}</a>
    </article>
  );
}

createRoot(document.getElementById("kok")!).render(<SadeSayfa ana="./" baslik={BASLIK}><Metin /></SadeSayfa>);
