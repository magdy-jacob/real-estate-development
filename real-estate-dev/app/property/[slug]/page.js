"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Breadcrumb from "@/components/Breadcrumb";
import { useLanguage } from "@/context/LanguageContext";
import { getPropertyBySlug, properties } from "@/data/properties";

// New modular components for specific sections
import FullscreenGallery from "./FullscreenGallery";
import FloorPlanViewer from "./FloorPlanViewer";
import PropertyContactForm from "./PropertyContactForm";
import RelatedResidences from "./RelatedResidences";

/* ── Page ── */
export default function PropertyPage({ params }) {
  const { isArabic } = useLanguage();
  const { slug }     = use(params);
  const property     = getPropertyBySlug(slug);

  if (!property) notFound();

  // Helper variables for translations
  const title       = isArabic ? property.titleAr       : property.titleEn;
  const location    = isArabic ? property.locationAr    : property.locationEn;
  const type        = isArabic ? property.typeAr        : property.typeEn;
  const description = isArabic ? property.descriptionAr : property.descriptionEn;
  const features    = isArabic ? property.featuresAr    : property.featuresEn;
  const price       = isArabic ? property.priceAr       : property.price;
  const area        = isArabic ? property.areaAr        : property.area;
  const beds        = isArabic ? property.bedroomsAr    : `${property.bedrooms}`;
  const baths       = isArabic ? property.bathroomsAr   : `${property.bathrooms}`;
  const parking     = isArabic ? property.parkingAr     : `${property.parking || '-'}`;
  const floors      = isArabic ? property.floorsAr      : `${property.floors || '-'}`;
  const completion  = isArabic ? property.completionDateAr : property.completionDate;
  const availabilityStatus = isArabic ? property.availability?.statusAr || property.statusAr : property.availability?.status || property.status;

  // Formatting helpers
  const labelClass = isArabic ? "text-xs font-alexandria text-brand-dark/40 mb-1" : "text-[9px] tracking-[0.2em] uppercase font-montserrat text-brand-dark/40 mb-1";
  const valueClass = isArabic ? "text-sm font-alexandria text-brand-dark" : "text-sm font-montserrat font-medium text-brand-dark";
  const sectionTitleClass = isArabic ? "font-alexandria text-2xl lg:text-3xl font-medium" : "font-cormorant text-3xl lg:text-4xl font-light";
  const sectionLabelClass = isArabic ? "font-alexandria text-xs text-brand-secondary tracking-wide uppercase" : "font-montserrat text-[9px] tracking-[0.3em] uppercase text-brand-secondary";

  const renderSectionHeader = (titleEn, titleAr) => (
    <div className="flex items-center gap-3 mb-10">
      <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
      <h2 className={sectionLabelClass}>
        {isArabic ? titleAr : titleEn}
      </h2>
    </div>
  );

  return (
    <>
      <Navbar />
      <main dir={isArabic ? "rtl" : "ltr"} className="bg-brand-offwhite min-h-screen">
        
        {/* Compact Breadcrumb Section */}
        <section className="pt-28 pb-4 px-6 md:px-12 lg:px-20 border-b border-brand-dark/5">
          <div className="max-w-7xl mx-auto">
            <Breadcrumb label={title} arabicLabel={title} />
          </div>
        </section>

        {/* 01 — PROPERTY HERO */}
        <section className="py-12 md:py-16 border-b border-brand-dark/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
              
              {/* Image (Left) */}
              <div className="lg:col-span-7 relative aspect-[4/3] w-full overflow-hidden">
                <Image 
                  src={property.heroImage || property.image} 
                  alt={title} 
                  fill 
                  priority
                  className="object-cover" 
                />
              </div>

              {/* Info (Right) */}
              <div className="lg:col-span-5 flex flex-col justify-center h-full">
                <div className="mb-8">
                  <p className={`text-brand-secondary mb-3 ${labelClass}`}>
                    {property.project || title} — {location}
                  </p>
                  <h1 className={`text-brand-dark leading-tight mb-4 ${
                    isArabic
                      ? "text-4xl md:text-5xl lg:text-5xl font-alexandria font-medium"
                      : "text-4xl md:text-5xl lg:text-6xl font-cormorant font-light"
                  }`}>
                    {title}
                  </h1>
                  <p className={valueClass}>{type}</p>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
                  <div className="border-t border-brand-dark/10 pt-3">
                    <p className={labelClass}>{isArabic ? "السعر الابتدائي" : "Starting Price"}</p>
                    <p className="font-cormorant text-2xl md:text-3xl text-brand-dark">{price}</p>
                  </div>
                  <div className="border-t border-brand-dark/10 pt-3">
                    <p className={labelClass}>{isArabic ? "الحالة" : "Availability"}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`w-2 h-2 rounded-full ${
                        availabilityStatus.toLowerCase() === "available" || availabilityStatus === "متاح" 
                          ? "bg-green-500" : "bg-brand-gold"
                      }`} />
                      <p className={valueClass}>{availabilityStatus}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-y-4 gap-x-4 mb-10 border-t border-b border-brand-dark/10 py-6">
                  <div>
                    <p className={labelClass}>{isArabic ? "المساحة" : "Area"}</p>
                    <p className={valueClass}>{area}</p>
                  </div>
                  <div>
                    <p className={labelClass}>{isArabic ? "غرف النوم" : "Bedrooms"}</p>
                    <p className={valueClass}>{beds}</p>
                  </div>
                  <div>
                    <p className={labelClass}>{isArabic ? "الحمامات" : "Bathrooms"}</p>
                    <p className={valueClass}>{baths}</p>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col gap-3">
                  <a href="#viewing" className={`flex items-center justify-center gap-3 bg-brand-dark text-white py-5 hover:bg-brand-secondary transition-colors ${
                    isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"
                  }`}>
                    {isArabic ? "احجز زيارة خاصة" : "Book a Private Viewing"}
                  </a>
                  <a href="#details" className={`flex items-center justify-center gap-3 border border-brand-dark/20 text-brand-dark py-4 hover:bg-brand-dark hover:text-white transition-colors ${
                    isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"
                  }`}>
                    {isArabic ? "طلب التفاصيل" : "Request Details"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — IMAGE GALLERY */}
        {property.gallery && property.gallery.length > 0 && (
          <section className="py-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 border-b border-brand-dark/5">
            {renderSectionHeader("Image Gallery", "معرض الصور")}
            <FullscreenGallery images={property.gallery} title={title} isArabic={isArabic} />
          </section>
        )}

        {/* 03 — PROPERTY OVERVIEW & 04 — KEY SPECIFICATIONS */}
        <section className="py-20 border-b border-brand-dark/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Overview */}
              <div className="lg:col-span-7">
                {renderSectionHeader("About The Residence", "عن المسكن")}
                <p className={`text-brand-dark/70 ${
                  isArabic ? "text-base font-alexandria leading-[2.2]" : "text-sm font-montserrat leading-[2]"
                }`} style={{ whiteSpace: "pre-line" }}>
                  {description}
                </p>
              </div>

              {/* Specs */}
              <div className="lg:col-span-5 bg-white p-8 border border-brand-dark/10">
                <h3 className={`text-xl mb-8 border-b border-brand-dark/10 pb-4 ${isArabic ? "font-alexandria" : "font-cormorant font-medium"}`}>
                  {isArabic ? "المواصفات الرئيسية" : "Key Specifications"}
                </h3>
                <div className="space-y-4">
                  {[
                    { label: isArabic ? "نوع العقار" : "Property Type", value: type },
                    { label: isArabic ? "المساحة" : "Area", value: area },
                    { label: isArabic ? "غرف النوم" : "Bedrooms", value: beds },
                    { label: isArabic ? "الحمامات" : "Bathrooms", value: baths },
                    { label: isArabic ? "المواقف" : "Parking", value: parking },
                    { label: isArabic ? "الطوابق" : "Floors", value: floors },
                    { label: isArabic ? "سنة التسليم" : "Completion", value: completion },
                    { label: isArabic ? "الموقع" : "Location", value: location }
                  ].map((spec, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-brand-dark/5 pb-3">
                      <span className={labelClass}>{spec.label}</span>
                      <span className={valueClass}>{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 05 — FLOOR PLANS */}
        {property.floorPlans && property.floorPlans.length > 0 && (
          <section className="py-20 bg-brand-offwhite border-b border-brand-dark/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
              {renderSectionHeader("Floor Plans", "المخططات الطابقية")}
              <FloorPlanViewer floorPlans={property.floorPlans} isArabic={isArabic} />
            </div>
          </section>
        )}

        {/* 06 — ARCHITECTURAL DETAILS */}
        {property.architecture && (
          <section className="py-24 border-b border-brand-dark/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
              {renderSectionHeader("Architectural Details", "التفاصيل المعمارية")}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                {[
                  { key: 'form', nameEn: 'Form', nameAr: 'التصميم' },
                  { key: 'material', nameEn: 'Material', nameAr: 'المواد' },
                  { key: 'light', nameEn: 'Light', nameAr: 'الضوء' },
                  { key: 'space', nameEn: 'Space', nameAr: 'المساحة' }
                ].map((item, i) => property.architecture[`${item.key}En`] && (
                  <div key={i} className="flex flex-col">
                    <h3 className={`text-2xl mb-4 text-brand-dark ${isArabic ? "font-alexandria" : "font-cormorant"}`}>
                      {isArabic ? item.nameAr : item.nameEn}
                    </h3>
                    <div className="w-8 h-[1px] bg-brand-gold mb-6" />
                    <p className={`text-brand-dark/60 leading-relaxed ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>
                      {isArabic ? property.architecture[`${item.key}Ar`] : property.architecture[`${item.key}En`]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 07 — INTERIOR / LIFESTYLE */}
        {property.lifestyle && property.lifestyle.length > 0 && (
          <section className="py-24 bg-white border-b border-brand-dark/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
              {renderSectionHeader("Interior & Lifestyle", "الداخلي وأسلوب الحياة")}
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {property.lifestyle.map((item, idx) => (
                  <div key={idx} className="group">
                    <div className="relative aspect-[4/5] w-full overflow-hidden mb-6 bg-brand-offwhite">
                      <Image 
                        src={item.image} 
                        alt={isArabic ? item.titleAr : item.titleEn} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <h4 className={`text-lg mb-3 text-brand-dark ${isArabic ? "font-alexandria font-medium" : "font-cormorant"}`}>
                      {isArabic ? item.titleAr : item.titleEn}
                    </h4>
                    <p className={`text-brand-dark/60 ${isArabic ? "font-alexandria text-xs leading-[1.8]" : "font-montserrat text-xs leading-[1.8]"}`}>
                      {isArabic ? item.descriptionAr : item.descriptionEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 08 — AMENITIES / FEATURES */}
        {features && features.length > 0 && (
          <section className="py-20 border-b border-brand-dark/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
              {renderSectionHeader("Features & Amenities", "المميزات والمرافق")}
              
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-12">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-brand-gold mt-1 text-[10px]">◈</span>
                    <span className={`text-brand-dark/70 ${isArabic ? "text-sm font-alexandria leading-[1.6]" : "text-xs font-montserrat leading-[1.6]"}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* 09 — LOCATION */}
        {property.locationInfo && (
          <section className="py-20 border-b border-brand-dark/5 bg-white">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
              {renderSectionHeader("Location", "الموقع")}
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-5">
                  <h3 className={`text-3xl mb-4 text-brand-dark ${isArabic ? "font-alexandria" : "font-cormorant font-light"}`}>
                    {isArabic ? property.locationInfo.districtAr : property.locationInfo.districtEn}
                  </h3>
                  <p className={`text-brand-secondary/60 mb-8 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] tracking-[0.2em] uppercase"}`}>
                    {property.project || title}
                  </p>
                  <p className={`text-brand-dark/70 mb-10 ${isArabic ? "font-alexandria text-sm leading-[2]" : "font-montserrat text-sm leading-[1.8]"}`}>
                    {isArabic ? property.locationInfo.contextAr : property.locationInfo.contextEn}
                  </p>

                  {property.locationInfo.landmarks && (
                    <div className="space-y-4">
                      {property.locationInfo.landmarks.map((lm, idx) => (
                        <div key={idx} className="flex justify-between items-center border-b border-brand-dark/10 pb-3">
                          <span className={`text-brand-dark ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>
                            {isArabic ? lm.nameAr : lm.nameEn}
                          </span>
                          <span className={`text-brand-gold ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                            {isArabic ? lm.distanceAr : lm.distanceEn}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="lg:col-span-7">
                  <div className="relative aspect-[4/3] w-full border border-brand-dark/10 p-4 bg-brand-offwhite">
                    <div className="relative w-full h-full">
                      {/* Concept location visual - using hero image as placeholder */}
                      <Image 
                        src={property.heroImage || property.image} 
                        alt="Location Visual" 
                        fill 
                        className="object-cover opacity-80 mix-blend-multiply"
                      />
                      <div className="absolute inset-0 bg-brand-dark/10"></div>
                      {/* Decorative marker */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-brand-gold/80 rounded-full flex items-center justify-center border-2 border-white shadow-lg shadow-black/20">
                        <div className="w-2 h-2 bg-brand-dark rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 10 — AVAILABILITY & 11 — PRICE / PAYMENT INFO */}
        <section id="details" className="py-24 border-b border-brand-dark/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            {renderSectionHeader("Availability & Pricing", "التوفر والأسعار")}
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              
              {/* Availability Table */}
              <div>
                <h3 className={`text-2xl mb-8 text-brand-dark ${isArabic ? "font-alexandria" : "font-cormorant font-light"}`}>
                  {isArabic ? "معلومات الوحدة" : "Unit Information"}
                </h3>
                
                {property.availability ? (
                  <div className="border border-brand-dark/10 bg-white">
                    {[
                      { label: isArabic ? "الوحدة" : "Unit", value: isArabic ? property.availability.unitAr : property.availability.unit },
                      { label: isArabic ? "النوع" : "Type", value: isArabic ? property.availability.typeAr : property.availability.type },
                      { label: isArabic ? "المساحة" : "Area", value: isArabic ? property.availability.areaAr : property.availability.area },
                      { label: isArabic ? "غرف النوم" : "Bedrooms", value: isArabic ? property.availability.bedroomsAr : property.availability.bedrooms },
                      { label: isArabic ? "السعر" : "Price", value: isArabic ? property.availability.priceAr : property.availability.price },
                      { label: isArabic ? "الحالة" : "Status", value: isArabic ? property.availability.statusAr : property.availability.status, isStatus: true },
                    ].map((row, idx) => (
                      <div key={idx} className="flex justify-between items-center p-4 border-b border-brand-dark/5 last:border-0">
                        <span className={labelClass}>{row.label}</span>
                        {row.isStatus ? (
                          <span className={`px-2 py-1 text-[9px] uppercase tracking-widest border ${
                            row.value.toLowerCase() === "available" || row.value === "متاح" 
                              ? "border-green-400 text-green-500" 
                              : "border-brand-gold text-brand-gold"
                          }`}>
                            {row.value}
                          </span>
                        ) : (
                          <span className={valueClass}>{row.value}</span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 border border-brand-dark/10 text-center bg-white">
                    <p className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs"}`}>
                      {isArabic ? "معلومات الوحدة غير متوفرة" : "Unit information not available"}
                    </p>
                  </div>
                )}
              </div>

              {/* Payment Plan */}
              <div>
                <h3 className={`text-2xl mb-8 text-brand-dark flex justify-between items-end ${isArabic ? "font-alexandria" : "font-cormorant font-light"}`}>
                  <span>{isArabic ? "خطة الدفع" : "Payment Plan"}</span>
                  <span className={`text-brand-secondary/60 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>
                    {isArabic ? "ابتداءً من" : "Starting from"} {price}
                  </span>
                </h3>

                {property.paymentPlan && property.paymentPlan.length > 0 ? (
                  <div className="space-y-4">
                    {property.paymentPlan.map((plan, idx) => (
                      <div key={idx} className="flex items-center gap-6 p-6 border border-brand-dark/10 bg-white">
                        <div className={`text-3xl text-brand-gold w-16 text-center ${isArabic ? "font-alexandria font-light" : "font-cormorant"}`}>
                          {plan.percent}
                        </div>
                        <div className="flex-1 border-l border-brand-dark/10 pl-6 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-6">
                          <h4 className={`text-brand-dark mb-1 ${isArabic ? "font-alexandria text-sm font-medium" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                            {isArabic ? plan.titleAr : plan.titleEn}
                          </h4>
                          <p className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-wide"}`}>
                            {isArabic ? plan.descAr : plan.descEn}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div className="mt-6">
                      <span className={`block text-center text-brand-dark/40 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] tracking-widest uppercase"}`}>
                        {isArabic ? "* بيانات توضيحية. تواصل معنا لمعرفة التفاصيل الدقيقة." : "* Concept data. Request full details."}
                      </span>
                    </div>
                  </div>
                ) : (
                   <div className="p-8 border border-brand-dark/10 text-center bg-white">
                    <p className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs"}`}>
                      {isArabic ? "خطة الدفع غير متوفرة" : "Payment plan not available"}
                    </p>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* 12 — CONTACT / PRIVATE VIEWING */}
        <section id="viewing" className="py-24 border-b border-brand-dark/5">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <PropertyContactForm propertyName={`${property.project || title} — ${property.availability?.unit || ''}`} isArabic={isArabic} />
          </div>
        </section>

        {/* 14 — RELATED RESIDENCES */}
        <RelatedResidences currentSlug={slug} properties={properties} isArabic={isArabic} />

        <Footer />
      </main>
      
      {/* 13 — WHATSAPP */}
      <WhatsAppButton message={
        isArabic 
          ? `مرحباً، أنا مهتم بعقار ${property.project || title} — وحدة ${property.availability?.unitAr || ''}. أرغب في معرفة المزيد عن التوفر وخطط الدفع.` 
          : `Hi, I'm interested in ${property.project || title} — Unit ${property.availability?.unit || ''}. I would like to know more about availability and payment plans.`
      } />
    </>
  );
}
