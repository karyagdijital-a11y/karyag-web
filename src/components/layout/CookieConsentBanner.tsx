"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const STORAGE_KEY = "karyag_cookie_consent_v1";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState(
    "Web sitemizde deneyiminizi iyileştirmek için zorunlu ve analitik çerezler kullanılmaktadır."
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY)) return;

    async function checkSetting() {
      const supabase = createClient();
      const { data } = await supabase
        .from("site_settings")
        .select("cookie_banner_enabled, cookie_banner_text")
        .eq("id", 1)
        .maybeSingle();

      if (data && data.cookie_banner_enabled === false) return;
      if (data?.cookie_banner_text) setText(data.cookie_banner_text);
      setVisible(true);
    }

    checkSetting();
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-18 md:bottom-5 left-4 right-4 md:left-6 md:right-auto md:max-w-lg z-50">
      <div className="bg-[#192319]/95 backdrop-blur-md text-stone-100 rounded-2xl border border-karyag-gold/40 shadow-2xl p-5 space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-karyag-gold-light">
            <Cookie className="w-4 h-4 shrink-0" />
            <span>Çerez &amp; KVKK Bilgilendirmesi</span>
          </div>
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            aria-label="Kapat"
            className="text-stone-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-stone-200/90 leading-relaxed">{text}</p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-3 text-[11px] text-karyag-gold-light">
            <Link href="/yasal/cerez-politikasi" className="underline">
              Çerez Politikası
            </Link>
            <Link href="/yasal/kvkk" className="underline">
              KVKK Metni
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice("essential")}
              className="px-3.5 py-2 rounded-xl border border-white/20 hover:bg-white/10 text-[11px] font-semibold text-stone-200 transition cursor-pointer"
            >
              Sadece Zorunlu
            </button>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="px-4 py-2 rounded-xl bg-karyag-gold hover:bg-karyag-gold-dark text-[#111914] text-[11px] font-bold transition cursor-pointer"
            >
              Kabul Et
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}