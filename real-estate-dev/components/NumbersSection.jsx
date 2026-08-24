"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { companyNumbers } from "@/data/content";

export default function NumbersSection({ isLight = false }) {
  const { isArabic } = useLanguage();
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className={`relative ${isLight ? "bg-brand-offwhite" : "bg-brand-dark"} py-20 md:py-28 overflow-hidden`}
      aria-label={isArabic ? "إحصائيات الشركة" : "Company statistics"}
      dir={isArabic ? "rtl" : "ltr"}
    >
       <div className={`absolute top-0 inset-x-0 h-px ${isLight ? "bg-brand-dark/10" : "bg-brand-offwhite/5"}`} />
      <div className={`absolute bottom-0 inset-x-0 h-px ${isLight ? "bg-brand-dark/10" : "bg-brand-offwhite/5"}`} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} 
          className="flex items-center gap-3 mb-14"
        >
          <div className="w-6 h-px bg-brand-gold flex-shrink-0" />
          <span className={`text-[9px] tracking-[0.3em] uppercase ${isLight ? "text-brand-dark" : "text-brand-muted/70"} ${
            isArabic ? "font-alexandria" : "font-montserrat"
          }`}>
            {isArabic ? "بالأرقام" : "In Numbers"}
          </span>
        </motion.div>

        {/* Stats grid — 1px gap acts as divider */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-px ${isLight ? "bg-brand-dark/10" : "bg-brand-offwhite/6"}`}>
          {companyNumbers.map((item, i) => (
            <motion.div
              key={item.prefix}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
               className={`${isLight ? "bg-brand-offwhite" : "bg-brand-dark"} px-8 py-10 md:px-10 md:py-12`}
            >
              {/* Large number */}
              <p className={`font-cormorant font-light leading-none mb-3 ${isLight ? "text-brand-dark" : "text-brand-offwhite"} tabular-nums ${
                isArabic ? "text-5xl md:text-6xl" : "text-5xl md:text-6xl tracking-tight"
              }`}>
                {isArabic && item.prefixAr ? item.prefixAr : item.prefix}
              </p>

              {/* Thin gold line */}
              <div className="w-5 h-px bg-brand-gold mb-3" />

              {/* Label */}
              <p className={`${isLight ? "text-brand-dark/70" : "text-brand-muted/65"} ${
                isArabic
                  ? "text-sm font-alexandria leading-snug"
                  : "text-[10px] tracking-[0.18em] uppercase font-montserrat leading-snug"
              }`}>
                {isArabic ? item.labelAr : item.labelEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
