"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Leaf, ArrowUpRight } from "lucide-react";
import OliveDropIcon from "@/components/ui/OliveDropIcon";
import ElaSignature from "@/components/layout/ElaSignature";
import { createClient } from "@/lib/supabase/client";

const corporateFooterLinks = [
  { label: "Hakkımızda", href: "/kurumsal/hakkimizda" },
  { label: "Misyon & Vizyon", href: "/kurumsal/misyon-vizyon" },
  { label: "Tarihçe", href: "/kurumsal/tarihce" },
  { label: "Kalite Politikamız", href: "/kurumsal/kalite-politikamiz" },
  { label: "Tesisimiz", href: "/kurumsal/tesisimiz" },
  { label: "Belgelerimiz", href: "/kurumsal/belgelerimiz" },
  {
    label: "Çevre & Sürdürülebilirlik",
    href: "/kurumsal/cevre-ve-surdurulebilirlik",
  },
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export default function Footer() {
  const [info, setInfo] = useState({
    company_name: "KARYAĞ Gıda San. ve Tic. A.Ş.",
    phone: "+90 532 688 05 25",
    email: "info@karyag.com",
    sales_email: "satis@karyag.com",
    address:
      "Güldüzü / Yeşilpınar Mevkii, Polateli Organize Sanayi Bölgesi Yakını, Polateli / KİLİS",
    logo_url: "/images/logo/k-siyah.png",
    social_links: {
      instagram: "",
      facebook: "",
      linkedin: "",
      youtube: "",
    },
  });

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("site_settings")
      .select("company_name, phone, email, sales_email, address, logo_url, social_links")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) return;
        setInfo((prev) => ({
          company_name: data.company_name || prev.company_name,
          phone: data.phone || prev.phone,
          email: data.email || prev.email,
          sales_email: data.sales_email || prev.sales_email,
          address: data.address || prev.address,
          logo_url: data.logo_url || prev.logo_url,
          social_links: {
            instagram: data.social_links?.instagram || "",
            facebook: data.social_links?.facebook || "",
            linkedin: data.social_links?.linkedin || "",
            youtube: data.social_links?.youtube || "",
          },
        }));
      });
  }, []);

  const socialItems = [
    { label: "Instagram", href: info.social_links.instagram, Icon: InstagramIcon },
    { label: "LinkedIn", href: info.social_links.linkedin, Icon: LinkedInIcon },
    { label: "Facebook", href: info.social_links.facebook, Icon: FacebookIcon },
    { label: "YouTube", href: info.social_links.youtube, Icon: YouTubeIcon },
  ].filter((item) => item.href && item.href.trim().length > 0);

  return (
    <footer className="bg-white text-karyag-steel border-t border-karyag-gold/35">
      <div className="h-[3px] w-full bg-gradient-to-r from-karyag-cream via-karyag-gold to-karyag-green/60" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        {/* 1. Sütun */}
        <div className="lg:col-span-4 space-y-6">
          <Link href="/" className="inline-block">
            <Image
              src={info.logo_url}
              alt="KARYAĞ Gıda San. ve Tic. A.Ş."
              width={1500}
              height={433}
              unoptimized
              className="h-[62px] w-auto object-contain"
            />
          </Link>

          <p className="text-sm text-karyag-steel-muted leading-relaxed max-w-sm">
            Kilis’in asırlık zeytin mirasını doğaya saygılı, sıfır atık
            felsefesiyle geleceğe taşıyan; toprağın bereketini saf bir ustalığa
            dönüştüren marka ailesi.
          </p>

          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-karyag-green bg-karyag-green-light/80 px-3.5 py-2 rounded-full border border-karyag-green/20">
            <Leaf className="w-3.5 h-3.5 text-karyag-green shrink-0" />
            <span>%100 Sıfır Atık • Doğaya Saygılı Üretim</span>
          </div>

          {socialItems.length > 0 && (
            <div className="pt-1 space-y-2.5">
              <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark">
                Bizi Takip Edin
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {socialItems.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`KARYAĞ ${label}`}
                    title={label}
                    className="w-10 h-10 rounded-full bg-karyag-ivory border border-karyag-gold/35 text-karyag-steel-dark hover:bg-karyag-green hover:text-white hover:border-karyag-green flex items-center justify-center transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. Sütun */}
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark mb-5 pb-2.5 border-b border-karyag-gold/25">
            Kurumsal
          </h3>
          <ul className="space-y-2.5 text-xs sm:text-[13px] text-karyag-steel-muted font-medium">
            {corporateFooterLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 hover:text-karyag-green transition-colors group"
                >
                  <span className="w-1 h-1 rounded-full bg-karyag-gold group-hover:bg-karyag-green transition-colors" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Sütun */}
        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark mb-5 pb-2.5 border-b border-karyag-gold/25">
            Marka Ailemiz
          </h3>
          <ul className="space-y-3.5 text-xs">
            <li>
              <Link href="/marka-mimarimiz#karyag" className="group block">
                <span className="notranslate font-bold text-karyag-steel-dark group-hover:text-karyag-green transition block">
                  KARYAĞ
                </span>
                <span className="text-[11px] text-karyag-steel-muted">
                  Çatı Marka &amp; Miras
                </span>
              </Link>
            </li>
            <li>
              <Link href="/marka-mimarimiz#kadiva" className="group block">
                <span className="notranslate font-bold text-karyag-steel-dark group-hover:text-karyag-gold-dark transition block">
                  KADİVA
                </span>
                <span className="text-[11px] text-karyag-steel-muted">
                  Gurme Natürel Sızma
                </span>
              </Link>
            </li>
            <li>
              <Link href="/marka-mimarimiz#karoliva" className="group block">
                <span className="notranslate font-bold text-karyag-steel-dark group-hover:text-karyag-green transition block">
                  KAROLİVA
                </span>
                <span className="text-[11px] text-karyag-steel-muted">
                  Profesyonel &amp; Mutfak Serisi
                </span>
              </Link>
            </li>
          </ul>

          <div className="mt-6 pt-4 border-t border-stone-100 space-y-2 text-xs font-medium text-karyag-steel-muted">
            <Link href="/urunler" className="block hover:text-karyag-green transition">
              Ürünler &amp; Ambalaj
            </Link>
            <Link href="/private-label" className="block hover:text-karyag-green transition">
              Private Label &amp; İhracat
            </Link>
            <Link href="/faaliyet-alanlarimiz" className="block hover:text-karyag-green transition">
              Faaliyet Alanlarımız
            </Link>
            <Link href="/b2b-lojistik" className="block hover:text-karyag-green transition">
              B2B Lojistik
            </Link>
          </div>
        </div>

        {/* 4. Sütun */}
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-bold tracking-[0.22em] uppercase text-karyag-gold-dark mb-5 pb-2.5 border-b border-karyag-gold/25">
            Üretim Yuvamız &amp; İletişim
          </h3>
          <ul className="space-y-3.5 text-xs sm:text-[13px] text-karyag-steel-muted">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-karyag-gold shrink-0 mt-0.5" />
              <span className="leading-relaxed">{info.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-karyag-gold shrink-0" />
              <a
                href={`tel:${info.phone.replace(/[^0-9+]/g, "")}`}
                className="notranslate hover:text-karyag-green transition-colors font-medium"
              >
                {info.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-karyag-gold shrink-0" />
              <div className="notranslate flex flex-wrap items-center gap-1.5">
                <a
                  href={`mailto:${info.email}`}
                  className="hover:text-karyag-green transition-colors"
                >
                  {info.email}
                </a>
                {info.sales_email && (
                  <>
                    <span>•</span>
                    <a
                      href={`mailto:${info.sales_email}`}
                      className="hover:text-karyag-green transition-colors"
                    >
                      {info.sales_email}
                    </a>
                  </>
                )}
              </div>
            </li>
          </ul>

          <div className="mt-6">
            <Link
              href="/iletisim"
              className="inline-flex items-center gap-2 bg-karyag-cream hover:bg-karyag-green text-karyag-steel-dark hover:text-white text-xs font-bold tracking-wider uppercase px-5 py-3 rounded-full border border-karyag-gold/50 hover:border-karyag-green transition-all duration-300 group"
            >
              <OliveDropIcon className="w-3.5 h-3.5 text-karyag-gold group-hover:text-karyag-gold-light" />
              <span>Bizimle İletişime Geçin</span>
              <ArrowUpRight className="w-4 h-4 text-karyag-gold group-hover:text-karyag-gold-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Alt Telif, Yasal Linkler & Ajans İmzası */}
      <div className="border-t border-karyag-gold/20 bg-karyag-cream/75 py-5 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-4 text-xs text-karyag-steel-muted">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>
              © 2026{" "}
              <strong className="notranslate text-karyag-steel-dark font-semibold">
                {info.company_name}
              </strong>{" "}
              Tüm hakları saklıdır.
            </span>

            <span className="hidden sm:inline text-karyag-gold/50">|</span>

            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
              <Link href="/yasal/kvkk" className="hover:text-karyag-green transition">
                KVKK Aydınlatma
              </Link>
              <Link
                href="/yasal/cerez-politikasi"
                className="hover:text-karyag-green transition"
              >
                Çerez Politikası
              </Link>
              <Link
                href="/yasal/gizlilik-politikasi"
                className="hover:text-karyag-green transition"
              >
                Gizlilik Politikası
              </Link>
            </div>
          </div>

          <ElaSignature variant="light" />
        </div>
      </div>
    </footer>
  );
}