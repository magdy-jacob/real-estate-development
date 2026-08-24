"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";
import { projects } from "@/data/projects";
import { extractFilterOptions, filterProjects } from "@/utils/filterProjects";
import { FilterSidebar, FilterChips, FilterDrawer } from "@/components/FilterComponents";

export default function DevelopmentsPage() {
  const { isArabic } = useLanguage();

  const [activeFilters, setActiveFilters] = useState({
    locations: [],
    types: [],
    bedrooms: [],
    statuses: [],
    minPrice: null,
    maxPrice: null,
    minArea: null,
    maxArea: null
  });

  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const filterOptions = useMemo(() => extractFilterOptions(projects), []);
  const filteredProjects = useMemo(() => filterProjects(projects, activeFilters, isArabic), [activeFilters, isArabic]);

  return (
    <>
      <Navbar />
      <main dir={isArabic ? "rtl" : "ltr"} className="bg-brand-offwhite min-h-screen pt-32 pb-24">
        {/* Header */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-16">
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

        <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className={`flex flex-col lg:flex-row gap-12 ${isArabic ? "lg:flex-row-reverse" : ""}`}>
            
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-72 shrink-0">
              <FilterSidebar 
                options={filterOptions} 
                active={activeFilters} 
                onChange={setActiveFilters} 
                isArabic={isArabic} 
              />
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              
              {/* Mobile Filter Button & Results Count */}
              <div className={`flex items-center justify-between mb-8 pb-4 border-b border-brand-dark/10 ${isArabic ? "flex-row-reverse" : ""}`}>
                <p className={`text-brand-dark ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                  {isArabic 
                    ? `${String(filteredProjects.length).padStart(2, '0')} مشاريع` 
                    : `${String(filteredProjects.length).padStart(2, '0')} Developments`}
                </p>
                <button 
                  className={`lg:hidden flex items-center gap-2 text-brand-dark hover:text-brand-secondary transition-colors ${
                    isArabic ? "flex-row-reverse font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"
                  }`}
                  onClick={() => setIsMobileDrawerOpen(true)}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  {isArabic ? "تصفية" : "Filters"}
                </button>
              </div>

              {/* Active Filter Chips */}
              <FilterChips 
                active={activeFilters} 
                onChange={setActiveFilters} 
                isArabic={isArabic} 
              />

              {/* Projects Grid */}
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-12 gap-y-20">
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, index) => (
                      <motion.div
                        key={project.slug}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                      >
                        <ProjectCard project={project} />
                        <p className={`mt-4 text-brand-dark/60 ${isArabic ? "font-alexandria text-sm text-right" : "font-montserrat text-[13px] leading-relaxed"}`}>
                          {isArabic ? project.shortDescriptionAr : project.shortDescriptionEn}
                        </p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`py-20 text-center ${isArabic ? "font-alexandria" : "font-montserrat"}`}
                >
                  <p className="text-brand-dark/60 text-lg mb-6">
                    {isArabic ? "لا توجد مشاريع مطابقة للاختيارات الحالية." : "No developments match your current selection."}
                  </p>
                  <button 
                    onClick={() => setActiveFilters({
                      locations: [], types: [], bedrooms: [], statuses: [],
                      minPrice: null, maxPrice: null, minArea: null, maxArea: null
                    })}
                    className={`inline-block border border-brand-secondary text-brand-secondary px-8 py-3 hover:bg-brand-secondary hover:text-white transition-colors ${
                      isArabic ? "text-sm" : "text-xs tracking-widest uppercase"
                    }`}
                  >
                    {isArabic ? "مسح التصفية" : "Clear Filters"}
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>

      <FilterDrawer 
        isOpen={isMobileDrawerOpen} 
        onClose={() => setIsMobileDrawerOpen(false)}
        options={filterOptions}
        active={activeFilters}
        onChange={setActiveFilters}
        isArabic={isArabic}
      />

      <Footer />
    </>
  );
}
