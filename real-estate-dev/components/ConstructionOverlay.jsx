"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { constructionStages } from "@/data/content";

const textVariants = {
  hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: {
    opacity: 0, y: -10, filter: "blur(3px)",
    transition: { duration: 0.38, ease: [0.4, 0, 1, 1] },
  },
};

const descVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.18 } },
  exit:   { opacity: 0, transition: { duration: 0.25 } },
};

export default function ConstructionOverlay({ progress = 0, lang = "en", isArabic = false }) {
  const currentStage = useMemo(() => {
    for (const stage of constructionStages) {
      if (progress >= stage.start && progress <= stage.end) return stage;
    }
    return constructionStages[constructionStages.length - 1];
  }, [progress]);

  const label = isArabic ? currentStage.labelAr : currentStage.labelEn;
  const desc  = isArabic ? currentStage.descAr  : currentStage.descEn;

  return (
    <div className={`flex flex-col ${isArabic ? "items-end text-right" : "items-start text-left"}`}>
      {/* Eyebrow — off-white/muted, NOT gold */}
      <div className={`flex items-center gap-2.5 mb-4 ${isArabic ? "flex-row-reverse" : ""}`}>
        <div className="w-5 h-px bg-brand-gold/70" />
        <span
          className={`text-[9px] tracking-[0.28em] uppercase text-brand-offwhite/45 ${
            isArabic ? "font-alexandria" : "font-montserrat"
          }`}
        >
          {isArabic ? "مرحلة البناء" : "Construction"}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage.id}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Stage title */}
          <motion.h2
            variants={textVariants}
            className={`text-white leading-[1.05] mb-2.5 ${
              isArabic
                ? "text-2xl md:text-3xl font-alexandria font-medium"
                : "text-xl md:text-2xl lg:text-3xl font-cormorant font-light tracking-tight"
            }`}
          >
            {label}
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={descVariants}
            className={`text-brand-offwhite/50 leading-relaxed ${
              isArabic
                ? "text-xs md:text-sm font-alexandria"
                : "text-[11px] md:text-xs font-montserrat tracking-[0.05em]"
            }`}
          >
            {desc}
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
