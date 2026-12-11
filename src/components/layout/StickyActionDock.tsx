"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, FileText, ArrowUp } from "lucide-react";

const PHONE_DISPLAY = "+90 532 688 05 25";
const PHONE_HREF = "tel:+905326880525";
const WHATSAPP_HREF =
  "https://wa.me/905326880525?text=Merhaba%2C%20KARYA%C4%9E%20toptan%20zeytinya%C4%9F%C4%B1%20ve%20Private%20Label%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.";

export default function StickyActionDock() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setShowBackToTop(scrollTop > 320);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 1. ÜST KAYDIRMA ÇİZGİSİ (SCROLL PROGRESS BAR) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-karyag-green via-karyag-gold to-karyag-gold-dark transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 2. MASAÜSTÜ: Sağ Kenar Dikey Dock + Yukarı Çık */}
      <aside
        aria-label="Hızlı İletişim"
        className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5"
      >
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp ile Yazın"
          className="group flex items-center justify-end"
        >
          <span className="mr-2 px-3 py-1.5 rounded-full bg-karyag-steel-dark text-white text-xs font-medium opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-md">
            WhatsApp B2B
          </span>
          <span className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
            <MessageCircle className="w-5 h-5" />
          </span>
        </a>

        <a
          href={PHONE_HREF}
          title={`Ara: ${PHONE_DISPLAY}`}
          className="group flex items-center justify-end"
        >
          <span className="mr-2 px-3 py-1.5 rounded-full bg-karyag-steel-dark text-white text-xs font-medium opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-md">
            {PHONE_DISPLAY}
          </span>
          <span className="w-11 h-11 rounded-full bg-karyag-green hover:bg-karyag-green-dark text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
            <Phone className="w-5 h-5" />
          </span>
        </a>

        <Link
          href="/iletisim"
          title="Teklif & Numune İste"
          className="group flex items-center justify-end"
        >
          <span className="mr-2 px-3 py-1.5 rounded-full bg-karyag-steel-dark text-white text-xs font-medium opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-md">
            Teklif Al
          </span>
          <span className="w-11 h-11 rounded-full bg-karyag-gold hover:bg-karyag-gold-dark text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
            <FileText className="w-5 h-5" />
          </span>
        </Link>

        {/* Masaüstü Yukarı Çık Butonu */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Yukarı Çık"
          title="Yukarı Çık"
          className={`group flex items-center justify-end cursor-pointer transition-all duration-300 ${
            showBackToTop
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <span className="mr-2 px-3 py-1.5 rounded-full bg-karyag-steel-dark text-white text-xs font-medium opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-md">
            Yukarı Çık
          </span>
          <span className="w-11 h-11 rounded-full bg-white hover:bg-karyag-steel-dark text-karyag-steel-dark hover:text-white border border-karyag-gold/50 flex items-center justify-center shadow-lg transition-all group-hover:scale-105">
            <ArrowUp className="w-5 h-5" />
          </span>
        </button>
      </aside>

      {/* 3. MOBİL: Alt Bar Üstünde Yukarı Çık Butonu */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Yukarı Çık"
        className={`md:hidden fixed right-3 bottom-20 z-40 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md text-karyag-steel-dark border border-karyag-gold/50 shadow-lg flex items-center justify-center transition-all duration-300 ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4 text-karyag-green" />
      </button>

      {/* 4. MOBİL: Kartlarla Çakışmayan Sabit Alt Bar */}
      <nav
        aria-label="Mobil Hızlı İletişim"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-karyag-gold/30 shadow-[0_-8px_25px_-10px_rgba(0,0,0,0.12)] px-3 py-2"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-karyag-ivory border border-karyag-gold/30 text-karyag-steel-dark text-xs font-semibold active:scale-95 transition"
          >
            <Phone className="w-4 h-4 text-karyag-green" />
            <span>Ara</span>
          </a>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-semibold shadow-xs active:scale-95 transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/iletisim"
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-karyag-green text-white text-xs font-semibold shadow-xs active:scale-95 transition"
          >
            <FileText className="w-4 h-4 text-karyag-gold-light" />
            <span>Teklif Al</span>
          </Link>
        </div>
      </nav>
    </>
  );
}