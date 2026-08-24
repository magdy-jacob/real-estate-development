"use client";

import Image from "next/image";
import { masterplanData, floorPlansData, amenitiesData, paymentPlanData } from "@/data/project-details";

export default function PropertyDeepDive({ isArabic }) {
  const lang = isArabic ? "ar" : "en";
  const masterplan = masterplanData[lang];
  const floorPlans = floorPlansData[lang];
  const amenities = amenitiesData[lang];
  const paymentPlan = paymentPlanData[lang];

  const sectionLabel = isArabic ? "font-alexandria text-xs" : "font-montserrat text-[9px] tracking-[0.3em] uppercase";
  const titleStyle = isArabic ? "font-alexandria text-2xl lg:text-3xl font-medium" : "font-cormorant text-3xl lg:text-4xl font-light";

  return (
    <div className="w-full">
      {/* ── Amenities Section ── */}
      <section className="py-20 border-t border-brand-dark/8">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
            <span className={`text-brand-secondary ${sectionLabel}`}>
              {isArabic ? "أسلوب الحياة" : "Lifestyle"}
            </span>
          </div>
          <h2 className={`text-brand-dark mb-12 ${titleStyle}`}>{amenities.title}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
            {amenities.items.map((item, i) => (
              <div key={i} className="group relative border border-brand-dark/5 p-6 hover:border-brand-gold/40 transition-colors duration-500">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                  {/* Decorative element mimicking icon */}
                  <div className="w-8 h-8 border border-brand-dark rounded-full" />
                </div>
                <h3 className={`text-brand-dark mb-2 ${isArabic ? "font-alexandria text-lg" : "font-montserrat text-sm tracking-wide uppercase"}`}>
                  {item.name}
                </h3>
                <p className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-sm leading-relaxed" : "font-montserrat text-xs leading-relaxed"}`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Masterplan Section ── */}
      <section className="py-20 bg-brand-dark text-brand-offwhite">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
                <span className={`text-brand-offwhite/50 ${sectionLabel}`}>
                  {isArabic ? "الموقع" : "Context"}
                </span>
              </div>
              <h2 className={`mb-6 ${titleStyle}`}>{masterplan.title}</h2>
              <p className={`text-brand-offwhite/60 mb-8 ${isArabic ? "font-alexandria text-base leading-[2]" : "font-montserrat text-sm leading-[1.8]"}`}>
                {masterplan.description}
              </p>
              <button className={`border border-brand-gold/30 hover:bg-brand-gold hover:text-brand-dark px-8 py-4 transition-colors duration-300 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.18em] uppercase"}`}>
                {isArabic ? "تحميل المخطط الرئيسي" : "Download Masterplan"}
              </button>
            </div>
            <div className="lg:col-span-7">
              <div className="relative w-full aspect-[4/3] bg-brand-offwhite/5 border border-brand-offwhite/10 overflow-hidden">
                <Image src={masterplan.image} alt="Masterplan" fill className="object-cover opacity-60 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-700" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Floor Plans Section ── */}
      <section className="py-20 bg-brand-offwhite">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
            <span className={`text-brand-secondary ${sectionLabel}`}>
              {isArabic ? "التصميم الداخلي" : "Architecture"}
            </span>
            <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
          </div>
          <h2 className={`text-brand-dark text-center mb-4 ${titleStyle}`}>{floorPlans.title}</h2>
          <p className={`text-brand-dark/50 text-center max-w-2xl mx-auto mb-16 ${isArabic ? "font-alexandria text-sm leading-[1.8]" : "font-montserrat text-xs leading-[1.8]"}`}>
            {floorPlans.description}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {floorPlans.plans.map((plan, idx) => (
              <div key={idx} className="group">
                <div className="relative w-full aspect-[4/3] bg-brand-dark/5 overflow-hidden mb-6">
                  <Image src={plan.image} alt={plan.name} fill className="object-cover opacity-80 mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="border-b border-brand-dark/10 pb-4 mb-4">
                  <h3 className={`text-brand-dark ${isArabic ? "font-alexandria text-lg font-medium" : "font-cormorant text-2xl font-light"}`}>{plan.name}</h3>
                  <p className={`text-brand-gold mt-1 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest"}`}>{plan.area}</p>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((f, i) => (
                    <li key={i} className={`flex items-center gap-2 text-brand-dark/60 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs"}`}>
                      <span className="w-1 h-1 rounded-full bg-brand-dark/20" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location Section ── */}
      <section className="py-20 border-t border-brand-dark/8">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
            <span className={`text-brand-secondary ${sectionLabel}`}>
              {isArabic ? "الموقع" : "Location"}
            </span>
          </div>
          <h2 className={`text-brand-dark mb-12 ${titleStyle}`}>{isArabic ? "موقع استراتيجي" : "Strategic Connectivity"}</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="aspect-[16/9] w-full bg-[#EAEAEA] relative overflow-hidden border border-brand-dark/10 group">
              <div className="absolute inset-0 bg-brand-dark/5 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-brand-dark/30 tracking-[0.2em] uppercase ${isArabic ? "font-alexandria" : "font-montserrat text-[10px]"}`}>[ Interactive Map Placeholder ]</span>
              </div>
            </div>
            <div>
              <ul className="space-y-6">
                {[
                  { time: "05 MIN", label: isArabic ? "مركز الملك عبدالله المالي" : "King Abdullah Financial District" },
                  { time: "15 MIN", label: isArabic ? "مطار الملك خالد الدولي" : "King Khalid International Airport" },
                  { time: "20 MIN", label: isArabic ? "وسط مدينة الرياض" : "Downtown Riyadh" },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-6 border-b border-brand-dark/10 pb-4">
                    <span className={`text-brand-gold font-light text-2xl md:text-3xl ${isArabic ? "font-alexandria" : "font-cormorant"}`}>{item.time}</span>
                    <span className={`text-brand-dark ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Payment Plan Section ── */}
      <section className="py-20 border-t border-brand-dark/8 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
            <span className={`text-brand-secondary ${sectionLabel}`}>
              {isArabic ? "الاستثمار" : "Investment"}
            </span>
            <div className="w-5 h-px bg-brand-gold flex-shrink-0" />
          </div>
          <h2 className={`text-brand-dark mb-4 ${titleStyle}`}>{paymentPlan.title}</h2>
          <p className={`text-brand-dark/50 mb-16 ${isArabic ? "font-alexandria text-sm leading-[1.8]" : "font-montserrat text-xs leading-[1.8]"}`}>
            {paymentPlan.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-brand-dark/10 border border-brand-dark/10">
            {paymentPlan.milestones.map((m, idx) => (
              <div key={idx} className="p-8 hover:bg-white transition-colors duration-300">
                <p className={`text-4xl lg:text-5xl text-brand-dark mb-4 ${isArabic ? "font-alexandria font-light" : "font-cormorant"}`}>{m.percentage}</p>
                <h4 className={`text-brand-gold mb-2 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[11px] tracking-[0.2em] uppercase"}`}>{m.title}</h4>
                <p className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-xs leading-relaxed" : "font-montserrat text-[10px] leading-relaxed"}`}>{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
