"use client";

import Link from "next/link";
import Image from "next/image";

export default function RelatedResidences({ currentSlug, properties, isArabic }) {
  // Filter out the current property and get the first 3
  const related = properties.filter((p) => p.slug !== currentSlug).slice(0, 3);

  if (related.length === 0) return null;

  const sectionLabel = isArabic ? "font-alexandria text-xs" : "font-montserrat text-[9px] tracking-[0.3em] uppercase";

  return (
    <section className="py-24 border-t border-brand-dark/8 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
          <h2 className={`text-brand-secondary ${sectionLabel}`}>
            {isArabic ? "مساكن ذات صلة" : "Related Residences"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {related.map((prop) => (
            <Link 
              key={prop.slug} 
              href={`/property/${prop.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden mb-6">
                <Image 
                  src={prop.heroImage || prop.image} 
                  alt={isArabic ? prop.titleAr : prop.titleEn} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              <div className="flex flex-col">
                <p className={`text-brand-secondary/60 mb-2 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>
                  {isArabic ? prop.locationAr : prop.locationEn}
                </p>
                <h3 className={`text-brand-dark mb-4 ${isArabic ? "font-alexandria text-xl font-medium" : "font-cormorant text-2xl font-light"}`}>
                  {isArabic ? prop.titleAr : prop.titleEn}
                </h3>
                
                <div className="flex items-center gap-4 border-t border-brand-dark/10 pt-4 mt-auto">
                  <div className={`text-brand-dark ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-xs"}`}>
                    <span className="text-brand-dark/40 mr-2">{isArabic ? "المساحة:" : "Area:"}</span>
                    {isArabic ? prop.areaAr : prop.area}
                  </div>
                  <div className={`text-brand-dark ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-xs"}`}>
                    <span className="text-brand-dark/40 mr-2">{isArabic ? "غرف النوم:" : "Beds:"}</span>
                    {isArabic ? prop.bedroomsAr : prop.bedrooms}
                  </div>
                </div>
                
                <div className={`mt-4 pt-4 border-t border-brand-dark/10 flex items-center justify-between text-brand-dark ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                  <span>{isArabic ? prop.priceAr : prop.price}</span>
                  <span className="text-brand-gold group-hover:text-brand-dark transition-colors">
                    {isArabic ? "عرض العقار" : "View"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
