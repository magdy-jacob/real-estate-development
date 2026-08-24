"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { projects } from "@/data/projects";

export default function SignatureDevelopments() {
  const { isArabic } = useLanguage();

  // We only show the first 3 projects (The Verdant Residence, The Palm Courtyard, The Wadi Residence)
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="developments" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-8 h-px bg-brand-gold" />
              <span className={`text-brand-gold ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`}>
                {isArabic ? "مشاريعنا" : "Our Portfolio"}
              </span>
            </div>
            <h2 className={`text-brand-dark max-w-2xl ${isArabic ? "font-alexandria text-3xl md:text-5xl leading-snug font-medium" : "font-cormorant text-4xl md:text-6xl leading-tight font-light"}`}>
              {isArabic ? "مشاريع مميزة" : "Signature Developments"}
            </h2>
          </div>
          <Link href="/developments" className={`inline-flex items-center justify-center border-b border-brand-dark/20 pb-2 text-brand-dark hover:border-brand-gold transition-colors duration-300 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest uppercase"}`}>
            {isArabic ? "عرض جميع المشاريع" : "View All Developments"}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, idx) => (
            <Link key={idx} href={`/developments/${project.slug}`} className="group block">
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-brand-dark mb-6">
                <Image 
                  src={project.heroImage} 
                  alt={isArabic ? project.nameAr : project.nameEn} 
                  fill 
                  className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className={`text-brand-gold mb-2 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>
                        {isArabic ? project.locationAr : project.locationEn}
                      </p>
                      <h3 className={`text-brand-offwhite ${isArabic ? "font-alexandria text-xl font-medium" : "font-cormorant text-2xl font-light"}`}>
                        {isArabic ? project.nameAr : project.nameEn}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-start justify-between gap-4">
                <p className={`text-brand-dark/60 line-clamp-2 ${isArabic ? "font-alexandria text-xs leading-[2]" : "font-montserrat text-xs leading-relaxed"}`}>
                  {isArabic ? project.shortDescriptionAr : project.shortDescriptionEn}
                </p>
                <div className={`shrink-0 border border-brand-dark/10 px-3 py-1 ${isArabic ? "font-alexandria text-[9px]" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>
                  {isArabic ? "استكشف" : "Explore"}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
