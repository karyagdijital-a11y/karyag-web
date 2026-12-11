"use client";

type ElaSignatureProps = {
  variant?: "dark" | "light";
};

export default function ElaSignature({ variant = "dark" }: ElaSignatureProps) {
  const isDark = variant === "dark";

  return (
    <a
      href="https://www.eladesign.org"
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all duration-500 overflow-visible cursor-pointer shadow-sm select-none ${
        isDark
          ? "border-[#FDFBF7]/15 bg-[#FDFBF7]/[0.04] hover:bg-[#FDFBF7]/[0.08] hover:border-karyag-gold/50"
          : "border-karyag-gold/30 bg-white/80 hover:bg-white hover:border-karyag-gold"
      }`}
    >
      <style>{`
        @keyframes elaBubbleUp {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          20% { opacity: 0.85; }
          80% { opacity: 0.4; }
          100% { transform: translateY(-16px) scale(1.1); opacity: 0; }
        }
        .ela-bubble {
          position: absolute;
          border-radius: 50%;
          background: #C8A24A;
          pointer-events: none;
          opacity: 0;
        }
        .group:hover .ela-bubble-1 { animation: elaBubbleUp 1.2s infinite ease-out; }
        .group:hover .ela-bubble-2 { animation: elaBubbleUp 1.5s infinite ease-out 0.2s; }
        .group:hover .ela-bubble-3 { animation: elaBubbleUp 1s infinite ease-out 0.4s; }
        .group:hover .ela-bubble-4 { animation: elaBubbleUp 1.3s infinite ease-out 0.1s; }
      `}</style>

      {/* Baloncuk Efekti */}
      <div className="absolute top-1 left-3 w-10 h-3 overflow-visible pointer-events-none">
        <span className="ela-bubble ela-bubble-1 left-[2px] w-[3px] h-[3px]" />
        <span className="ela-bubble ela-bubble-2 left-[12px] w-[4px] h-[4px]" />
        <span className="ela-bubble ela-bubble-3 left-[7px] w-[2px] h-[2px]" />
        <span className="ela-bubble ela-bubble-4 left-[15px] w-[3.5px] h-[3.5px]" />
      </div>

      {/* Logo İkonu */}
      <div className="relative w-[22px] h-[22px] flex items-center justify-center shrink-0">
        <img
          src="/images/logo/ela-logo-icon.png"
          alt="Ela Teknoloji"
          className="w-full h-full object-contain grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextElementSibling?.classList.remove("hidden");
          }}
        />
        <div
          className={`hidden absolute inset-0 font-extrabold text-[15px] flex items-center justify-center italic ${
            isDark
              ? "text-[#FDFBF7]/50 group-hover:text-karyag-gold"
              : "text-karyag-steel-muted group-hover:text-karyag-gold-dark"
          }`}
        >
          e.
        </div>
      </div>

      {/* Yazı Alanı */}
      <div className="text-left flex flex-col justify-center gap-[2px]">
        <span
          className={`text-[9px] font-medium tracking-wider transition-colors duration-500 leading-none ${
            isDark
              ? "text-[#FDFBF7]/50 group-hover:text-emerald-400/90"
              : "text-karyag-steel-muted group-hover:text-karyag-green"
          }`}
        >
          Web Tasarım &amp; Yazılım
        </span>
        <span
          className={`notranslate text-xs font-bold transition-colors duration-500 leading-none flex items-center gap-0.5 ${
            isDark
              ? "text-[#FDFBF7]/75 group-hover:text-[#FDFBF7] group-hover:drop-shadow-[0_0_8px_rgba(200,162,74,0.4)]"
              : "text-karyag-steel-dark group-hover:text-karyag-green"
          }`}
        >
          Ela Teknoloji
        </span>
      </div>
    </a>
  );
}