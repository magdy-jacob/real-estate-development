"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { featuredProject } from "@/data/content";

export default function FutureProjectSection() {
  const { isArabic, t } = useLanguage();
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [imgLoaded, setImgLoaded] = useState(false);

  // Subtle parallax on the image
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  const p = featuredProject;

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-offwhite py-24 md:py-32 overflow-hidden"
      aria-labelledby="project-heading"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Centered Eyebrow label for desktop */}
        <div className="hidden lg:flex justify-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className={`flex items-center gap-4 ${isArabic ? "flex-row-reverse" : ""}`}
          >
            <div className="w-6 h-px bg-brand-gold" />
            <span
              className={`text-[9px] tracking-[0.3em] uppercase text-brand-secondary ${
                isArabic ? "font-alexandria" : "font-montserrat"
              }`}
            >
              {isArabic ? "المشروع المميز" : "Featured Project"}
            </span>
            <div className="w-6 h-px bg-brand-gold" />
          </motion.div>
        </div>

        {/* Content grid */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 lg:items-center ${
            isArabic ? "lg:grid-flow-col-dense" : ""
          }`}
        >
          {/* Image column — 6 cols */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className={`relative overflow-hidden ${
              isArabic ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-6"
            }`}
            style={{ aspectRatio: "4/5" }}
          >
            {/* Skeleton */}
            {!imgLoaded && (
              <div className="absolute inset-0 bg-brand-dark/10 animate-shimmer" />
            )}
            <motion.div
              style={{ y: imageY }}
              className="absolute inset-0 scale-110"
            >
              <Image
                ref={imageRef}
                src={p.image}
                alt={isArabic ? p.titleAr : p.titleEn}
                fill
                className={`object-cover transition-opacity duration-700 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                }`}
                sizes="(max-width: 768px) 100vw, 50vw"
                onLoad={() => setImgLoaded(true)}
              />
            </motion.div>

            {/* Price badge */}
            <div
              className={`absolute bottom-6 ${
                isArabic ? "left-6" : "right-6"
              } bg-brand-dark/80 backdrop-blur-sm px-6 py-4 border border-brand-gold/20`}
            >
              <p className="text-brand-gold font-cormorant text-2xl font-light">
                {p.price}
              </p>
              <p
                className={`text-brand-offwhite/50 mt-1 ${
                  isArabic
                    ? "text-xs font-alexandria text-right"
                    : "text-[9px] tracking-[0.2em] uppercase font-montserrat"
                }`}
              >
                {isArabic ? "السعر الابتدائي" : "Starting price"}
              </p>
            </div>
          </motion.div>

          {/* Info column — 6 cols */}
          <div
            className={`${
              isArabic
                ? "lg:col-span-6 lg:col-start-1"
                : "lg:col-span-6"
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Mobile Eyebrow (hidden on desktop) */}
              <div className={`flex lg:hidden items-center gap-4 mb-10 ${isArabic ? "flex-row-reverse justify-start" : ""}`}>
                <div className="w-6 h-px bg-brand-gold" />
                <span
                  className={`text-[9px] tracking-[0.3em] uppercase text-brand-secondary ${
                    isArabic ? "font-alexandria" : "font-montserrat"
                  }`}
                >
                  {isArabic ? "المشروع المميز" : "Featured Project"}
                </span>
              </div>

              {/* Location */}
              <p
                className={`text-brand-secondary mb-4 ${
                  isArabic
                    ? "text-sm font-alexandria text-right"
                    : "text-[10px] tracking-[0.25em] uppercase font-montserrat"
                }`}
              >
                {isArabic ? p.locationAr : p.locationEn}
              </p>

              {/* Project title */}
              <h2
                id="project-heading"
                className={`text-brand-dark leading-[1.1] mb-8 ${
                  isArabic
                    ? "text-3xl md:text-5xl font-alexandria font-medium text-right"
                    : "text-4xl md:text-5xl font-cormorant font-light"
                }`}
              >
                {isArabic ? p.titleAr : p.titleEn}
              </h2>

              {/* Gold separator */}
              <div className={`w-8 h-px bg-brand-gold mb-8 ${isArabic ? "mr-0 ml-auto" : ""}`} />

              {/* Description */}
              <p
                className={`text-brand-dark/60 leading-[1.9] mb-12 ${
                  isArabic
                    ? "text-sm font-alexandria text-right leading-[2.1]"
                    : "text-sm font-montserrat"
                }`}
              >
                {isArabic ? p.descriptionAr : p.descriptionEn}
              </p>

              {/* Specs */}
              <div
                className={`grid grid-cols-2 gap-y-6 gap-x-4 mb-14 ${isArabic ? "text-right" : ""}`}
              >
                {[
                  {
                    label: isArabic ? "النوع" : "Type",
                    value: isArabic ? p.typeAr : p.typeEn,
                  },
                  { label: isArabic ? "المساحة" : "Area", value: p.area },
                  {
                    label: isArabic ? "غرف النوم" : "Bedrooms",
                    value: `${p.bedrooms}`,
                  },
                  {
                    label: isArabic ? "الموقع" : "Location",
                    value: isArabic ? p.locationAr : p.locationEn,
                  },
                ].map((spec) => (
                  <div key={spec.label} className="border-t border-brand-dark/10 pt-4">
                    <p
                      className={`text-brand-dark/40 mb-1.5 ${
                        isArabic
                          ? "text-xs font-alexandria"
                          : "text-[9px] tracking-[0.2em] uppercase font-montserrat"
                      }`}
                    >
                      {spec.label}
                    </p>
                    <p
                      className={`text-brand-dark ${
                        isArabic
                          ? "text-sm font-alexandria"
                          : "text-xs font-montserrat font-medium"
                      }`}
                    >
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Link
                href={`/developments/${p.slug}`}
                className={`group inline-flex items-center gap-4 bg-brand-dark text-brand-offwhite px-8 py-4 hover:bg-brand-secondary transition-colors duration-300 ${
                  isArabic ? "flex-row-reverse font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.18em] uppercase"
                }`}
              >
                {isArabic ? p.ctaAr : p.ctaEn}
                <span
                  className={`text-brand-gold transition-transform duration-300 ${
                    isArabic
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                >
                  {isArabic ? "←" : "→"}
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
