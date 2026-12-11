"use client";

import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

type LangCode = "tr" | "en" | "ar";

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          elementId: string
        ) => void;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: "tr", label: "TR" },
  { code: "en", label: "EN" },
  { code: "ar", label: "AR" },
];

function getActiveLangFromCookie(): LangCode {
  if (typeof document === "undefined") return "tr";
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (!match) return "tr";
  const val = decodeURIComponent(match[1]);
  if (val.endsWith("/en")) return "en";
  if (val.endsWith("/ar")) return "ar";
  return "tr";
}

function setGoogTransCookie(lang: LangCode) {
  const host = window.location.hostname;
  const isLocal = host === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(host);

  if (lang === "tr") {
    document.cookie =
      "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    if (!isLocal) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${host};`;
    }
    return;
  }

  const value = `/tr/${lang}`;
  document.cookie = `googtrans=${value}; path=/;`;
  if (!isLocal) {
    document.cookie = `googtrans=${value}; path=/; domain=.${host};`;
  }
}

export default function LanguageSwitcher() {
  const [currentLang, setCurrentLang] = useState<LangCode>("tr");

  useEffect(() => {
    setCurrentLang(getActiveLangFromCookie());

    if (document.getElementById("google-translate-script")) return;

    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "tr",
            includedLanguages: "tr,en,ar",
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleLanguageChange = (lang: LangCode) => {
    if (lang === currentLang) return;

    setGoogTransCookie(lang);
    setCurrentLang(lang);

    // Türkçe'ye dönerken React DOM'unun temiz kalması için sayfayı yeniler
    if (lang === "tr") {
      window.location.reload();
      return;
    }

    // EN veya AR için gizli Google Translate seçicisini anında tetikler
    const select = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement | null;

    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="notranslate inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-karyag-steel-muted">
      <Globe className="w-3.5 h-3.5 text-karyag-gold-dark shrink-0" />
      <div className="inline-flex items-center gap-1">
        {LANGUAGES.map((item, idx) => (
          <span key={item.code} className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleLanguageChange(item.code)}
              className={`cursor-pointer transition-colors ${
                currentLang === item.code
                  ? "text-karyag-steel-dark font-bold"
                  : "text-karyag-steel-muted/75 hover:text-karyag-green"
              }`}
            >
              {item.label}
            </button>
            {idx < LANGUAGES.length - 1 && (
              <span className="text-stone-300">/</span>
            )}
          </span>
        ))}
      </div>

      {/* Gizli Google Translate motor konteyneri */}
      <div id="google_translate_element" className="hidden" />
    </div>
  );
}