"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import PropertyCard from "./PropertyCard";
import { properties } from "@/data/properties";

/**
 * PropertyShowcase — v3
 *
 * Carousel of 9 properties.
 * Desktop: shows 3 cards, drag and arrows.
 * Mobile: shows 1 card.
 * Custom SSR safe bounds logic.
 */
export default function PropertyShowcase() {
  const { isArabic } = useLanguage();
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const inView     = useInView(sectionRef, { once: true, margin: "-60px" });
  
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  const [dragBounds, setDragBounds] = useState({ left: 0, right: 0 });

  const total = properties.length;
  // Determine how many cards are visible based on screen size
  const cardsVisible = isMobile ? 1 : 3;
  // Maximum scroll index to prevent empty space at the end
  const maxIndex = Math.max(0, total - cardsVisible);

  useEffect(() => {
    // Check if mobile safely
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    // Calculate drag bounds after render
    if (carouselRef.current) {
      const containerWidth = carouselRef.current.offsetWidth;
      const scrollWidth = carouselRef.current.scrollWidth;
      
      if (isArabic) {
        setDragBounds({ left: 0, right: Math.max(0, scrollWidth - containerWidth) });
      } else {
        setDragBounds({ left: -Math.max(0, scrollWidth - containerWidth), right: 0 });
      }
    }
  }, [isMobile, isArabic, total]);

  const goTo   = (i)  => setCurrent(Math.min(Math.max(i, 0), maxIndex));
  const goPrev = ()   => goTo(isArabic ? current + 1 : current - 1);
  const goNext = ()   => goTo(isArabic ? current - 1 : current + 1);

  const canPrev = isArabic ? current < maxIndex : current > 0;
  const canNext = isArabic ? current > 0        : current < maxIndex;

  // Format progress indicator e.g., 01 — 03 / 09
  const displayStart = current + 1;
  const displayEnd = Math.min(current + cardsVisible, total);
  const progressText = `${String(displayStart).padStart(2, "0")} — ${String(displayEnd).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  // Card width calculation for Framer Motion x position
  // 100% / cardsVisible gives the base width, minus a bit for gap
  // Gap is 24px (6rem) or 32px (8rem) based on breakpoints.
  // Using a simpler approach: track the item width.
  const [itemWidth, setItemWidth] = useState(0);
  
  useEffect(() => {
    if (carouselRef.current && carouselRef.current.firstElementChild) {
      const card = carouselRef.current.firstElementChild;
      const style = window.getComputedStyle(card);
      const gap = parseFloat(window.getComputedStyle(carouselRef.current).gap) || 0;
      setItemWidth(card.offsetWidth + gap);
    }
  }, [isMobile, total]);

  return (
    <section
      id="properties"
      ref={sectionRef}
      className="relative bg-brand-offwhite py-24 md:py-32 overflow-hidden"
      aria-label={isArabic ? "معرض العقارات" : "Property showcase"}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className={`flex items-end justify-between mb-14 ${isArabic ? "flex-row-reverse" : ""}`}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className={`flex items-center gap-3 mb-3 ${isArabic ? "flex-row-reverse" : ""}`}>
              <div className="w-6 h-px bg-brand-gold" />
              <span className={`text-[9px] tracking-[0.3em] uppercase text-brand-secondary ${
                isArabic ? "font-alexandria" : "font-montserrat"
              }`}>
                {isArabic ? "العقارات" : "Properties"}
              </span>
            </div>
            <h2 className={`text-brand-dark ${
              isArabic
                ? "text-3xl md:text-4xl font-alexandria font-medium"
                : "text-3xl md:text-4xl font-cormorant font-light"
            }`}>
              {isArabic ? "وحداتنا السكنية" : "Our Residences"}
            </h2>
          </motion.div>

          {/* Carousel nav — desktop only */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`hidden md:flex items-center gap-4 ${isArabic ? "flex-row-reverse" : ""}`}
          >
            {/* Progress text */}
            <span className={`text-brand-dark/40 text-xs font-montserrat tracking-widest ${isArabic ? "ml-4" : "mr-4"}`}>
              {progressText}
            </span>

            <div className={`flex gap-2 ${isArabic ? "flex-row-reverse" : ""}`}>
              <button
                onClick={goPrev}
                disabled={!canPrev}
                className="w-9 h-9 border border-brand-dark/18 flex items-center justify-center text-brand-dark/50 hover:border-brand-dark hover:text-brand-dark transition-colors disabled:opacity-25 disabled:cursor-not-allowed"
                aria-label={isArabic ? "السابق" : "Previous"}
              >
                {isArabic ? "→" : "←"}
              </button>
              <button
                onClick={goNext}
                disabled={!canNext}
                className="w-9 h-9 border border-brand-dark/18 flex items-center justify-center text-brand-dark/50 hover:border-brand-dark hover:text-brand-dark transition-colors disabled:opacity-25 disabled:cursor-not-allowed"
                aria-label={isArabic ? "التالي" : "Next"}
              >
                {isArabic ? "←" : "→"}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Carousel Container */}
        <div className="overflow-visible md:overflow-hidden relative touch-pan-y" dir="ltr">
          <motion.div
            ref={carouselRef}
            className={`flex gap-6 lg:gap-8 ${isArabic ? "flex-row-reverse" : ""}`}
            drag="x"
            dragConstraints={dragBounds}
            dragElastic={0.05}
            onDragEnd={(e, info) => {
              const threshold = 50;
              // On drag end, snap to nearest index if we swiped hard enough
              if (info.offset.x < -threshold) {
                goTo(isArabic ? current - 1 : current + 1);
              } else if (info.offset.x > threshold) {
                goTo(isArabic ? current + 1 : current - 1);
              }
            }}
            animate={{
              x: isArabic
                ? (itemWidth * current)
                : -(itemWidth * current),
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ cursor: "grab" }}
          >
            {properties.map((property, i) => (
              <motion.div
                key={property.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="flex-shrink-0 w-[calc(100vw-48px)] md:w-[calc(50vw-48px)] lg:w-[calc(33.333vw-4rem)]"
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Pagination */}
        <div className={`md:hidden flex items-center justify-between mt-8 ${isArabic ? "flex-row-reverse" : ""}`}>
          <div className={`flex gap-2 ${isArabic ? "flex-row-reverse" : ""}`}>
            {properties.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-px transition-all duration-300 ${
                  i === current ? "w-8 bg-brand-gold" : "w-4 bg-brand-dark/18 hover:bg-brand-dark/35"
                }`}
                aria-label={`${isArabic ? "انتقل إلى" : "Go to"} ${i + 1}`}
              />
            ))}
          </div>
          <span className="text-brand-dark/40 text-[9px] font-montserrat tabular-nums">
            {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
