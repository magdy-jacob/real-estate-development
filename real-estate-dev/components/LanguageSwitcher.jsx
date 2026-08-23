"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher({ className = "" }) {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className={`group relative flex items-center gap-1 text-xs tracking-[0.18em] uppercase font-montserrat transition-colors duration-300 ${className}`}
      aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
    >
      <span
        className={`transition-all duration-300 ${
          lang === "en"
            ? "text-brand-offwhite opacity-100"
            : "text-brand-offwhite/40 hover:text-brand-offwhite/70"
        }`}
      >
        EN
      </span>
      <span className="text-brand-gold/50 mx-0.5">/</span>
      <span
        className={`transition-all duration-300 font-alexandria ${
          lang === "ar"
            ? "text-brand-offwhite opacity-100"
            : "text-brand-offwhite/40 hover:text-brand-offwhite/70"
        }`}
      >
        AR
      </span>
      {/* Gold underline indicator */}
      <span
        className="absolute -bottom-1 h-px bg-brand-gold transition-all duration-500 ease-in-out"
        style={{
          width: "100%",
          left: 0,
          transformOrigin: lang === "en" ? "left" : "right",
        }}
      />
    </button>
  );
}
