"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import NumbersSection from "@/components/NumbersSection";
import Breadcrumb from "@/components/Breadcrumb";
import AboutCinematicStory from "@/components/AboutCinematicStory";
import { useLanguage } from "@/context/LanguageContext";
import { aboutPageContent } from "@/data/content";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";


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

        <AboutCinematicStory />

        <NumbersSection isLight />

        <ContactSection />
        <Footer />
      </main>
      <WhatsAppButton />
    </>
  );
}
