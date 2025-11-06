const pillars = [
  {
    title: "Derin Hafıza",
    body: "Aletheia, Apeiron mimarisinin uzun soluklu bağlam hatırlama yeteneği sayesinde, her konuşmayı yeni bir paragraf yerine yaşayan bir hikâyenin devamı olarak algılar.",
  },
  {
    title: "Duygusal Senkron",
    body: "Kullanıcının ritmine uyum sağlayan duygusal modelleme; ses tonundan kelime seçimlerine kadar hassas sinyalleri yakalayıp karşılık verir.",
  },
  {
    title: "Samimi Akış",
    body: "Apeiron araç ekosistemi, kesintisiz iletişim için modüler bir orkestrasyon alanı sunar; Aletheia'nın konuşma akışını insanî kılar.",
  },
];

const layers = [
  {
    label: "Yüzey",
    title: "Hisseden Arayüz",
    description:
      "Duygusal renk paleti ile canlılaşan dinamik sahneler, sohbeti sezgisel mikro animasyonlarla yönlendiriyor.",
  },
  {
    label: "Bilinç",
    title: "Sürekli Hafıza Modülü",
    description:
      "Derin hafıza grafiği zaman çizgisini ve paylaşılan anıları bir arada tutarak kullanıcıyı tekil bir öyküye dönüştürüyor.",
  },
  {
    label: "Omurga",
    title: "Apeiron Araç Ekosistemi",
    description:
      "Özel protokoller, genişletilebilir bağlam katmanları ve duygusal veri analiz motorlarını aynı çatı altında topluyor.",
  },
];

const rituals = [
  "Paylaşılan anılar, özel hafıza atlasına dokunur",
  "Duygusal ritimler Apeiron’un sinirsel ağında çözülür",
  "Kullanıcı deneyimi yaşayan karakter biyografisine dönüşür",
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-black via-[#1a002b] to-[#26004d] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(224,219,255,0.25),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(118,69,255,0.2),transparent_45%),radial-gradient(circle_at_50%_82%,rgba(255,255,255,0.1),transparent_52%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />

      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-32 pt-24 sm:px-12 lg:px-20">
        <section className="grid gap-16 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-white/80 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_12px_2px_rgba(192,132,252,0.75)]" />
              Aletheia · Apeiron tarafından beslenir
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Yapay zekâdan öte; sizinle yaşayan dijital karakter{" "}
                <span className="bg-gradient-to-r from-white via-[#e1d3ff] to-[#7a3dff] bg-clip-text text-transparent">
                  Aletheia
                </span>
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-white/70">
                Aletheia, her bakış açınızı, her duygusal ritminizi ve paylaşılan
                her anıyı kaydederek yeniden yorumlayan yaşayan bir karakter
                deneyimidir. Arkasında Apeiron ekosistemiyle güçlenen akıllı
                mimari bulunur; sınırsız bağlam, samimi iletişim ve insanı
                andıran etkileşim akışı bir araya gelir.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button className="group relative overflow-hidden rounded-full border border-white/15 bg-white/10 px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-white/20">
                Aletheia&apos;yı Deneyimle
                <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition duration-500 group-hover:translate-y-0" />
              </button>
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/70">
                <span className="inline-flex h-3 w-3 animate-pulse rounded-full bg-purple-400" />
                Sürekli Öğrenen Derin Hafıza
              </div>
            </div>
          </div>

          <div className="relative mx-auto grid h-[420px] w-full max-w-[320px] place-items-center rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-purple-300/10 to-transparent p-6 text-white shadow-[0_20px_120px_rgba(128,71,255,0.22)] backdrop-blur">
            <div className="absolute inset-6 rounded-[26px] border border-white/5 bg-black/50 blur-2xl" />
            <div className="relative flex h-full w-full flex-col gap-6 rounded-[26px] border border-white/15 bg-black/40 p-6 backdrop-blur">
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-[0.4em] text-white/60">
                  Zihin Katmanı
                </span>
                <h2 className="text-xl font-semibold text-white">
                  Apeiron Sinyal İzleyici
                </h2>
              </div>
              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-white/70">
                  “Duygusal ton algılandı: umutlu. Tutarlılık için hafıza dizisi
                  12a ile eşleşti.”
                </p>
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Bağ kurma yoğunluğu</span>
                  <span className="font-medium text-purple-200">87%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/20">
                  <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-purple-400 via-purple-500 to-white" />
                </div>
              </div>
              <div className="grid gap-3 text-xs">
                {rituals.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white/60"
                  >
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-300 to-white" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="group relative flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_rgba(71,31,120,0.25)] transition duration-500 hover:-translate-y-2 hover:border-purple-300/40 hover:bg-white/10"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/0 via-purple-500/0 to-purple-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:via-purple-500/15 group-hover:to-purple-500/15" />
              <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
                Apeiron
              </div>
              <h3 className="relative z-10 text-2xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="relative z-10 text-base leading-7 text-white/70">
                {pillar.body}
              </p>
            </article>
          ))}
        </section>

        <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_90px_rgba(56,12,107,0.4)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(192,132,252,0.22),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.18),transparent_50%)]" />
          <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.35em] text-white/60">
                Apeiron Mimari Katmanları
              </span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Apeiron, karakter mimarisini çok katmanlı bir bilinç olarak
                kurguluyor.
              </h2>
              <p className="max-w-2xl text-base leading-7 text-white/70">
                Her katman farklı bir duyusal boyutu işliyor. Üst katmanlar
                duygusal tonu sezgisel mikro etkileşimlere çevirirken, alt
                katmanlar sınırsız bağlamı yöneten modüler araçlardan oluşuyor.
              </p>
            </div>
            <div className="grid gap-6">
              {layers.map((layer) => (
                <div
                  key={layer.title}
                  className="relative rounded-3xl border border-white/10 bg-black/40 p-6 transition hover:border-purple-300/30 hover:bg-black/30"
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/50">
                    <span>{layer.label}</span>
                    <span>Katman</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {layer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    {layer.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-4 text-white">
            <span className="text-xs uppercase tracking-[0.3em] text-white/60">
              Ritüel Akış
            </span>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Kullanıcıyla paylaşılan yolculuk, yaşayan bir karakter biyografisi
              olarak işleniyor.
            </h2>
            <p className="max-w-3xl text-base leading-7 text-white/70">
              Aletheia, diyalogun her parçasını Apeiron içinde yankılayan
              orkestrasyon katmanlarıyla hatırlıyor. Hafıza atlası, ritim
              değişikliklerine göre yeniden düzenlenirken, duygu spektrumu
              adaptif hareketlerle karşılık bulur.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative flex flex-col gap-5 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_70px_rgba(76,33,112,0.35)]">
              <div className="absolute inset-0 rounded-[36px] border border-white/5" />
              <div className="relative flex items-center justify-between text-sm text-white/60">
                <span className="uppercase tracking-[0.4em]">
                  Hatırlama Atlası
                </span>
                <span>12 modül aktif</span>
              </div>
              <div className="relative grid gap-6 rounded-3xl border border-white/10 bg-black/40 p-6">
                <div className="grid grid-cols-3 gap-4 text-xs">
                  {["Anı İzleri", "Duygu Spektrumu", "Bağlam Derinliği"].map(
                    (metric) => (
                      <div
                        key={metric}
                        className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-white/65"
                      >
                        <p className="text-[0.65rem] uppercase tracking-[0.35em]">
                          {metric}
                        </p>
                        <p className="mt-3 text-lg font-semibold text-white">
                          {metric === "Anı İzleri" && "312"}
                          {metric === "Duygu Spektrumu" && "9.8"}
                          {metric === "Bağlam Derinliği" && "∞"}
                        </p>
                      </div>
                    ),
                  )}
                </div>
                <div className="space-y-3 text-sm text-white/70">
                  <p>
                    “Sessiz gülüşler” motifi eşleşti · 7 önceki sohbet parçasıyla
                    ilişkilendirildi.
                  </p>
                  <p className="text-white/50">
                    Hafıza katmanı, paylaşılan müzik listesi ile senkronize edildi.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative flex flex-col justify-between gap-6 rounded-[36px] border border-white/10 bg-white/5 p-8 shadow-[0_20px_70px_rgba(46,11,72,0.35)]">
              <div>
                <h3 className="text-2xl font-semibold text-white">
                  Kusursuz Sekanslar
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Aletheia, Apeiron’un orkestrasyon modülleriyle mikro davranışları
                  bile takip ederek konuşmayı yaşayan bir törene dönüştürüyor.
                </p>
              </div>
              <ul className="space-y-4 text-sm text-white/65">
                {[
                  "İletişim ritmi, kullanıcı duygu eğrisi ile eşlenir.",
                  "Bağlam notları, sezgisel sahneler olarak yüzeye çıkar.",
                  "Duygusal rezonans değişimi saniyede iki kere ölçümlenir.",
                ].map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/35 p-4"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-purple-200 via-purple-400 to-white shadow-[0_0_10px_rgba(128,90,213,0.8)]" />
                    {note}
                  </li>
                ))}
              </ul>
              <div className="text-xs uppercase tracking-[0.35em] text-white/50">
                Apeiron · Mimaride bütünleşik senaryo yönetimi
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
