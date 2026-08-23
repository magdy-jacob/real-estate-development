"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Breadcrumb Component
 * 
 * Reusable, compact breadcrumb for inner pages (Contact, About, Property Detail).
 * Handles RTL/LTR logic and layout consistently.
 */
export default function Breadcrumb({ label, arabicLabel }) {
  const { isArabic } = useLanguage();

  return (
    <div className={`flex items-center gap-3 ${isArabic ? "flex-row-reverse" : ""}`}>
      <div className="w-6 h-px bg-brand-gold" />
      <span className={`text-[9px] tracking-[0.3em] uppercase text-brand-secondary ${
        isArabic ? "font-alexandria" : "font-montserrat"
      }`}>
        {isArabic ? arabicLabel : label}
      </span>
    </div>
  );
}
