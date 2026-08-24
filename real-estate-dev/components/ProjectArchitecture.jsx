"use client";

import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

export default function ProjectArchitecture({ project }) {
  const { isArabic } = useLanguage();

  const themes = [
    { en: "FORM", ar: "الشكل" },
    { en: "LIGHT", ar: "الضوء" },
    { en: "MATERIAL", ar: "المواد" },
    { en: "SPACE", ar: "المساحة" }
  ];

  return (
    <section className="py-24 bg-brand-dark text-brand-offwhite border-t border-brand-offwhite/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className={`lg:col-span-5 ${isArabic ? "lg:col-start-8" : ""}`}>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-8 h-px bg-brand-gold" />
              <span className={`text-brand-gold ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`}>
                {isArabic ? "الفلسفة المعمارية" : "Architectural Philosophy"}
              </span>
            </div>
            <h2 className={`mb-8 ${isArabic ? "font-alexandria text-3xl leading-snug" : "font-cormorant text-5xl leading-tight"}`}>
              {isArabic ? "مصمم للانتماء." : "Designed to belong."}
            </h2>
            <p className={`text-brand-offwhite/60 mb-12 ${isArabic ? "font-alexandria text-sm leading-[2.2]" : "font-montserrat text-sm leading-[2]"}`}>
              {isArabic ? project.architectureAr : project.architectureEn}
            </p>

            <ul className="grid grid-cols-2 gap-x-8 gap-y-12 border-t border-brand-offwhite/10 pt-10">
              {project.architectureConcepts?.map((concept, i) => (
                <li key={i} className="flex flex-col gap-3">
                  <span className={`text-brand-offwhite ${isArabic ? "font-alexandria text-xl font-medium" : "font-cormorant text-2xl font-light tracking-wide"}`}>
                    {isArabic ? concept.titleAr : concept.titleEn}
                  </span>
                  <span className="w-6 h-px bg-brand-gold" />
                  <p className={`text-brand-offwhite/50 ${isArabic ? "font-alexandria text-xs leading-[2]" : "font-montserrat text-xs leading-relaxed"}`}>
                    {isArabic ? concept.descAr : concept.descEn}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className={`lg:col-span-7 ${isArabic ? "lg:col-start-1 lg:row-start-1" : ""}`}>
            <div className="relative aspect-[3/4] md:aspect-square w-full overflow-hidden bg-brand-dark">
              <Image 
                src={project.heroImage} 
                alt="Architecture" 
                fill 
                className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 hover:scale-105 transition-all duration-[1.5s] ease-out" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
