"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Factory,
  PackageCheck,
  Ship,
} from "lucide-react";
import OliveDropIcon from "@/components/ui/OliveDropIcon";

export type HeroSlide = {
  id: number;
  type: "fullbleed" | "seamless";
  eyebrow: string;
  titleTop: string;
  titleGold: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  secondaryText: string;
  secondaryHref: string;
  imageSrc: string;
  imageAlt: string;
};

const defaultSlides: HeroSlide[] = [
  {
    id: 1,
    type: "fullbleed",
    eyebrow: "ENTEGRE ÜRETİCİ & İHRACATÇI • POLATELİ / KİLİS",
    titleTop: "Toprağın Bereketinden",
    titleGold: "Küresel Ölçekte Zeytinyağı Üretimi.",
    description:
      "Kilis’teki entegre tesisimizde natürel sızma, rafine ve pirina yağı üretiyor; 250 ml cam şişeden 18 L tenekeye, Private Label’dan 24 tonluk Flexitank ve tanker tedarikine kadar B2B çözümler sunuyoruz.",
    ctaText: "Ürün & Ambalaj Kataloğu",
    ctaHref: "/urunler",
    secondaryText: "Private Label & Dökme",
    secondaryHref: "/private-label",
    imageSrc: "/images/hero/hero-karyag-b2b.jpg",
    imageAlt: "KARYAĞ Entegre Zeytinyağı Üretimi ve İhracat Koleksiyonu",
  },
  {
    id: 2,
    type: "seamless",
    eyebrow: "KADİVA • PERAKENDE & GURME İHRACAT SERİSİ",
    titleTop: "Kilis Zeytininden",
    titleGold: "Soğuk Sıkım Natürel Sızma.",
    description:
      "Yurt içi ve yurt dışı gurme raflar için 250 ml’den 5 L’ye koyu cam şişe ve laklı teneke seçenekleriyle, her partide analiz belgeli natürel sızma koleksiyonumuz.",
    ctaText: "KADİVA Serisini İncele",
    ctaHref: "/marka-mimarimiz#kadiva",
    secondaryText: "Teklif & Numune İste",
    secondaryHref: "/iletisim",
    imageSrc: "/images/mockups/kadiva-sise.jpg",
    imageAlt: "KADİVA Natürel Sızma Zeytinyağı Şişesi",
  },
  {
    id: 3,
    type: "seamless",
    eyebrow: "KAROLİVA • HORECA & ENDÜSTRİYEL SERİ",
    titleTop: "Profesyonel Mutfaklara",
    titleGold: "5 L ve 18 L Yüksek Isı Performansı.",
    description:
      "Otel, restoran, catering ve gıda sanayii için yüksek dumanlanma noktasına sahip, standart kalitede rafine zeytinyağı ve pirina yağı çözümleri.",
    ctaText: "KAROLİVA’yı İncele",
    ctaHref: "/marka-mimarimiz#karoliva",
    secondaryText: "Dökme & B2B Lojistik",
    secondaryHref: "/urunler",
    imageSrc: "/images/mockups/karoliva-horeca.jpg",
    imageAlt: "KAROLİVA Yüksek Isıya Dayanıklı HoReCa Teneke",
  },
  {
    id: 4,
    type: "seamless",
    eyebrow: "KARYAĞ ÇATI GÜVENCESİ • PRIVATE LABEL & DÖKME",
    titleTop: "Kendi Markanızla Üretim",
    titleGold: "ve Yüksek Tonajlı İhracat.",
    description:
      "KARYAĞ entegre altyapısı altında; zincir marketler ve distribütörler için markanıza özel etiketli (Private Label) dolum, IBC, Flexitank ve gıda tankeri sevkiyatı.",
    ctaText: "Private Label Süreci",
    ctaHref: "/private-label",
    secondaryText: "İletişime Geçin",
    secondaryHref: "/iletisim",
    imageSrc: "/images/private-label/pl-koleksiyon.jpg",
    imageAlt: "KARYAĞ Private Label Özel Marka Ambalaj Koleksiyonu",
  },
];

const quickHighlights = [
  {
    icon: Factory,
    label: "Entegre Üretici",
    sub: "Sıkım, Rafinasyon & Dolum",
  },
  {
    icon: PackageCheck,
    label: "250 ml – 18 L & Private Label",
    sub: "Cam, Teneke, PET & Galon",
  },
  {
    icon: Ship,
    label: "Dökme & İhracat",
    sub: "IBC, Flexitank & Tanker",
  },
];

export default function HeroVideoSlider({
  initialSlides,
}: {
  initialSlides?: HeroSlide[];
}) {
  const slides =
    initialSlides && initialSlides.length > 0 ? initialSlides : defaultSlides;

  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(next, 9000);
    return () => clearInterval(timer);
  }, [active, next]);

  const current = slides[active] ?? slides[0];
  const isFullbleed = current.type === "fullbleed";

  return (
    <section
      className={`relative min-h-[680px] lg:min-h-[760px] lg:h-[86vh] lg:max-h-[860px] w-full overflow-hidden flex items-center transition-colors duration-700 ${
        isFullbleed ? "bg-[#181715]" : "bg-[#F3EFE7]"
      }`}
    >
      {/* 1. TAM EKRAN HERO GÖRSEL ARKA PLANI */}
      {isFullbleed && (
        <div className="absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out">
          <Image
            src={current.imageSrc}
            alt={current.imageAlt || current.titleTop}
            fill
            priority
            unoptimized
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141713]/92 via-[#141713]/62 to-[#141713]/15" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141713]/80 to-transparent" />
        </div>
      )}

      {/* 2. SEAMLESS SLAYT ZEMİNİ */}
      {!isFullbleed && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F4] via-[#F3EFE7] to-[#EAE3D5] z-0 pointer-events-none" />
          <div className="absolute left-[42%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-karyag-gold/10 blur-[130px] z-0 pointer-events-none" />
        </>
      )}

      {/* 3. ANA İÇERİK SAHNESİ */}
      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-8 pt-10 pb-28 lg:py-0 lg:pb-14">
        <div
          key={`${current.id}-${active}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center animate-fade-up"
        >
          <div
            className={`${
              isFullbleed ? "lg:col-span-6" : "lg:col-span-5"
            } space-y-5 sm:space-y-6`}
          >
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase border ${
                isFullbleed
                  ? "bg-white/10 backdrop-blur-md border-karyag-gold/50 text-karyag-gold-light"
                  : "bg-white/85 border-karyag-gold/40 text-karyag-gold-dark shadow-2xs"
              }`}
            >
              <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold shrink-0" />
              <span>{current.eyebrow}</span>
            </div>

            <h1
              className={`font-serif font-semibold text-3xl sm:text-5xl lg:text-[50px] xl:text-[54px] leading-[1.12] ${
                isFullbleed ? "text-white" : "text-karyag-steel-dark"
              }`}
            >
              {current.titleTop}
              <span
                className={`block italic font-medium mt-1 ${
                  isFullbleed ? "text-karyag-gold" : "text-karyag-gold-dark"
                }`}
              >
                {current.titleGold}
              </span>
            </h1>

            <p
              className={`text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-normal ${
                isFullbleed ? "text-stone-100/95" : "text-karyag-steel/85"
              }`}
            >
              {current.description}
            </p>

            {/* İlk Ekranda Net Üretici & Ölçek Şeridi (Sadece Fullbleed Slaytta) */}
            {isFullbleed && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-xl">
                {quickHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-2xl bg-black/30 backdrop-blur-md border border-white/15 px-3.5 py-3"
                    >
                      <div className="w-8 h-8 rounded-xl bg-karyag-gold/20 text-karyag-gold-light flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white leading-tight">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-stone-300 leading-snug mt-0.5">
                          {item.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href={current.ctaHref || "/urunler"}
                className={`inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase px-6 sm:px-7 py-3.5 sm:py-4 rounded-full shadow-md transition-all duration-300 group ${
                  isFullbleed
                    ? "bg-karyag-gold hover:bg-karyag-gold-dark text-white"
                    : "bg-karyag-green hover:bg-karyag-green-dark text-white"
                }`}
              >
                <span>{current.ctaText}</span>
                <ArrowRight className="w-4 h-4 text-karyag-gold-light group-hover:translate-x-1 transition-transform" />
              </Link>

              {current.secondaryText && (
                <Link
                  href={current.secondaryHref || "/iletisim"}
                  className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase px-6 sm:px-7 py-3.5 sm:py-4 rounded-full border transition-all duration-300 ${
                    isFullbleed
                      ? "bg-white/10 hover:bg-white text-white hover:text-karyag-steel-dark backdrop-blur-md border-white/30"
                      : "bg-white/80 hover:bg-white text-karyag-steel-dark border-karyag-gold/45"
                  }`}
                >
                  <span>{current.secondaryText}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Sağ: 3:2 Ürün Sahnesi (Seamless Slaytlar) */}
          {!isFullbleed && (
            <div className="lg:col-span-7 relative flex items-center justify-center">
              <div className="relative w-full max-w-[740px] aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src={current.imageSrc}
                  alt={current.imageAlt || current.titleTop}
                  fill
                  priority
                  unoptimized
                  className="object-cover object-center"
                />
                <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#F3EFE7] to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#EFE9DE] to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F5F1EA] to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F2EDE4] to-transparent pointer-events-none" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. ALT SLAYT KONTROLLERİ */}
      <div className="absolute bottom-14 inset-x-0 z-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 flex items-end justify-between gap-6">
          <div className="flex items-center gap-3.5 sm:gap-4">
            {slides.map((s, idx) => (
              <button
                key={`${s.id}-${idx}`}
                type="button"
                onClick={() => setActive(idx)}
                className="group flex flex-col items-start gap-2 cursor-pointer"
              >
                <span
                  className={`text-xs font-bold tracking-widest transition-colors ${
                    idx === active
                      ? "text-karyag-gold-dark"
                      : isFullbleed
                      ? "text-white/60 group-hover:text-white"
                      : "text-karyag-steel/50 group-hover:text-karyag-steel-dark"
                  }`}
                >
                  0{idx + 1}
                </span>
                <div
                  className={`w-12 sm:w-20 h-[2px] overflow-hidden rounded-full ${
                    isFullbleed ? "bg-white/25" : "bg-karyag-steel/15"
                  }`}
                >
                  {idx === active && (
                    <div
                      key={`progress-${active}`}
                      className="h-full w-full bg-karyag-gold animate-slider-progress"
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Önceki slayt"
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                isFullbleed
                  ? "bg-white/10 hover:bg-karyag-gold backdrop-blur-md border-white/25 hover:border-karyag-gold text-white"
                  : "bg-white/85 hover:bg-karyag-green border-karyag-gold/40 hover:border-karyag-green text-karyag-steel-dark hover:text-white shadow-2xs"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Sonraki slayt"
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                isFullbleed
                  ? "bg-white/10 hover:bg-karyag-gold backdrop-blur-md border-white/25 hover:border-karyag-gold text-white"
                  : "bg-white/85 hover:bg-karyag-green border-karyag-gold/40 hover:border-karyag-green text-karyag-steel-dark hover:text-white shadow-2xs"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}