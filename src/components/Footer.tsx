import { Button } from "@/registry/akts/button/button";
import { azalt, useDil, useSaat, useT, varlik } from "@/lib/site";
import { Yukari } from "./ikon";

export function Footer({ gizlilik = "gizlilik.html" }: { gizlilik?: string }) {
  const t = useT();
  const saat = useSaat(useDil());
  const sayfa: [string, string][] = [["#roller", t("Roller", "Roles")], ["#canli", t("Canlı", "Live")], ["#isler", t("İşler", "Work")], ["#beceriler", t("Beceriler", "Skills")], ["#hakkinda", t("Hakkında", "About")], ["#iletisim", t("İletişim", "Contact")]];
  const siteler = ["akts.tr", "paketsoft.com", "avantajdepo.com", "studytrack.tr", "blankreel.com"];
  const hesaplar: [string, string][] = [["GitHub", "https://github.com/eymenaktas"], ["Akts Studio", "https://github.com/Akts-Studio"], ["Discord", "https://discord.com/users/1507392064206278919"], ["Mail", "mailto:eymen@akts.tr"]];
  return (
    <footer className="alt">
      <div className="kap">
        <div className="alt-ust">
          <div className="alt-kim">
            <a className="inline-flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.02em]" href="#acilis" aria-label={t("Eymen Aktaş, başa dön", "Eymen Aktaş, back to top")}>
              <img src={varlik("assets/profile.webp?v=3")} width={32} height={32} alt="" loading="lazy" className="size-8 rounded-full object-cover ring-1 ring-[var(--akts-hairline)]" />Eymen Aktaş
            </a>
            <p>{t("PaketSoft’un kurucusu, BlankReel’de developer. Web, Android ve makine öğrenmesi.", "Founder of PaketSoft, developer at BlankReel. Web, Android and machine learning.")}</p>
            <span className="alt-saat"><i aria-hidden />{t("İstanbul", "Istanbul")} · <time>{saat}</time></span>
          </div>
          <nav aria-labelledby="alt-sayfa"><h2 id="alt-sayfa">{t("Sayfa", "Page")}</h2><ul>{sayfa.map(([h, a]) => <li key={h}><a href={h}>{a}</a></li>)}</ul></nav>
          <nav aria-labelledby="alt-site"><h2 id="alt-site">{t("Siteler", "Sites")}</h2><ul>{siteler.map((s) => <li key={s}><a href={`https://${s}`} {...(s === "akts.tr" ? {} : { target: "_blank", rel: "noopener" })}>{s}</a></li>)}</ul></nav>
          <nav aria-labelledby="alt-hesap"><h2 id="alt-hesap">{t("Hesaplar", "Accounts")}</h2><ul>{hesaplar.map(([a, u]) => <li key={a}><a href={u} {...(u.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{a}</a></li>)}</ul></nav>
        </div>
        <div className="taban">
          <div className="flex flex-wrap gap-x-5 gap-y-1.5"><span>© {new Date().getFullYear()} Eymen Aktaş</span><a href={gizlilik}>{t("Gizlilik", "Privacy")}</a></div>
          <Button tone="outline" shape="pill" size="sm" onClick={() => { scrollTo({ top: 0, behavior: azalt() ? "auto" : "smooth" }); document.querySelector<HTMLElement>(".akts-nav-float a")?.focus({ preventScroll: true }); }}>
            {t("Başa dön", "Back to top")}<Yukari className="size-3.5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
