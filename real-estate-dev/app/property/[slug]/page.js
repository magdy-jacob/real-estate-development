"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Breadcrumb from "@/components/Breadcrumb";
import { useLanguage } from "@/context/LanguageContext";
import { getPropertyBySlug } from "@/data/properties";

import PropertyDeepDive from "@/components/PropertyDeepDive";

/* ── Gallery sub-component ── */
function Gallery({ images, title }) {
  const [active,    setActive]    = useState(0);
  const [loaded,    setLoaded]    = useState({});

  return (
    <div>
      {/* Main image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
        {!loaded[active] && (
          <div className="absolute inset-0 bg-brand-dark/10 animate-shimmer" />
        )}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <Image
              src={images[active]}
              alt={`${title} — ${active + 1}`}
              fill
              className={`object-cover transition-opacity duration-500 ${loaded[active] ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority={active === 0}
              onLoad={() => setLoaded((p) => ({ ...p, [active]: true }))}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-1.5 mt-1.5">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Image ${i + 1}`}
              className={`relative overflow-hidden border transition-all duration-200 ${
                i === active ? "border-brand-gold opacity-100" : "border-transparent opacity-50 hover:opacity-80"
              }`}
              style={{ aspectRatio: "4/3" }}
            >
              <Image src={src} alt={`Thumb ${i + 1}`} fill className="object-cover" sizes="20vw" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Page ── */
export default function PropertyPage({ params }) {
  const { isArabic } = useLanguage();
  const { slug }     = use(params);
  const property     = getPropertyBySlug(slug);

  if (!property) notFound();

  const title       = isArabic ? property.titleAr       : property.titleEn;
  const location    = isArabic ? property.locationAr    : property.locationEn;
  const type        = isArabic ? property.typeAr        : property.typeEn;
  const description = isArabic ? property.descriptionAr : property.descriptionEn;
  const features    = isArabic ? property.featuresAr    : property.featuresEn;
  const price       = isArabic ? property.priceAr       : property.price;
  const area        = isArabic ? property.areaAr        : property.area;
  const beds        = isArabic ? property.bedroomsAr    : `${property.bedrooms}`;
  const baths       = isArabic ? property.bathroomsAr   : `${property.bathrooms}`;
  const completion  = isArabic ? property.completionDateAr : property.completionDate;

  const specLabel = isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.22em] uppercase font-montserrat";
  const specValue = isArabic ? "text-sm font-alexandria" : "text-xs font-montserrat font-medium";

  return (
    <>
      <Navbar />
      <main dir={isArabic ? "rtl" : "ltr"} className="bg-brand-offwhite min-h-screen">
        
        {/* Compact Breadcrumb Section */}
        <section className="pt-28 pb-4 px-6 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Breadcrumb label={title} arabicLabel={title} />
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Primary Image & Gallery — 7 cols */}
              <div className="lg:col-span-7">
                <Gallery images={property.gallery} title={title} />
              </div>

              {/* Property Information — 5 cols */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  {/* Title & Location */}
                  <div className="mb-6 pb-6 border-b border-brand-dark/8">
                    <p className={`text-brand-secondary mb-2 ${
                      isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.22em] uppercase font-montserrat"
                    }`}>
                      {location}
                    </p>
                    <h1 className={`text-brand-dark leading-tight ${
                      isArabic
                        ? "text-3xl md:text-4xl lg:text-5xl font-alexandria font-medium"
                        : "text-4xl md:text-5xl lg:text-5xl font-cormorant font-light"
                    }`}>
                      {title}
                    </h1>
                  </div>

                  {/* Price */}
                  <div className="mb-3 pb-2 ">
                    <p className={`${specLabel} text-brand-dark/35 mb-1`}>
                      {isArabic ? "السعر" : "Price"}
                    </p>
                    <p className="font-cormorant text-3xl md:text-4xl text-brand-dark font-light">{price}</p>
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-y-5 gap-x-4 mb-6">
                    {[
                      { label: isArabic ? "النوع"         : "Type",       value: type       },
                      { label: isArabic ? "المساحة"       : "Area",       value: area       },
                      { label: isArabic ? "غرف النوم"     : "Bedrooms",   value: beds       },
                      { label: isArabic ? "الحمامات"      : "Bathrooms",  value: baths      },
                      { label: isArabic ? "موعد التسليم"  : "Completion", value: completion },
                    ].map(({ label, value }) => (
                      <div key={label} className="border-t border-brand-dark/8 pt-3">
                        <p className={`${specLabel} text-brand-dark/35 mb-0.5`}>{label}</p>
                        <p className={specValue + " text-brand-dark"}>{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Status */}
                  <div className={`inline-flex items-center gap-2 border border-brand-secondary/25 px-3 py-1.5 mb-8 ${
                    isArabic ? "flex-row-reverse" : ""
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      property.status === "Available" ? "bg-green-400" : "bg-brand-gold"
                    }`} />
                    <span className={`text-brand-secondary ${
                      isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.12em] uppercase font-montserrat"
                    }`}>
                      {isArabic ? property.statusAr : property.status}
                    </span>
                  </div>

                  {/* CTA */}
                  <div className={`flex flex-col gap-3 ${isArabic ? "md:flex-row-reverse md:gap-4" : "md:flex-row md:gap-4"}`}>
                    <Link
                      href="/contact"
                      className={`group flex items-center justify-center gap-3 bg-brand-dark text-brand-offwhite px-6 py-4 flex-1 hover:bg-brand-secondary transition-colors duration-350 ${
                        isArabic ? "flex-row-reverse font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.18em] uppercase"
                      }`}
                    >
                      {isArabic ? "احجز زيارة خاصة" : "Book a Private Viewing"}
                      <span className={`text-brand-gold transition-transform duration-300 ${
                        isArabic ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
                      }`}>
                        {isArabic ? "←" : "→"}
                      </span>
                    </Link>
                    <button
                      className={`flex items-center justify-center gap-3 border border-brand-dark/20 text-brand-dark px-6 py-4 flex-1 hover:border-brand-dark hover:bg-brand-dark hover:text-brand-offwhite transition-all duration-350 ${
                        isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.18em] uppercase"
                      }`}
                    >
                      {isArabic ? "طلب الكتيب" : "Request Brochure"}
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Description & Features Below */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-16 lg:mt-24 pt-12 border-t border-brand-dark/8">
              {/* Description */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
                  <span className={`text-[9px] tracking-[0.3em] uppercase text-brand-secondary ${
                    isArabic ? "font-alexandria" : "font-montserrat"
                  }`}>
                    {isArabic ? "الوصف" : "About"}
                  </span>
                </div>
                <p className={`text-brand-dark/60 ${
                  isArabic ? "text-base font-alexandria leading-[2.1]" : "text-sm font-montserrat leading-[1.9]"
                }`} style={{ whiteSpace: "pre-line" }}>
                  {description}
                </p>
              </div>

              {/* Features */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
                  <span className={`text-[9px] tracking-[0.3em] uppercase text-brand-secondary ${
                    isArabic ? "font-alexandria" : "font-montserrat"
                  }`}>
                    {isArabic ? "المميزات" : "Features"}
                  </span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-3 gap-x-6">
                  {features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-brand-gold text-[10px] mt-1 flex-shrink-0">◈</span>
                      <span className={`text-brand-dark/65 ${
                        isArabic ? "text-sm font-alexandria" : "text-xs font-montserrat"
                      }`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </section>

        <PropertyDeepDive isArabic={isArabic} />
        <ContactSection />
        <Footer />
      </main>
      <WhatsAppButton message={isArabic ? `مرحباً، أنا مهتم بمشروع ${title} وأرغب في معرفة المزيد عن الأسعار وخطط الدفع.` : `Hi, I'm interested in ${title} and would like to know more about availability and payment plans.`} />
    </>
  );
}
