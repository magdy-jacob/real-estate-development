"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

/**
 * ProjectCard
 *
 * Luxury editorial card for Developer Projects (Signature Developments).
 */
export default function ProjectCard({ project }) {
  const { isArabic } = useLanguage();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered]     = useState(false);

  if (!project) return null;

  const title    = isArabic ? project.nameAr : project.nameEn;
  const location = isArabic ? project.locationAr : project.locationEn;
  const type     = isArabic ? project.typeAr : project.typeEn;
  const price    = isArabic ? project.startingPriceAr : project.startingPrice;
  const status   = isArabic ? project.statusAr : project.statusEn;

  return (
    <Link
      href={`/developments/${project.slug}`}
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
              src={project.heroImage}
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

          {/* Status badge */}
          <div className={`absolute bottom-3.5 ${isArabic ? "right-3.5" : "left-3.5"}`}>
            <span className={`inline-flex items-center gap-1.5 ${isArabic ? "flex-row-reverse" : ""}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                project.statusEn === "Now Selling" ? "bg-green-400" : "bg-brand-gold"
              }`} />
              <span className={`text-brand-offwhite/65 ${
                isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.1em] font-montserrat"
              }`}>
                {status}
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
          <div className={`flex justify-between items-baseline mb-2 ${isArabic ? "flex-row-reverse" : ""}`}>
            <h3 className={`text-brand-dark ${
              isArabic ? "text-lg font-alexandria font-medium" : "text-xl font-cormorant font-medium"
            }`}>
              {title}
            </h3>
            <span className={`text-brand-gold ${
              isArabic ? "text-sm font-alexandria" : "text-[11px] font-montserrat font-medium"
            }`}>
              {price}
            </span>
          </div>
          
          <div className={`flex items-center gap-1.5 mb-5 ${isArabic ? "flex-row-reverse" : ""}`}>
            <svg className="w-3 h-3 text-brand-dark/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className={`text-brand-dark/60 ${
              isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat tracking-widest uppercase"
            }`}>
              {location}
            </p>
          </div>

          <div className={`flex items-center text-brand-secondary gap-2 transition-colors duration-300 group-hover:text-brand-dark ${
            isArabic ? "flex-row-reverse" : ""
          }`}>
            <span className={`text-xs ${isArabic ? "font-alexandria" : "font-montserrat font-medium"}`}>
              {isArabic ? "استكشف المشروع" : "Explore Project"}
            </span>
            <motion.span 
              animate={{ x: hovered ? (isArabic ? -4 : 4) : 0 }}
              transition={{ duration: 0.3 }}
              className="text-sm"
            >
              {isArabic ? "←" : "→"}
            </motion.span>
          </div>
        </motion.div>
      </motion.article>
    </Link>
  );
}
