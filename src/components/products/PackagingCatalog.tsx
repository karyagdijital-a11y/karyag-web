"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import OliveDropIcon from "@/components/ui/OliveDropIcon";

export type CategoryId =
  | "all"
  | "cam"
  | "teneke"
  | "pet"
  | "dokme"
  | "private-label";

export type ProductItem = {
  id: string;
  category: Exclude<CategoryId, "all">;
  brand: string;
  badge: string;
  title: string;
  oilType: string;
  volumes: string[];
  usageNote: string;
  image: string;
  highlights: string[];
};

const categories: { id: CategoryId; label: string }[] = [
  { id: "all", label: "Tüm Ürünler" },
  { id: "cam", label: "Cam Şişe" },
  { id: "teneke", label: "Metal Teneke" },
  { id: "pet", label: "PET Ambalaj" },
  { id: "dokme", label: "Dökme & Endüstriyel" },
  { id: "private-label", label: "Private Label" },
];

const defaultProducts: ProductItem[] = [
  {
    id: "kadiva-cam-sizma",
    category: "cam",
    brand: "KADİVA",
    badge: "GURME • KOYU CAM ŞİŞE",
    title: "Natürel Sızma Zeytinyağı",
    oilType: "Soğuk Sıkım • Düşük Asitlik",
    volumes: ["250 ml", "500 ml", "750 ml", "1 L"],
    usageNote:
      "Kahvaltılar, taze salatalar, soğuk mezeler ve bitiriş dokunuşları için ideal meyvemsi denge.",
    image: "/images/mockups/kadiva-sise.jpg",
    highlights: [
      "Işığa karşı koruyucu koyu yeşil cam şişe",
      "Doğal mantar veya sızdırmaz gıda kapak seçeneği",
      "İhracat ve perakende raflarına hazır tasarım",
    ],
  },
];

export default function PackagingCatalog({
  initialProducts,
}: {
  initialProducts?: ProductItem[];
}) {
  const [selected, setSelected] = useState<CategoryId>("all");

  const products =
    initialProducts && initialProducts.length > 0
      ? initialProducts
      : defaultProducts;

  const filtered =
    selected === "all"
      ? products
      : products.filter((item) => item.category === selected);

  return (
    <div className="space-y-12">
      {/* Filtre Sekmeleri */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {categories.map((cat) => {
          const isActive = selected === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelected(cat.id)}
              className={`px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                isActive
                  ? "bg-karyag-green text-white border-karyag-green shadow-md"
                  : "bg-white text-karyag-steel-dark border-karyag-gold/35 hover:border-karyag-gold hover:bg-karyag-gold-light/60"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Ürün Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="group bg-white rounded-3xl overflow-hidden border border-stone-200/80 hover:border-karyag-gold shadow-2xs hover:shadow-[0_24px_55px_-18px_rgba(200,162,74,0.22)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* 3:2 Tam Oran Görsel Alanı */}
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-karyag-cream border-b border-stone-100">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                {product.badge && (
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-karyag-steel-dark text-[10px] font-bold tracking-[0.16em] uppercase px-3 py-1.5 rounded-full border border-karyag-gold/40 shadow-xs">
                    {product.badge}
                  </span>
                )}

                <span className="notranslate absolute bottom-4 right-4 bg-karyag-steel-dark/85 backdrop-blur-md text-karyag-gold-light text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full">
                  {product.brand}
                </span>
              </div>

              {/* İçerik */}
              <div className="p-7 space-y-5">
                <div>
                  {product.oilType && (
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-karyag-gold-dark">
                      <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold" />
                      <span>{product.oilType}</span>
                    </div>
                  )}
                  <h3 className="font-serif font-semibold text-2xl text-karyag-steel-dark mt-1.5 group-hover:text-karyag-green transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-karyag-steel-muted leading-relaxed mt-2.5">
                    {product.usageNote}
                  </p>
                </div>

                {/* Ambalaj Hacim Rozetleri */}
                {product.volumes.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-karyag-steel-muted">
                      Mevcut Hacim &amp; Seçenekler
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {product.volumes.map((vol) => (
                        <span
                          key={vol}
                          className="px-2.5 py-1 rounded-lg bg-karyag-ivory border border-karyag-gold/30 text-[11px] font-semibold text-karyag-steel-dark"
                        >
                          {vol}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Öne Çıkan Özellikler */}
                {product.highlights.length > 0 && (
                  <ul className="space-y-2 pt-4 border-t border-stone-100">
                    {product.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs text-karyag-steel-dark/90"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-karyag-green shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Alt Aksiyon */}
            <div className="px-7 pb-7 pt-2">
              <Link
                href={`/iletisim?konu=${encodeURIComponent(product.title)}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-karyag-ivory hover:bg-karyag-green text-karyag-steel-dark hover:text-white text-xs font-bold uppercase tracking-wider py-3.5 px-5 rounded-full border border-karyag-gold/45 hover:border-karyag-green transition-all duration-300 group/btn"
              >
                <span>Teklif &amp; Numune İste</span>
                <ArrowRight className="w-4 h-4 text-karyag-gold group-hover/btn:text-karyag-gold-light group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}