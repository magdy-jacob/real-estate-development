"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  const isArabic = lang === "ar";
  const dir = isArabic ? "rtl" : "ltr";

  useEffect(() => {
    // Persist language preference
    const saved = localStorage.getItem("red-lang");
    if (saved === "ar" || saved === "en") {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    // Update <html> dir + lang attributes
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    localStorage.setItem("red-lang", lang);
  }, [lang, dir]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  /**
   * t(obj) — resolves a bilingual object { en, ar } to the current language string
   * Example: t({ en: "Home", ar: "الرئيسية" }) → "Home" or "الرئيسية"
   */
  const t = useCallback(
    (obj) => {
      if (!obj) return "";
      if (typeof obj === "string") return obj;
      return obj[lang] ?? obj.en ?? "";
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, dir, isArabic, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
