"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function FloorPlanViewer({ floorPlans, isArabic }) {
  const [activeTab, setActiveTab] = useState(0);

  if (!floorPlans || floorPlans.length === 0) return null;

  const currentPlan = floorPlans[activeTab];

  return (
    <div className="bg-white border border-brand-dark/10 p-6 md:p-12">
      {/* Tabs */}
      <div className="flex flex-wrap border-b border-brand-dark/10 mb-8">
        {floorPlans.map((plan, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={`px-6 py-4 text-xs tracking-widest uppercase transition-colors relative ${
              activeTab === idx
                ? "text-brand-dark"
                : "text-brand-dark/40 hover:text-brand-dark/70"
            } ${isArabic ? "font-alexandria" : "font-montserrat"}`}
          >
            {isArabic ? plan.nameAr : plan.nameEn}
            {activeTab === idx && (
              <motion.div
                layoutId="activeTabFloorPlan"
                className="absolute bottom-[-1px] left-0 right-0 h-[1px] bg-brand-gold"
              />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
        >
          {/* Details */}
          <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col justify-center">
            <h3 className={`text-2xl mb-6 text-brand-dark ${isArabic ? "font-alexandria" : "font-cormorant"}`}>
              {isArabic ? currentPlan.nameAr : currentPlan.nameEn}
            </h3>
            
            <p className={`text-brand-dark/60 mb-10 leading-relaxed ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>
              {isArabic ? currentPlan.descriptionAr : currentPlan.descriptionEn}
            </p>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-10">
              <div className="border-t border-brand-dark/10 pt-3">
                <p className={`text-brand-dark/40 mb-1 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] uppercase tracking-widest"}`}>
                  {isArabic ? "المساحة" : "Area"}
                </p>
                <p className="font-cormorant text-2xl text-brand-dark">
                  {isArabic ? currentPlan.areaAr : currentPlan.area} <span className="text-sm">m²</span>
                </p>
              </div>
              
              {currentPlan.bedrooms !== "-" && (
                <div className="border-t border-brand-dark/10 pt-3">
                  <p className={`text-brand-dark/40 mb-1 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] uppercase tracking-widest"}`}>
                    {isArabic ? "غرف النوم" : "Bedrooms"}
                  </p>
                  <p className="font-cormorant text-2xl text-brand-dark">
                    {currentPlan.bedrooms}
                  </p>
                </div>
              )}
              
              <div className="border-t border-brand-dark/10 pt-3">
                <p className={`text-brand-dark/40 mb-1 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] uppercase tracking-widest"}`}>
                  {isArabic ? "الحمامات" : "Bathrooms"}
                </p>
                <p className="font-cormorant text-2xl text-brand-dark">
                  {currentPlan.bathrooms}
                </p>
              </div>

              {currentPlan.parking !== "-" && (
                <div className="border-t border-brand-dark/10 pt-3">
                  <p className={`text-brand-dark/40 mb-1 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] uppercase tracking-widest"}`}>
                    {isArabic ? "مواقف" : "Parking"}
                  </p>
                  <p className="font-cormorant text-2xl text-brand-dark">
                    {currentPlan.parking}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className={`bg-brand-dark text-white px-6 py-4 hover:bg-brand-secondary transition-colors text-center ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] uppercase tracking-widest"}`}>
                {isArabic ? "تحميل المخطط" : "Download Plan"}
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-8 order-1 lg:order-2 bg-brand-offwhite/50 p-8 flex items-center justify-center min-h-[400px]">
            <div className="relative w-full max-w-[500px] aspect-[4/3] mix-blend-multiply opacity-80">
              <Image 
                src={currentPlan.image || "/images/property-exterior.jpg"} 
                alt={currentPlan.nameEn} 
                fill 
                className="object-contain" 
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
