"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";
import { projects } from "@/data/projects";

export default function DevelopmentsPage() {
  const { isArabic } = useLanguage();

  return (
    <>
      <Navbar />
      <main dir={isArabic ? "rtl" : "ltr"} className="bg-brand-offwhite min-h-screen pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={`flex items-center gap-4 mb-6 ${isArabic ? "flex-row-reverse" : ""}`}>
              <span className="w-8 h-px bg-brand-gold" />
              <span className={`text-brand-secondary ${
                isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"
              }`}>
                {isArabic ? "المحفظة" : "Portfolio"}
              </span>
            </div>
            
            <h1 className={`text-brand-dark mb-6 max-w-2xl ${
              isArabic ? "font-alexandria text-4xl md:text-5xl font-medium leading-tight" : "font-cormorant text-5xl md:text-6xl font-light"
            }`}>
              {isArabic ? "مشاريعنا المميزة" : "Signature Developments"}
            </h1>
            
            <p className={`text-brand-dark/70 max-w-xl ${
              isArabic ? "font-alexandria text-lg" : "font-montserrat text-sm leading-relaxed"
            }`}>
              {isArabic 
                ? "اكتشف مجموعة مختارة من المشاريع السكنية الحصرية التي تمثل التزامنا بالتصميم المعماري الرفيع والقيمة طويلة الأمد."
                : "Explore a curated selection of exclusive residential projects representing our commitment to elevated architectural design and long-term value."}
            </p>
          </motion.div>
        </section>

        {/* Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
                <p className={`mt-4 text-brand-dark/60 ${isArabic ? "font-alexandria text-sm text-right" : "font-montserrat text-[13px] leading-relaxed"}`}>
                  {isArabic ? project.shortDescriptionAr : project.shortDescriptionEn}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
