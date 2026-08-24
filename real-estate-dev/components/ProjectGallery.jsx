"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectGallery({ gallery }) {
  const { isArabic } = useLanguage();
  
  const categories = [
    { id: "exterior", labelEn: "Exterior", labelAr: "الخارجي" },
    { id: "interior", labelEn: "Interior", labelAr: "الداخلي" },
    { id: "landscape", labelEn: "Landscape", labelAr: "المناظر الطبيعية" },
    { id: "details", labelEn: "Details", labelAr: "التفاصيل" },
  ];

  const [activeCategory, setActiveCategory] = useState("exterior");
  const activeImages = gallery[activeCategory] || [];

  return (
    <section className="py-24 bg-brand-offwhite border-t border-brand-dark/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header & Categories */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 ${isArabic ? "md:flex-row-reverse" : ""}`}>
          <div>
            <div className={`flex items-center gap-4 mb-4 ${isArabic ? "flex-row-reverse" : ""}`}>
              <span className="w-8 h-px bg-brand-gold" />
              <span className={`text-brand-secondary ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`}>
                {isArabic ? "المعرض" : "Gallery"}
              </span>
            </div>
            <h2 className={`text-brand-dark ${isArabic ? "font-alexandria text-3xl font-medium" : "font-cormorant text-5xl font-light"}`}>
              {isArabic ? "الرؤية البصرية" : "Visual Narrative"}
            </h2>
          </div>

          <div className={`flex flex-wrap gap-4 ${isArabic ? "flex-row-reverse" : ""}`}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`pb-2 transition-all duration-300 border-b-2 ${
                  activeCategory === cat.id 
                    ? "border-brand-gold text-brand-dark" 
                    : "border-transparent text-brand-dark/40 hover:text-brand-dark"
                } ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-widest uppercase"}`}
              >
                {isArabic ? cat.labelAr : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {activeImages.map((src, i) => (
              <motion.div
                key={`${activeCategory}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative bg-brand-dark/5 overflow-hidden group ${
                  i === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <Image 
                  src={src} 
                  alt={`${activeCategory} view ${i + 1}`} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out" 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
