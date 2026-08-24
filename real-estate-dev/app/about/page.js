"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import AboutSection from "@/components/AboutSection";
import NumbersSection from "@/components/NumbersSection";
import Breadcrumb from "@/components/Breadcrumb";
import { useLanguage } from "@/context/LanguageContext";
import { aboutPageContent } from "@/data/content";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function ProcessStep({ step, index, isArabic }) {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      className="flex gap-7 py-7 border-b border-brand-dark/8 last:border-0"
    >
      {/* Number */}
      <p className="font-cormorant text-brand-gold text-xl font-light flex-shrink-0 mt-0.5 tabular-nums">
        {step.number}
      </p>
      {/* Content */}
      <div>
        <h3 className={`text-brand-dark mb-1.5 ${
          isArabic ? "text-base font-alexandria font-medium" : "text-lg font-cormorant font-light"
        }`}>
          {isArabic ? step.titleAr : step.titleEn}
        </h3>
        <p className={`text-brand-dark/50 leading-relaxed ${
          isArabic ? "text-sm font-alexandria" : "text-xs font-montserrat"
        }`}>
          {isArabic ? step.descAr : step.descEn}
        </p>
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  const { isArabic } = useLanguage();
  const c = aboutPageContent;
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <>
      <Navbar />
      <main dir={isArabic ? "rtl" : "ltr"}>
        {/* Compact breadcrumb */}
        <section className="bg-brand-dark pt-24 pb-0 border-b border-brand-offwhite/6">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Breadcrumb label={c.hero.eyebrowEn} arabicLabel={c.hero.eyebrowAr} />
            </motion.div>
          </div>

          {/* Page headline — editorial, dark background */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pb-20 pt-8" ref={heroRef}>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.1 }}
              className={`text-brand-offwhite leading-tight ${
                isArabic
                  ? "text-4xl md:text-5xl lg:text-6xl font-alexandria font-medium"
                  : "text-4xl md:text-5xl lg:text-6xl font-cormorant font-light"
              }`}
              style={{ whiteSpace: "pre-line" ,...(isArabic && { lineHeight: "inherit" }) }}
            >
              {isArabic ? c.hero.headlineAr : c.hero.headlineEn}
            </motion.h1>
          </div>
        </section>

        {/* About content */}
        <AboutSection />

        {/* Process section */}
        <section className="bg-brand-offwhite pt-8 pb-20 md:pt-12 md:pb-28">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
              {/* Label col */}
              <div className="lg:sticky lg:top-32 self-start">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
                  <span className={`text-[9px] tracking-[0.3em] uppercase text-brand-secondary ${
                    isArabic ? "font-alexandria" : "font-montserrat"
                  }`}>
                    {isArabic ? "طريقة عملنا" : "Process"}
                  </span>
                </div>
                <h2 className={`text-brand-dark ${
                  isArabic
                    ? "text-3xl md:text-4xl font-alexandria font-medium"
                    : "text-3xl md:text-4xl font-cormorant font-light"
                }`}>
                  {isArabic ? c.process.headlineAr : c.process.headlineEn}
                </h2>
              </div>

              {/* Steps col */}
              <div>
                {c.process.steps.map((step, i) => (
                  <ProcessStep key={step.number} step={step} index={i} isArabic={isArabic} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <NumbersSection />
        <ContactSection />
        <Footer />
      </main>
      <WhatsAppButton />
    </>
  );
}
