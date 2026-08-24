"use client";

import { useRef } from "react";
import { inertia, motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { aboutContent } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.75, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function AboutSection() {
  const { isArabic } = useLanguage();
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const c = aboutContent;

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-offwhite pt-24 pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-20 overflow-hidden"
      aria-labelledby="about-heading"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Subtle vertical rule */}
      <div className={`absolute top-0 bottom-0 w-px bg-brand-dark/6 hidden lg:block ${
        isArabic ? "right-[9%]" : "left-[9%]"
      }`} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Eyebrow */}
        <motion.div
          initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} custom={0}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-6 h-px bg-brand-gold flex-shrink-0" />
          <span className={`text-[10px] tracking-[0.3em] uppercase text-brand-secondary ${
            isArabic ? "font-alexandria" : "font-montserrat"
          }`}>
            {isArabic ? c.eyebrow.ar : c.eyebrow.en}
          </span>
        </motion.div>

        {/* Grid: headline | body */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          {/* Headline column */}
          <motion.div
            initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} custom={1}
          >
            <h2
              id="about-heading"
              className={`text-brand-dark leading-[1.12] ${
                isArabic
                  ? "text-3xl md:text-4xl lg:text-5xl font-alexandria font-medium"
                  : "text-4xl md:text-5xl lg:text-[3.5rem] font-cormorant font-light tracking-tight"
              }`}
              style={{ whiteSpace: "pre-line", ...(isArabic && { lineHeight: "inherit" }) }}
            >
              {isArabic ? c.headline.ar : c.headline.en}
            </h2>
          </motion.div>

          {/* Body + pillars column */}
          <div>
            <motion.p
              initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} custom={2}
              className={`text-brand-dark/58 mb-10 ${
                isArabic
                  ? "text-sm font-alexandria leading-[2.1]"
                  : "text-sm font-montserrat leading-[1.9]"
              }`}
              style={{ whiteSpace: "pre-line" }}
            >
              {isArabic ? c.body.ar : c.body.en}
            </motion.p>

            {/* Pillars */}
            <div className="flex flex-col gap-6">
              {c.pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.titleEn}
                  initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} custom={3 + i}
                  className="flex items-start gap-4"
                >
                  <span className="text-brand-gold text-base mt-0.5 flex-shrink-0">{pillar.icon}</span>
                  <div>
                    <p className={`text-brand-dark font-medium mb-0.5 ${
                      isArabic
                        ? "text-sm font-alexandria"
                        : "text-[11px] tracking-[0.14em] uppercase font-montserrat"
                    }`}>
                      {isArabic ? pillar.titleAr : pillar.titleEn}
                    </p>
                    <p className={`text-brand-dark/48 ${
                      isArabic ? "text-sm font-alexandria leading-relaxed" : "text-xs font-montserrat"
                    }`}>
                      {isArabic ? pillar.descAr : pillar.descEn}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom rule */}
        <motion.div
          initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 h-px bg-brand-dark/9 origin-start"
        />
      </div>
    </section>
  );
}
