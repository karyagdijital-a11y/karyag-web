import Link from "next/link";
import Image from "next/image";
import {
  Recycle,
  Factory,
  ShieldCheck,
  Ship,
  ArrowRight,
  HeartHandshake,
  Tags,
  Truck,
  CheckCircle2,
} from "lucide-react";
import OliveDropIcon from "@/components/ui/OliveDropIcon";
import HeroVideoSlider from "@/components/home/HeroVideoSlider";
import CircularStorySection from "@/components/home/CircularStorySection";
import OriginStorySection from "@/components/home/OriginStorySection";
import ExportMapSection from "@/components/export/ExportMapSection";

const valuePillars = [
  {
    title: "Entegre Üretim Tesisi",
    subtitle: "Polateli / Kilis",
    desc: "Zeytinyağı sıkımı, rafinasyon, pirina işleme ve ambalajlı dolum süreçlerini tek çatı altında yönetiyoruz.",
    icon: Factory,
  },
  {
    title: "Sıfır Atık Döngüsü",
    subtitle: "Zeytin + Pirina + Enerji",
    desc: "Sıkım sonrası ortaya çıkan pirinayı işleyerek sanayi yağına ve temiz biyokütle yakıtına dönüştürüyoruz.",
    icon: Recycle,
  },
  {
    title: "Analiz & Kalite Takibi",
    subtitle: "Parti Bazlı Kontrol",
    desc: "Her üretim ve sevkiyat partisinde asitlik, peroksit ve kalite parametrelerini laboratuvar kontrolüyle belgeliyoruz.",
    icon: ShieldCheck,
  },
  {
    title: "Küresel B2B Tedarik",
    subtitle: "Dökme & Private Label",
    desc: "250 ml cam şişeden 18 L tenekeye, 1.000 L IBC’den 24 ton Flexitank’a kadar ihracata hazır lojistik sunuyoruz.",
    icon: Ship,
  },
];

const brandStories = [
  {
    badge: "ÇATI MARKA • DÖKME & ENDÜSTRİYEL",
    name: "KARYAĞ",
    logo: "/images/logo/k-siyah.png",
    mockup: "/images/mockups/marka-ailesi.jpg",
    tagline: "Entegre Tesis, Yüksek Tonajlı Tedarik & Private Label",
    story:
      "Kilis’teki üretim gücümüzün ve sıfır atık vizyonumuzun ana çatısı. Gıda fabrikaları, dolum tesisleri ve uluslararası ithalatçılar için tanker, Flexitank, IBC ve özel marka çözümleri sunar.",
    accentBorder: "hover:border-karyag-green/60",
    badgeStyle: "bg-karyag-green-light text-karyag-green",
    href: "/marka-mimarimiz#karyag",
  },
  {
    badge: "GURME SERİ • 250 ML – 5 L",
    name: "KADİVA",
    logo: "/images/logo/kadiva-logo.jpg",
    mockup: "/images/mockups/kadiva-sise.jpg",
    tagline: "Soğuk Sıkım Natürel Sızma & Erken Hasat",
    story:
      "Perakende rafları, butik şarküteriler ve ihracat pazarları için koyu cam şişe ve özel teneke ambalajlarda sunulan yüksek aromalı Kilis zeytinyağı serisi.",
    accentBorder: "hover:border-karyag-gold",
    badgeStyle: "bg-karyag-gold-light text-karyag-gold-dark",
    href: "/marka-mimarimiz#kadiva",
  },
  {
    badge: "HORECA SERİSİ • 5 L – 18 L",
    name: "KAROLİVA",
    logo: "/images/logo/karoliva-logo.jpg",
    mockup: "/images/mockups/karoliva-teneke.jpg",
    tagline: "Profesyonel Mutfaklar İçin Yüksek Isı İstikrarı",
    story:
      "Otel, restoran, catering ve gıda üreticilerinin yüksek temposuna özel geliştirilen; berrak, nötr dengeli ve yüksek ısıya dayanıklı rafine & riviera serisi.",
    accentBorder: "hover:border-karyag-steel/50",
    badgeStyle: "bg-stone-100 text-karyag-steel",
    href: "/marka-mimarimiz#karoliva",
  },
];

const b2bSolutions = [
  {
    id: "private-label",
    badge: "PRIVATE LABEL • ÖZEL MARKA ÜRETİMİ",
    title: "Kendi Markanızla Anahtar Teslim Dolum",
    desc: "Zincir marketler, distribütörler ve yabancı ithalatçılar için hedef ülke mevzuatına uygun etiketleme ile markanıza özel üretim yapıyoruz.",
    image: "/images/private-label/pl-koleksiyon.jpg",
    options: [
      "Cam Şişe: 250 ml, 500 ml, 750 ml, 1 L",
      "PET & Galon: 1 L, 2 L, 3 L, 5 L",
      "Metal Teneke: 1 L, 3 L, 5 L, 10 L, 18 L",
    ],
    ctaLabel: "Private Label Detaylarını Gör",
    ctaHref: "/private-label",
    icon: Tags,
  },
  {
    id: "bulk-supply",
    badge: "DÖKME TEDARİK • YÜKSEK TONAJ",
    title: "Tanker, Flexitank & IBC Lojistik Çözümleri",
    desc: "Ham, rafine, natürel sızma ve pirina yağlarını müşteri spesifikasyonuna uygun asitlik/peroksit değerleriyle doğrudan liman ve tesis teslimi sevk ediyoruz.",
    image: "/images/private-label/bulk-flexitank.jpg",
    options: [
      "200 Kg Gıda Varili & 1.000 L IBC Tank",
      "24 Ton Konteyner İçi Flexitank (İhracat)",
      "26 Ton Paslanmaz Gıda Tankeri (Yurt İçi)",
    ],
    ctaLabel: "Dökme & Ambalaj Kataloğunu Gör",
    ctaHref: "/private-label",
    icon: Truck,
  },
];

export default function HomePage() {
  return (
    <div className="bg-karyag-ivory">
      {/* 1. B2B KONUMLANDIRMALI HERO SLIDER */}
      <HeroVideoSlider />

      {/* 2. TESİS, SÜREÇ & ÖLÇEK BANDI */}
      <section className="relative z-20 -mt-10 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {valuePillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative bg-white rounded-2xl p-6 border border-stone-200/80 hover:border-karyag-gold shadow-[0_14px_40px_-15px_rgba(30,35,38,0.1)] hover:shadow-[0_20px_45px_-12px_rgba(200,162,74,0.22)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-karyag-gold via-karyag-green to-karyag-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-karyag-gold-light text-karyag-gold-dark group-hover:bg-karyag-green group-hover:text-white group-hover:rotate-3 flex items-center justify-center shrink-0 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-karyag-gold-dark">
                      {item.subtitle}
                    </div>
                    <h2 className="font-serif font-semibold text-lg text-karyag-steel-dark mt-0.5">
                      {item.title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-karyag-steel-muted leading-relaxed mt-4">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. MARKA AİLEMİZ & ÜRÜN SEGMENTLERİ */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-karyag-ivory">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold" />
                <span>MARKALARIMIZ & ÜRÜN GAMIMIZ</span>
              </div>
              <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-karyag-steel-dark">
                Her Kanal İçin{" "}
                <span className="italic text-karyag-gold-dark font-medium">
                  Doğru Ürün ve Ambalaj
                </span>
              </h2>
            </div>

            <Link
              href="/urunler"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-karyag-steel-dark hover:text-karyag-green border-b border-karyag-gold pb-1.5 w-fit transition group"
            >
              <span>Tüm Ambalaj Kataloğunu İncele</span>
              <ArrowRight className="w-4 h-4 text-karyag-gold group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 sm:gap-8">
            {brandStories.map((brand) => (
              <div
                key={brand.name}
                className={`group bg-white rounded-3xl overflow-hidden border border-stone-200/80 ${brand.accentBorder} shadow-xs hover:shadow-[0_24px_55px_-18px_rgba(30,35,38,0.14)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-karyag-cream border-b border-stone-200/60">
                    <Image
                      src={brand.mockup}
                      alt={`${brand.name} Ürün Koleksiyonu`}
                      fill
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <span
                      className={`absolute top-4 left-4 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1.5 rounded-full backdrop-blur-md shadow-xs ${brand.badgeStyle}`}
                    >
                      {brand.badge}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="bg-karyag-ivory rounded-2xl border border-stone-200/70 px-5 py-3 mb-5 flex items-center justify-center h-28 sm:h-32">
                      <Image
                        src={brand.logo}
                        alt={`${brand.name} Resmi Logosu`}
                        width={400}
                        height={400}
                        unoptimized
                        className={`w-auto object-contain mix-blend-multiply ${
                          brand.name === "KARYAĞ"
                            ? "max-h-14"
                            : "max-h-24 sm:max-h-28"
                        }`}
                      />
                    </div>

                    <p className="font-serif italic text-base text-karyag-gold-dark mb-3">
                      {brand.tagline}
                    </p>
                    <p className="text-sm text-karyag-steel-muted leading-relaxed">
                      {brand.story}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 pt-4 border-t border-stone-200/60">
                  <Link
                    href={brand.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-karyag-steel-dark group-hover:text-karyag-green transition-colors"
                  >
                    <span>
                      <span className="notranslate">{brand.name}</span>{" "}
                      Detaylarını İncele
                    </span>
                    <ArrowRight className="w-4 h-4 text-karyag-gold group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRIVATE LABEL & DÖKME TEDARİK VİTRİNİ */}
      <section className="py-20 px-4 sm:px-8 bg-white border-y border-stone-200/70">
        <div className="max-w-[1380px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold" />
                <span>B2B & İHRACAT ÇÖZÜMLERİ</span>
              </div>
              <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-karyag-steel-dark">
                Private Label ve{" "}
                <span className="italic text-karyag-gold-dark font-medium">
                  Yüksek Tonajlı Tedarik
                </span>
              </h2>
            </div>
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full transition w-fit"
            >
              <span>B2B Teklif & Numune Al</span>
              <ArrowRight className="w-4 h-4 text-karyag-gold-light" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {b2bSolutions.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.id}
                  className="bg-karyag-ivory rounded-3xl overflow-hidden border border-karyag-gold/30 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[3/2] w-full overflow-hidden bg-karyag-cream border-b border-stone-200/60">
                      <Image
                        src={sol.image}
                        alt={sol.title}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-karyag-steel-dark text-[11px] font-bold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full border border-karyag-gold/40">
                        <Icon className="w-3.5 h-3.5 text-karyag-green" />
                        <span>{sol.badge}</span>
                      </span>
                    </div>

                    <div className="p-6 sm:p-8 space-y-5">
                      <div>
                        <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-karyag-steel-dark">
                          {sol.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-karyag-steel-muted leading-relaxed mt-3">
                          {sol.desc}
                        </p>
                      </div>

                      <ul className="space-y-2.5 pt-2">
                        {sol.options.map((opt) => (
                          <li
                            key={opt}
                            className="flex items-start gap-2.5 text-sm text-karyag-steel-dark bg-white px-4 py-3 rounded-xl border border-stone-200/70"
                          >
                            <CheckCircle2 className="w-4 h-4 text-karyag-green shrink-0 mt-0.5" />
                            <span>{opt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-7 pt-2">
                    <Link
                      href={sol.ctaHref}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-karyag-steel-dark hover:text-karyag-green transition group"
                    >
                      <span>{sol.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 text-karyag-gold group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. KÜRESEL İHRACAT HARİTASI */}
      <ExportMapSection />

      {/* 6. 4 AŞAMALI DÖNGÜSEL ÜRETİM HİKÂYESİ */}
      <CircularStorySection />

      {/* 7. KİLİS MENŞE HİKÂYESİ & MUTFAK KULLANIM REHBERİ */}
      <OriginStorySection />

      {/* 8. HIZLI İLETİŞİM & İŞ BİRLİĞİ DAVETİ */}
      <section className="py-20 px-4 sm:px-8 bg-karyag-ivory">
        <div className="max-w-[1380px] mx-auto rounded-3xl bg-white p-8 sm:p-14 border border-karyag-gold/35 shadow-[0_20px_60px_-20px_rgba(200,162,74,0.18)] flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-karyag-gold-light blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-karyag-gold-dark">
              <HeartHandshake className="w-4 h-4 text-karyag-green" />
              <span>GÜVENE DAYALI İŞ BİRLİKLERİ</span>
            </div>
            <h3 className="font-serif font-semibold text-2xl sm:text-4xl text-karyag-steel-dark leading-snug">
              Toptan Tedarik, Private Label veya İhracat İçin Görüşelim
            </h3>
            <p className="text-sm sm:text-base text-karyag-steel-muted leading-relaxed">
              Kendi markanızla üretim, dökme yağ tedariki veya uluslararası
              distribütörlük talepleriniz için doğrudan ekibimizle iletişime
              geçebilirsiniz.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
            <Link
              href="/iletisim"
              className="inline-flex items-center justify-center gap-2.5 bg-karyag-green hover:bg-karyag-green-dark text-white font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 rounded-full shadow-md transition-all group"
            >
              <span>Bizimle İletişime Geçin</span>
              <ArrowRight className="w-4 h-4 text-karyag-gold-light group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/private-label"
              className="inline-flex items-center justify-center gap-2 bg-karyag-cream hover:bg-karyag-gold-light text-karyag-steel-dark font-semibold text-xs sm:text-sm uppercase tracking-wider px-7 py-4 rounded-full border border-karyag-gold/40 transition-all"
            >
              <span>Private Label & İhracat</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}