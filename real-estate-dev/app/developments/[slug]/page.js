"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { getProjectBySlug } from "@/data/projects";
import PropertyDeepDive from "@/components/PropertyDeepDive";
import ContactSection from "@/components/ContactSection";
import PrivateViewingForm from "@/components/PrivateViewingForm";

import ProjectArchitecture from "@/components/ProjectArchitecture";
import ProjectGallery from "@/components/ProjectGallery";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  
  if (!project) return {};

  return {
    title: `${project.nameEn} | Real Estate Development`,
    description: project.visionEn,
    openGraph: {
      title: project.nameEn,
      description: project.visionEn,
      images: [project.heroImage],
    },
  };
}

export default function ProjectPage({ params }) {
  const { isArabic } = useLanguage();
  const { slug } = use(params);
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const name = isArabic ? project.nameAr : project.nameEn;
  const location = isArabic ? project.locationAr : project.locationEn;
  const type = isArabic ? project.typeAr : project.typeEn;
  const startingPrice = isArabic ? project.startingPriceAr : project.startingPrice;
  const status = isArabic ? project.statusAr : project.statusEn;

  return (
    <>
      <Navbar />
      <main dir={isArabic ? "rtl" : "ltr"} className="bg-brand-offwhite min-h-screen">
        {/* Phase B: HERO */}
        <section className="relative h-screen min-h-[600px] flex flex-col justify-end pb-24 px-6 md:px-12 lg:px-20 overflow-hidden">
          <div className="absolute inset-0 bg-brand-dark">
            <Image 
              src={project.heroImage} 
              alt={name} 
              fill 
              className="object-cover opacity-60" 
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="w-8 h-px bg-brand-gold" />
                <span className={`text-brand-gold ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`}>
                  {location}
                </span>
              </div>
              <h1 className={`text-brand-offwhite mb-4 ${isArabic ? "font-alexandria text-4xl md:text-6xl font-medium" : "font-cormorant text-5xl md:text-7xl font-light"}`}>
                {name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-10">
                <div>
                  <p className={`text-brand-offwhite/50 mb-1 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>{isArabic ? "النوع" : "Type"}</p>
                  <p className={`text-brand-offwhite ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>{type}</p>
                </div>
                <div>
                  <p className={`text-brand-offwhite/50 mb-1 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>{isArabic ? "تبدأ من" : "Starting From"}</p>
                  <p className={`text-brand-offwhite ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>{startingPrice}</p>
                </div>
                <div>
                  <p className={`text-brand-offwhite/50 mb-1 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>{isArabic ? "الحالة" : "Status"}</p>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <p className={`text-brand-offwhite ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>{status}</p>
                  </div>
                </div>
              </div>

              <div className={`flex flex-col sm:flex-row flex-wrap gap-4 ${isArabic ? "sm:flex-row-reverse" : ""}`}>
                <a href="#brochure" className={`flex items-center justify-center gap-3 bg-brand-gold text-brand-dark px-8 py-4 hover:bg-white transition-colors duration-300 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[11px] tracking-[0.15em] uppercase"}`}>
                  {isArabic ? "طلب الكتيب" : "Request Brochure"}
                </a>
                <a href="#units" className={`flex items-center justify-center gap-3 border border-brand-offwhite/30 text-brand-offwhite px-8 py-4 hover:bg-brand-offwhite hover:text-brand-dark transition-colors duration-300 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[11px] tracking-[0.15em] uppercase"}`}>
                  {isArabic ? "استكشف الوحدات" : "Explore Residences"}
                </a>
                <a href={`https://wa.me/966500000000?text=${encodeURIComponent(isArabic ? `مرحباً، أنا مهتم بمشروع ${name}.` : `Hi, I'm interested in ${name}.`)}`} target="_blank" rel="noreferrer" className={`flex items-center justify-center gap-3 border border-brand-offwhite/30 text-brand-offwhite px-8 py-4 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-colors duration-300 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[11px] tracking-[0.15em] uppercase"}`}>
                  {isArabic ? "واتساب" : "WhatsApp"}
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Phase B: STORY (Vision, Architecture, Experience) */}
        <section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 space-y-24">
            {[
              { title: isArabic ? "الرؤية" : "The Vision", text: isArabic ? project.visionAr : project.visionEn },
              { title: isArabic ? "العمارة" : "The Architecture", text: isArabic ? project.architectureAr : project.architectureEn },
              { title: isArabic ? "التجربة" : "The Experience", text: isArabic ? project.experienceAr : project.experienceEn }
            ].map((block, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
                <div className={`md:col-span-4 ${isArabic ? "md:col-start-9" : ""}`}>
                  <h3 className={`text-brand-gold ${isArabic ? "font-alexandria text-lg" : "font-montserrat text-sm tracking-[0.2em] uppercase"}`}>
                    {block.title}
                  </h3>
                </div>
                <div className={`md:col-span-8 ${isArabic ? "md:col-start-1 md:row-start-1" : ""}`}>
                  <p className={`text-brand-dark/80 ${isArabic ? "font-alexandria text-xl leading-[2.2]" : "font-cormorant text-3xl leading-relaxed"}`}>
                    {block.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Phase B: ARCHITECTURE & GALLERY */}
        <ProjectArchitecture project={project} />
        <ProjectGallery gallery={project.gallery} />

        {/* Phase C: SHARED DEEP DIVE SECTIONS (Amenities, Masterplan, Floor Plans, Payment Plan, Location) */}
        <PropertyDeepDive project={project} isArabic={isArabic} />
        
        {/* Phase C: AVAILABLE UNITS (Interactive Demo) */}
        <section id="units" className="py-24 bg-white border-t border-brand-dark/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
              <span className={`text-brand-secondary ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[9px] tracking-[0.3em] uppercase"}`}>
                {isArabic ? "التوفر" : "Availability"}
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse" dir={isArabic ? "rtl" : "ltr"}>
                <thead>
                  <tr className={`border-b border-brand-dark/10 text-brand-dark/50 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest uppercase"}`}>
                    <th className="py-4 font-normal">{isArabic ? "الوحدة" : "Unit"}</th>
                    <th className="py-4 font-normal">{isArabic ? "النوع" : "Type"}</th>
                    <th className="py-4 font-normal">{isArabic ? "المساحة" : "Area"}</th>
                    <th className="py-4 font-normal">{isArabic ? "غرف النوم" : "Beds"}</th>
                    <th className="py-4 font-normal">{isArabic ? "السعر" : "Price"}</th>
                    <th className="py-4 font-normal">{isArabic ? "الحالة" : "Status"}</th>
                    <th className="py-4 font-normal text-right"></th>
                  </tr>
                </thead>
                <tbody className={`text-brand-dark ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>
                  {project.units.map((u, i) => (
                    <tr key={i} className="border-b border-brand-dark/5 hover:bg-brand-dark/5 transition-colors">
                      <td className="py-6 font-medium">{u.id}</td>
                      <td className="py-6">{isArabic ? u.typeAr : u.typeEn}</td>
                      <td className="py-6">{isArabic ? u.areaAr : u.areaEn}</td>
                      <td className="py-6">{u.beds}</td>
                      <td className="py-6">{isArabic ? u.priceAr : u.priceEn}</td>
                      <td className="py-6">
                        <span className={`px-2 py-1 text-xs border ${
                          u.statusEn === "Available" ? "border-green-400 text-green-600" :
                          u.statusEn === "Reserved" ? "border-yellow-400 text-yellow-600" : "border-red-400 text-red-600"
                        }`}>
                          {isArabic ? u.statusAr : u.statusEn}
                        </span>
                      </td>
                      <td className="py-6 text-right">
                        <button className={`text-brand-gold hover:text-brand-dark transition-colors ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest uppercase"}`}>
                          {isArabic ? "عرض التفاصيل" : "View Details"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Phase C: BROCHURE & CONTACT */}
        <div id="brochure">
          <ContactSection />
        </div>
        
        {/* Phase C: PRIVATE VIEWING */}
        <PrivateViewingForm project={project} />
        
        <Footer />
      </main>
      <WhatsAppButton message={isArabic ? `مرحباً، أنا مهتم بمشروع ${name} وأرغب في معرفة المزيد عن الأسعار وخطط الدفع.` : `Hi, I'm interested in ${name} and would like to know more about availability and payment plans.`} />
    </>
  );
}
