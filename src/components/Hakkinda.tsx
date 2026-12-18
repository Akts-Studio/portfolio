import { useT } from "@/lib/site";
import { BolumBasi, Yuksel } from "./Bolum";
import { DiscordKart } from "./Discord";

export function Hakkinda() {
  const t = useT();
  const P = [
    t(<>İki şeyin arasında gidip geliyorum: <b>Minecraft</b> ve <b>makine öğrenmesi</b>. Sunucu tarafında yıllardır varım. Plugin yazdım, sunucu kurdum, ekip yönettim. Bir işin sadece kod kısmında değil, insan ve organizasyon kısmında da bulunmuş olmak epey şey öğretti.</>,
      <>I go back and forth between two things: <b>Minecraft</b> and <b>machine learning</b>. I’ve been on the server side for years. I’ve written plugins, set up servers and led teams. Having been part of not just the code but also the people and organisation side of a project taught me a lot.</>),
    t(<>Bugün zamanımın çoğu <b>PaketSoft</b>’ta geçiyor: işletmelerin kendi mağazasını açtığı e-ticaret altyapısını kurdum ve geliştiriyorum; <a href="https://avantajdepo.com">Avantaj Depo</a> bunun üzerinde yayında. Yanında <b>BlankReel</b>’de, kodla video üreten API’nin developer’ıyım. Kod yazmaya Minecraft’ta başladım: <b>TrPrac</b>’ı kurup yönettim, <b>wrus.net</b>’in developer ekibinde eklenti yazdım.</>,
      <>Today most of my time goes into <b>PaketSoft</b>: I built and keep developing the e-commerce platform businesses use to open their own store; <a href="https://avantajdepo.com">Avantaj Depo</a> runs on it. Alongside that I’m a developer at <b>BlankReel</b>, on the API that makes video with code. I started coding in Minecraft: I founded and ran <b>TrPrac</b>, and wrote plugins on <b>wrus.net</b>’s developer team.</>),
    t(<>Diğer yarısı <b>makine öğrenmesi ve derin öğrenme</b>. Bir kavramı anladığımı düşündüğümde onu NumPy dışında bir şey kullanmadan yeniden yazıyorum. Backpropagation’ı elle uygulamak, okumaktan çok daha kalıcı oluyor. Sonrasında aynı şeyi <b>PyTorch</b> ile kurup karşılaştırıyorum.</>,
      <>The other half is <b>machine learning and deep learning</b>. When I think I’ve understood a concept, I rewrite it using nothing but NumPy. Implementing backpropagation by hand sticks far better than reading about it. Then I build the same thing with <b>PyTorch</b> and compare.</>),
    t(<>Nasıl çalıştığıma gelince: çoğunlukla <b>vibe coder</b>’ım. Uzun uzun plan yapmak yerine AI ile hızlıca deniyor, çalışanı tutup gerisini atıyorum. Hızlı sonuç veriyor; önemli olan yerlerde de altında ne döndüğünü anlamaya özen gösteriyorum.</>,
      <>As for how I work: I’m mostly a <b>vibe coder</b>. Instead of planning for ages I try things quickly with AI, keep what works and throw out the rest. It gets results fast; where it matters, I make a point of understanding what’s going on underneath.</>),
  ];
  return (
    <section className="bolum hakkinda" id="hakkinda" aria-labelledby="hakkinda-b">
      <div className="kap grid gap-[clamp(40px,6vw,88px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
        <div>
          <BolumBasi no="06" etiket={t("Hakkında", "About")} id="hakkinda-b" baslik={t("İki dünya, tek masa", "Two worlds, one desk")} />
          <div className="yazi">{P.map((p, i) => <Yuksel as="p" key={i} gecik={i * 40}>{p}</Yuksel>)}</div>
        </div>
        <div className="yan">
          <Yuksel as="figure" className="alinti">
            <blockquote>{t("“Konuşmak ucuzdur. Bana kodu göster.”", "“Talk is cheap. Show me the code.”")}</blockquote>
            <figcaption>Linus Torvalds</figcaption>
          </Yuksel>
          <Yuksel>
            <p className="bolum-etiket mb-3"><span className="dc-canli" aria-hidden />{t("Şu an Discord’da", "On Discord right now")}</p>
            <DiscordKart />
          </Yuksel>
        </div>
      </div>
    </section>
  );
}
