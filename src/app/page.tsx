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
import HeroVideoSlider, { type HeroSlide } from "@/components/home/HeroVideoSlider";
import CircularStorySection, {
  type CircularStoryData,
} from "@/components/home/CircularStorySection";
import OriginStorySection, {
  type OriginStoryData,
} from "@/components/home/OriginStorySection";
import ExportMapSection, {
  type ExportMapData,
} from "@/components/export/ExportMapSection";
import { createClient } from "@/lib/supabase/server";



const pillarIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Factory,
  Recycle,
  ShieldCheck,
  Ship,
};

const defaultValuePillars = [
  {
    title: "Entegre Üretim Tesisi",
    subtitle: "Polateli / Kilis",
    desc: "Zeytinyağı sıkımı, rafinasyon, pirina işleme ve ambalajlı dolum süreçlerini tek çatı altında yönetiyoruz.",
    icon: "Factory",
  },
  {
    title: "Sıfır Atık Döngüsü",
    subtitle: "Zeytin + Pirina + Enerji",
    desc: "Sıkım sonrası ortaya çıkan pirinayı işleyerek sanayi yağına ve temiz biyokütle yakıtına dönüştürüyoruz.",
    icon: "Recycle",
  },
  {
    title: "Analiz & Kalite Takibi",
    subtitle: "Parti Bazlı Kontrol",
    desc: "Her üretim ve sevkiyat partisinde asitlik, peroksit ve kalite parametrelerini laboratuvar kontrolüyle belgeliyoruz.",
    icon: "ShieldCheck",
  },
  {
    title: "Küresel B2B Tedarik",
    subtitle: "Dökme & Private Label",
    desc: "250 ml cam şişeden 18 L tenekeye, 1.000 L IBC’den 24 ton Flexitank’a kadar ihracata hazır lojistik sunuyoruz.",
    icon: "Ship",
  },
];

const defaultBrandStories = [
  {
    slug: "karyag",
    badge: "ÇATI MARKA • DÖKME & ENDÜSTRİYEL",
    name: "KARYAĞ",
    logo: "/images/logo/k-siyah.png",
    mockup: "/images/mockups/marka-ailesi.jpg",
    tagline: "Entegre Tesis, Yüksek Tonajlı Tedarik & Private Label",
    story:
      "Kilis’teki üretim gücümüzün ve sıfır atık vizyonumuzun ana çatısı. Gıda fabrikaları, dolum tesisleri ve uluslararası ithalatçılar için tanker, Flexitank, IBC ve özel marka çözümleri sunar.",
  },
  {
    slug: "kadiva",
    badge: "GURME SERİ • 250 ML – 5 L",
    name: "KADİVA",
    logo: "/images/logo/kadiva-logo.jpg",
    mockup: "/images/mockups/kadiva-sise.jpg",
    tagline: "Soğuk Sıkım Natürel Sızma & Erken Hasat",
    story:
      "Perakende rafları, butik şarküteriler ve ihracat pazarları için koyu cam şişe ve özel teneke ambalajlarda sunulan yüksek aromalı Kilis zeytinyağı serisi.",
  },
  {
    slug: "karoliva",
    badge: "HORECA SERİSİ • 5 L – 18 L",
    name: "KAROLİVA",
    logo: "/images/logo/karoliva-logo.jpg",
    mockup: "/images/mockups/karoliva-teneke.jpg",
    tagline: "Profesyonel Mutfaklar İçin Yüksek Isı İstikrarı",
    story:
      "Otel, restoran, catering ve gıda üreticilerinin yüksek temposuna özel geliştirilen; berrak, nötr dengeli ve yüksek ısıya dayanıklı rafine & riviera serisi.",
  },
];

const defaultB2BCards = [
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
  },
];

function getBrandStyle(slug: string, index: number) {
  if (slug === "karyag" || index === 0) {
    return {
      accentBorder: "hover:border-karyag-green/60",
      badgeStyle: "bg-karyag-green-light text-karyag-green",
    };
  }
  if (slug === "kadiva" || index === 1) {
    return {
      accentBorder: "hover:border-karyag-gold",
      badgeStyle: "bg-karyag-gold-light text-karyag-gold-dark",
    };
  }
  return {
    accentBorder: "hover:border-karyag-steel/50",
    badgeStyle: "bg-stone-100 text-karyag-steel",
  };
}

export default async function HomePage() {
  const supabase = await createClient();

  const [sectionsRes, brandsRes] = await Promise.all([
    supabase.from("home_sections").select("section_key, content, is_active"),
    supabase
      .from("brands")
      .select("slug, name, badge, tagline, description, logo_url, cover_image_url")
      .eq("is_active", true)
      .order("display_order", { ascending: true }),
  ]);

  const sectionMap: Record<
    string,
    { content: Record<string, any>; is_active: boolean }
  > = {};
  (sectionsRes.data ?? []).forEach((row) => {
    sectionMap[row.section_key] = {
      content: (row.content as Record<string, any>) ?? {},
      is_active: row.is_active !== false,
    };
  });

  const isVisible = (key: string) =>
    sectionMap[key] ? sectionMap[key].is_active : true;

  // 1. Hero
  const heroSlides: HeroSlide[] | undefined =
    sectionMap.hero_slides?.content?.slides;

  // 2. Value Pillars
  const valuePillars: typeof defaultValuePillars =
    sectionMap.value_pillars?.content?.items?.length > 0
      ? sectionMap.value_pillars.content.items
      : defaultValuePillars;

  // 3. Markalarımız (brands tablosundan)
  const brandStories =
    brandsRes.data && brandsRes.data.length > 0
      ? brandsRes.data.map((b) => ({
          slug: b.slug,
          badge: b.badge || "",
          name: b.name,
          logo: b.logo_url || "/images/logo/k-siyah.png",
          mockup: b.cover_image_url || "/images/mockups/marka-ailesi.jpg",
          tagline: b.tagline || "",
          story: b.description || "",
        }))
      : defaultBrandStories;

  // 4. B2B Showcase
  const b2bData = sectionMap.b2b_showcase?.content ?? {};
  const b2bCards: typeof defaultB2BCards =
    b2bData.cards?.length > 0 ? b2bData.cards : defaultB2BCards;

  // 5-6-7. Modüler Bileşen Verileri
  const exportMapData = sectionMap.export_map?.content as
    | ExportMapData
    | undefined;
  const circularStoryData = sectionMap.circular_story?.content as
    | CircularStoryData
    | undefined;
  const originStoryData = sectionMap.origin_story?.content as
    | OriginStoryData
    | undefined;

  // 8. Bottom CTA
  const ctaData = sectionMap.bottom_cta?.content ?? {};

  return (
    <div className="bg-karyag-ivory">
      {/* 1. B2B KONUMLANDIRMALI HERO SLIDER */}
      {isVisible("hero_slides") && (
        <HeroVideoSlider initialSlides={heroSlides} />
      )}

      {/* 2. TESİS, SÜREÇ & ÖLÇEK BANDI */}
      {isVisible("value_pillars") && (
        <section className="relative z-20 -mt-10 px-4 sm:px-8">
          <div className="max-w-[1380px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {valuePillars.map((item, idx) => {
              const Icon =
                (item.icon && pillarIconMap[item.icon]) ||
                [Factory, Recycle, ShieldCheck, Ship][idx % 4];
              return (
                <div
                  key={`${item.title}-${idx}`}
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
      )}

      {/* 3. MARKA AİLEMİZ & ÜRÜN SEGMENTLERİ */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-karyag-ivory">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold" />
                <span>MARKALARIMIZ &amp; ÜRÜN GAMIMIZ</span>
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
            {brandStories.map((brand, idx) => {
              const style = getBrandStyle(brand.slug, idx);
              return (
                <div
                  key={brand.slug}
                  className={`group bg-white rounded-3xl overflow-hidden border border-stone-200/80 ${style.accentBorder} shadow-xs hover:shadow-[0_24px_55px_-18px_rgba(30,35,38,0.14)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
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
                      {brand.badge && (
                        <span
                          className={`absolute top-4 left-4 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1.5 rounded-full backdrop-blur-md shadow-xs ${style.badgeStyle}`}
                        >
                          {brand.badge}
                        </span>
                      )}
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
                            brand.slug === "karyag"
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
                      href={`/marka-mimarimiz#${brand.slug}`}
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PRIVATE LABEL & DÖKME TEDARİK VİTRİNİ */}
      {isVisible("b2b_showcase") && (
        <section className="py-20 px-4 sm:px-8 bg-white border-y border-stone-200/70">
          <div className="max-w-[1380px] mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                  <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold" />
                  <span>{b2bData.eyebrow || "B2B & İHRACAT ÇÖZÜMLERİ"}</span>
                </div>
                <h2 className="font-serif font-semibold text-3xl sm:text-5xl text-karyag-steel-dark">
                  {b2bData.headingTop || "Private Label ve"}{" "}
                  <span className="italic text-karyag-gold-dark font-medium">
                    {b2bData.headingGold || "Yüksek Tonajlı Tedarik"}
                  </span>
                </h2>
              </div>
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 bg-karyag-green hover:bg-karyag-green-dark text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full transition w-fit"
              >
                <span>B2B Teklif &amp; Numune Al</span>
                <ArrowRight className="w-4 h-4 text-karyag-gold-light" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {b2bCards.map((sol, idx) => {
                const Icon = idx === 0 ? Tags : Truck;
                return (
                  <div
                    key={sol.id || idx}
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
                          {(sol.options || []).map((opt) => (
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
                        href={sol.ctaHref || "/private-label"}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-karyag-steel-dark hover:text-karyag-green transition group"
                      >
                        <span>{sol.ctaLabel || "Detayları Gör"}</span>
                        <ArrowRight className="w-4 h-4 text-karyag-gold group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. KÜRESEL İHRACAT HARİTASI */}
      {isVisible("export_map") && <ExportMapSection data={exportMapData} />}

      {/* 6. 4 AŞAMALI DÖNGÜSEL ÜRETİM HİKÂYESİ */}
      {isVisible("circular_story") && (
        <CircularStorySection data={circularStoryData} />
      )}

      {/* 7. KİLİS MENŞE HİKÂYESİ & MUTFAK KULLANIM REHBERİ */}
      {isVisible("origin_story") && (
        <OriginStorySection data={originStoryData} />
      )}

      {/* 8. HIZLI İLETİŞİM & İŞ BİRLİĞİ DAVETİ */}
      {isVisible("bottom_cta") && (
        <section className="py-20 px-4 sm:px-8 bg-karyag-ivory">
          <div className="max-w-[1380px] mx-auto rounded-3xl bg-white p-8 sm:p-14 border border-karyag-gold/35 shadow-[0_20px_60px_-20px_rgba(200,162,74,0.18)] flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-karyag-gold-light blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-karyag-gold-dark">
                <HeartHandshake className="w-4 h-4 text-karyag-green" />
                <span>{ctaData.eyebrow || "GÜVENE DAYALI İŞ BİRLİKLERİ"}</span>
              </div>
              <h3 className="font-serif font-semibold text-2xl sm:text-4xl text-karyag-steel-dark leading-snug">
                {ctaData.title ||
                  "Toptan Tedarik, Private Label veya İhracat İçin Görüşelim"}
              </h3>
              <p className="text-sm sm:text-base text-karyag-steel-muted leading-relaxed">
                {ctaData.description ||
                  "Kendi markanızla üretim, dökme yağ tedariki veya uluslararası distribütörlük talepleriniz için doğrudan ekibimizle iletişime geçebilirsiniz."}
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link
                href={ctaData.primaryHref || "/iletisim"}
                className="inline-flex items-center justify-center gap-2.5 bg-karyag-green hover:bg-karyag-green-dark text-white font-semibold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 rounded-full shadow-md transition-all group"
              >
                <span>{ctaData.primaryLabel || "Bizimle İletişime Geçin"}</span>
                <ArrowRight className="w-4 h-4 text-karyag-gold-light group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={ctaData.secondaryHref || "/private-label"}
                className="inline-flex items-center justify-center gap-2 bg-karyag-cream hover:bg-karyag-gold-light text-karyag-steel-dark font-semibold text-xs sm:text-sm uppercase tracking-wider px-7 py-4 rounded-full border border-karyag-gold/40 transition-all"
              >
                <span>{ctaData.secondaryLabel || "Private Label & İhracat"}</span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
