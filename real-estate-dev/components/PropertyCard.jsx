"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

/**
 * PropertyCard — v2
 *
 * Luxury editorial card with refined hover animation:
 *   - image glides ~1.04 scale (slower)
 *   - subtle dark overlay appears
 *   - CTA slides 5px in reading direction
 *   - secondary text reveals softly
 *
 * All content via props. Skeleton state during image load.
 */
export default function PropertyCard({ property }) {
  const { isArabic } = useLanguage();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered]     = useState(false);

  if (!property) return null;

  const title    = isArabic ? property.titleAr    : property.titleEn;
  const location = isArabic ? property.locationAr : property.locationEn;
  const type     = isArabic ? property.typeAr     : property.typeEn;
  const price    = isArabic ? property.priceAr    : property.price;
  const area     = isArabic ? property.areaAr     : property.area;
  const beds     = isArabic ? property.bedroomsAr : `${property.bedrooms}`;

  return (
    <Link
      href={`/property/${property.slug}`}
      className="group block"
      aria-label={`${isArabic ? "عرض" : "View"} ${title}`}
    >
      <motion.article
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
      >
        {/* Image */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
          {!imgLoaded && (
            <div className="absolute inset-0 bg-brand-dark/10 animate-shimmer" />
          )}

          <motion.div
            className="absolute inset-0"
            animate={{ scale: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image
              src={property.image}
              alt={title}
              fill
              className={`object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"
              onLoad={() => setImgLoaded(true)}
            />
          </motion.div>

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-brand-dark/15 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* Type badge */}
          <div className={`absolute top-3.5 ${isArabic ? "left-3.5" : "right-3.5"} bg-brand-dark/65 backdrop-blur-sm px-3 py-1`}>
            <span className={`text-brand-offwhite/80 ${
              isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.18em] uppercase font-montserrat"
            }`}>
              {type}
            </span>
          </div>

          {/* Status badge — bottom left/right */}
          <div className={`absolute bottom-3.5 ${isArabic ? "right-3.5" : "left-3.5"}`}>
            <span className={`inline-flex items-center gap-1.5 ${isArabic ? "flex-row-reverse" : ""}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                property.status === "Available" ? "bg-green-400" : "bg-brand-gold"
              }`} />
              <span className={`text-brand-offwhite/65 ${
                isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.1em] font-montserrat"
              }`}>
                {isArabic ? property.statusAr : property.status}
              </span>
            </span>
          </div>
        </div>

        {/* Card info */}
        <motion.div 
          className={`pt-5 ${isArabic ? "text-right" : ""}`}
          animate={{ y: hovered ? -2 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {/* Location */}
          <p className={`text-brand-secondary mb-1.5 ${
            isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.2em] uppercase font-montserrat"
          }`}>
            {location}
          </p>

          {/* Title */}
          <h3 className={`text-brand-dark mb-4 transition-colors duration-300 group-hover:text-brand-secondary ${
            isArabic ? "text-lg font-alexandria font-medium" : "text-xl font-cormorant font-light"
          }`}>
            {title}
          </h3>

          <div className="h-px bg-brand-dark/10 mb-4" />

          {/* Specs */}
          <div className={`flex items-center gap-4 text-brand-dark/45 mb-4 ${isArabic ? "flex-row-reverse" : ""}`}>
            <span className={isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat"}>
              {beds} {isArabic ? "غرف" : "bed"}
            </span>
            <span className="w-px h-3 bg-brand-dark/15" />
            <span className={isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat"}>
              {area}
            </span>
            <span className="w-px h-3 bg-brand-dark/15" />
            <span className={`text-brand-dark font-medium ${isArabic ? "text-sm font-alexandria" : "text-xs font-montserrat"}`}>
              {price}
            </span>
          </div>

          {/* CTA */}
          <motion.div
            animate={{ x: hovered ? (isArabic ? -5 : 5) : 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-center gap-2 ${isArabic ? "flex-row-reverse justify-start" : ""}`}
          >
            <span className={`text-brand-dark/40 group-hover:text-brand-dark transition-colors duration-300 ${
              isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.2em] uppercase font-montserrat"
            }`}>
              {isArabic ? "عرض العقار" : "View Property"}
            </span>
            <span className="text-brand-gold text-xs leading-none">
              {isArabic ? "←" : "→"}
            </span>
          </motion.div>
        </motion.div>
      </motion.article>
    </Link>
  );
}
