"use client";

import Image from "next/image";

export default function PropertyDeepDive({ project, isArabic }) {
  if (!project) return null;

  const sectionLabel = isArabic ? "font-alexandria text-xs" : "font-montserrat text-[9px] tracking-[0.3em] uppercase";
  const titleStyle = isArabic ? "font-alexandria text-2xl lg:text-3xl font-medium" : "font-cormorant text-3xl lg:text-4xl font-light";

  return (
    <div className="w-full">
      {/* ── Amenities Section ── */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-20 border-t border-brand-dark/8">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
              <span className={`text-brand-secondary ${sectionLabel}`}>
                {isArabic ? "المرافق" : "Amenities"}
              </span>
            </div>
            <h2 className={`text-brand-dark mb-12 ${titleStyle}`}>
              {isArabic ? "أسلوب حياة متكامل" : "Curated Lifestyle"}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
              {project.amenities.map((item, i) => (
                <div key={i} className="group flex flex-col">
                  <div className="relative w-full aspect-[4/5] mb-6 overflow-hidden bg-brand-dark/5">
                    {item.image && (
                      <Image src={item.image} alt={isArabic ? item.titleAr : item.titleEn} fill className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out mix-blend-multiply" />
                    )}
                  </div>
                  <h3 className={`text-brand-dark mb-3 ${isArabic ? "font-alexandria text-xl font-medium" : "font-cormorant text-2xl font-light"}`}>
                    {isArabic ? item.titleAr : item.titleEn}
                  </h3>
                  <div className="w-6 h-px bg-brand-gold mb-3" />
                  <p className={`text-brand-dark/60 ${isArabic ? "font-alexandria text-sm leading-[2]" : "font-montserrat text-xs leading-relaxed"}`}>
                    {isArabic ? item.descAr : item.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Masterplan Section ── */}
      {project.masterplanImage && (
        <section className="py-20 bg-brand-dark text-brand-offwhite">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
                  <span className={`text-brand-offwhite/50 ${sectionLabel}`}>
                    {isArabic ? "المخطط الرئيسي" : "Masterplan"}
                  </span>
                </div>
                <h2 className={`mb-6 ${titleStyle}`}>
                  {isArabic ? "تصميم ذكي" : "Intelligent Layout"}
                </h2>
                <p className={`text-brand-offwhite/60 mb-8 ${isArabic ? "font-alexandria text-base leading-[2]" : "font-montserrat text-sm leading-[1.8]"}`}>
                  {isArabic ? "اكتشف توزيع الوحدات والمرافق ضمن بيئة متكاملة تضمن الخصوصية والتواصل السلس." : "Explore the distribution of units and amenities within an integrated environment that ensures privacy and seamless connectivity."}
                </p>
                <div className="space-y-4">
                  {project.masterplanHotspots?.map((spot, i) => (
                    <div key={i} className="flex justify-between items-center border-b border-brand-offwhite/10 pb-2">
                      <span className={`text-brand-gold ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                        {isArabic ? spot.nameAr : spot.nameEn}
                      </span>
                      <span className={`text-brand-offwhite/60 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px]"}`}>
                        {isArabic ? spot.typeAr : spot.typeEn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-8">
                <div className="relative w-full aspect-[16/9] bg-brand-offwhite/5 border border-brand-offwhite/10 overflow-hidden group">
                  <Image src={project.masterplanImage} alt="Masterplan" fill className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
                  {/* Hotspots Demo */}
                  {project.masterplanHotspots?.map((spot, i) => (
                    <div key={i} className="absolute group/spot cursor-pointer" style={{ left: `${spot.x}%`, top: `${spot.y}%` }}>
                      <div className="w-6 h-6 bg-brand-gold/80 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-black/20">
                        <span className="w-2 h-2 bg-brand-dark rounded-full" />
                      </div>
                      <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-brand-dark border border-brand-offwhite/10 p-4 shadow-xl opacity-0 pointer-events-none group-hover/spot:opacity-100 transition-opacity duration-300 w-max min-w-[200px] z-20 ${isArabic ? "text-right" : "text-left"}`}>
                        <p className={`text-brand-gold mb-1 ${isArabic ? "font-alexandria text-sm font-medium" : "font-cormorant text-base"}`}>{isArabic ? spot.nameAr : spot.nameEn}</p>
                        <p className={`text-brand-offwhite mb-3 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest uppercase"}`}>{isArabic ? spot.typeAr : spot.typeEn}</p>
                        <div className={`grid grid-cols-2 gap-2 text-brand-offwhite/60 mb-3 border-t border-brand-offwhite/10 pt-2 ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] uppercase"}`}>
                          <div><span className="block text-brand-offwhite/40 mb-0.5">{isArabic ? "المساحة" : "Area"}</span>{isArabic ? spot.areaAr : spot.areaEn}</div>
                          <div><span className="block text-brand-offwhite/40 mb-0.5">{isArabic ? "السعر" : "Price"}</span>{isArabic ? spot.priceAr : spot.priceEn}</div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-1 text-[9px] border ${spot.statusEn === "Available" ? "border-green-400 text-green-400" : "border-brand-offwhite/30 text-brand-offwhite/50"}`}>
                            {isArabic ? spot.statusAr : spot.statusEn}
                          </span>
                          <span className={`text-brand-gold hover:text-white transition-colors ${isArabic ? "font-alexandria text-[10px]" : "font-montserrat text-[9px] uppercase tracking-widest"}`}>
                            {isArabic ? "عرض الوحدة" : "View Unit"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Floor Plans Section ── */}
      {project.floorPlans && project.floorPlans.length > 0 && (
        <section className="py-20 bg-brand-offwhite">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
              <span className={`text-brand-secondary ${sectionLabel}`}>
                {isArabic ? "التصميم الداخلي" : "Architecture"}
              </span>
              <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
            </div>
            <h2 className={`text-brand-dark text-center mb-16 ${titleStyle}`}>
              {isArabic ? "المخططات الطابقية" : "Floor Plans"}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {project.floorPlans.map((plan, idx) => (
                <div key={idx} className="group flex flex-col md:flex-row gap-8 items-center bg-white p-6 border border-brand-dark/5 hover:border-brand-gold/30 transition-colors">
                  <div className="relative w-full md:w-1/2 aspect-[1/1] bg-brand-dark/5 overflow-hidden">
                    {plan.image && (
                      <Image src={plan.image} alt={isArabic ? plan.titleAr : plan.titleEn} fill className="object-contain p-4 opacity-80 mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />
                    )}
                  </div>
                  <div className="w-full md:w-1/2">
                    <h3 className={`text-brand-dark mb-2 ${isArabic ? "font-alexandria text-xl font-medium" : "font-cormorant text-2xl font-light"}`}>
                      {isArabic ? plan.titleAr : plan.titleEn}
                    </h3>
                    <p className={`text-brand-gold mb-6 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                      {isArabic ? plan.areaAr : plan.areaEn}
                    </p>
                    <div className="grid grid-cols-3 gap-2 mb-6">
                      <div className="text-center p-2 border border-brand-dark/5 bg-brand-offwhite/50">
                        <span className="block text-lg text-brand-dark mb-0.5">{plan.beds}</span>
                        <span className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-[9px]" : "font-montserrat text-[8px] uppercase tracking-wider"}`}>{isArabic ? "غرف نوم" : "Beds"}</span>
                      </div>
                      <div className="text-center p-2 border border-brand-dark/5 bg-brand-offwhite/50">
                        <span className="block text-lg text-brand-dark mb-0.5">{plan.baths}</span>
                        <span className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-[9px]" : "font-montserrat text-[8px] uppercase tracking-wider"}`}>{isArabic ? "حمامات" : "Baths"}</span>
                      </div>
                      <div className="text-center p-2 border border-brand-dark/5 bg-brand-offwhite/50">
                        <span className="block text-lg text-brand-dark mb-0.5">{plan.parking}</span>
                        <span className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-[9px]" : "font-montserrat text-[8px] uppercase tracking-wider"}`}>{isArabic ? "مواقف" : "Parking"}</span>
                      </div>
                    </div>
                    
                    <div className={`flex flex-col gap-2 ${isArabic ? "text-sm font-alexandria" : "text-[10px] font-montserrat uppercase tracking-widest"}`}>
                      <button className="w-full py-3 bg-brand-dark text-brand-offwhite hover:bg-brand-secondary transition-colors">
                        {isArabic ? "عرض المخطط" : "View Floor Plan"}
                      </button>
                      <div className="flex flex-col gap-2">
                        <button className="w-full py-3 px-4 border border-brand-dark/20 text-brand-dark hover:bg-brand-dark/5 transition-colors">
                          {isArabic ? "تحميل المخطط" : "Download"}
                        </button>
                        <a href="#viewing" className="flex items-center justify-center w-full py-3 px-4 border border-brand-dark/20 text-brand-dark hover:bg-brand-dark/5 transition-colors">
                          {isArabic ? "طلب تفاصيل" : "Request Details"}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Location Section ── */}
      {project.location && (
        <section className="py-20 border-t border-brand-dark/8">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
              <span className={`text-brand-secondary ${sectionLabel}`}>
                {isArabic ? "الموقع" : "Location"}
              </span>
            </div>
            <h2 className={`text-brand-dark mb-12 ${titleStyle}`}>
              {isArabic ? "موقع استراتيجي" : "Strategic Connectivity"}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="aspect-[16/9] w-full relative overflow-hidden border border-brand-dark/10 group">
                <Image src={project.location.mapImage} alt="Location" fill className="object-cover opacity-80" />
                <div className="absolute inset-0 bg-brand-dark/20 transition-opacity duration-500 group-hover:opacity-0" />
              </div>
              <div>
                <ul className="space-y-6">
                  {project.location.distances?.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-6 border-b border-brand-dark/10 pb-4">
                      <span className={`text-brand-gold font-light text-2xl md:text-3xl min-w-[100px] ${isArabic ? "font-alexandria" : "font-cormorant"}`}>
                        {isArabic ? item.timeAr : item.timeEn}
                      </span>
                      <span className={`text-brand-dark ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>
                        {isArabic ? item.destAr : item.destEn}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Payment Plan Section ── */}
      {project.paymentPlan && project.paymentPlan.length > 0 && (
        <section className="py-20 border-t border-brand-dark/8 bg-[#FAFAFA]">
          <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
              <span className={`text-brand-secondary ${sectionLabel}`}>
                {isArabic ? "الاستثمار" : "Investment"}
              </span>
              <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
            </div>
            <h2 className={`text-brand-dark mb-16 ${titleStyle}`}>
              {isArabic ? "خطة دفع مرنة" : "Flexible Payment Plan"}
            </h2>

            <div className={`grid grid-cols-1 md:grid-cols-${Math.min(project.paymentPlan.length, 4)} divide-y md:divide-y-0 md:divide-x divide-brand-dark/10 border border-brand-dark/10 bg-white`}>
              {project.paymentPlan.map((m, idx) => (
                <div key={idx} className="p-8 hover:bg-brand-offwhite/50 transition-colors duration-300">
                  <p className={`text-4xl lg:text-5xl text-brand-dark mb-4 ${isArabic ? "font-alexandria font-light" : "font-cormorant"}`}>
                    {m.percent}
                  </p>
                  <h4 className={`text-brand-gold mb-2 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[11px] tracking-[0.2em] uppercase"}`}>
                    {isArabic ? m.titleAr : m.titleEn}
                  </h4>
                  <p className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-xs leading-relaxed" : "font-montserrat text-[10px] leading-relaxed uppercase tracking-wider"}`}>
                    {isArabic ? m.descAr : m.descEn}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
               <button className={`border border-brand-gold hover:bg-brand-gold hover:text-brand-dark px-8 py-4 transition-colors duration-300 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.18em] uppercase"}`}>
                 {isArabic ? "طلب التفاصيل الكاملة" : "Request Full Details"}
               </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

