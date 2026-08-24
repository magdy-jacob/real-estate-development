"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { contactContent, siteConfig } from "@/data/content";

export default function ContactSection() {
  const { isArabic, t } = useLanguage();
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });
  const [form, setForm] = useState({ 
    name: "", phone: "", email: "", interestedIn: "", 
    propertyType: "", budget: "", contactMethod: "", contactTime: "", intent: "", message: "" 
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const c = contactContent;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSubmitted(true);
  };

  const fieldClass = `w-full bg-transparent border-b border-brand-offwhite/20 py-4 text-brand-offwhite/90 placeholder-brand-offwhite/25 focus:outline-none focus:border-brand-gold transition-colors duration-300 ${
    isArabic ? "text-right font-alexandria text-sm" : "font-montserrat text-xs tracking-[0.08em]"
  }`;

  const selectClass = `w-full bg-transparent border-b border-brand-offwhite/20 py-4 text-brand-offwhite/90 focus:outline-none focus:border-brand-gold transition-colors duration-300 appearance-none ${
    isArabic ? "text-right font-alexandria text-sm" : "font-montserrat text-xs tracking-[0.08em]"
  }`;

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-dark py-28 md:py-40 overflow-hidden"
      aria-labelledby="contact-heading"
      id="contact"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-brand-offwhite/6" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 ${isArabic ? "lg:grid-flow-col-dense" : ""}`}>
          
          {/* Left: Headlines */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className={`lg:col-span-5 ${isArabic ? "lg:col-start-8 text-right" : ""}`}
          >
            <div className={`flex items-center gap-4 mb-8 ${isArabic ? "flex-row-reverse" : ""}`}>
              <div className="w-8 h-px bg-brand-gold" />
              <span
                className={`text-[10px] tracking-[0.3em] uppercase text-brand-muted ${
                  isArabic ? "font-alexandria" : "font-montserrat"
                }`}
              >
                {t(c.eyebrow)}
              </span>
            </div>

            <h2
              id="contact-heading"
              style={{ lineHeight: "inherit" }}
              className={`text-brand-offwhite mb-6 ${
                isArabic
                  ? "text-4xl md:text-5xl font-alexandria font-medium "
                  : "text-4xl md:text-5xl font-cormorant font-light leading-tight"
              }`}
            >
              {t(c.headline)}
            </h2>

            <p
              className={`text-brand-offwhite/40 leading-relaxed mb-12 ${
                isArabic ? "text-sm font-alexandria" : "text-sm font-montserrat"
              }`}
            >
              {t(c.subtext)}
            </p>

            <div className={`space-y-4 ${isArabic ? "text-right" : ""}`}>
              <div>
                <p
                  className={`text-brand-offwhite/25 mb-1 ${
                    isArabic
                      ? "text-xs font-alexandria"
                      : "text-[9px] tracking-[0.25em] uppercase font-montserrat"
                  }`}
                >
                  {isArabic ? "البريد الإلكتروني" : "Email"}
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-brand-offwhite/70 hover:text-brand-gold transition-colors duration-300 text-sm font-montserrat"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div>
                <p
                  className={`text-brand-offwhite/25 mb-1 ${
                    isArabic
                      ? "text-xs font-alexandria"
                      : "text-[9px] tracking-[0.25em] uppercase font-montserrat"
                  }`}
                >
                  {isArabic ? "الموقع" : "Location"}
                </p>
                <p className={`text-brand-offwhite/70 text-sm ${isArabic ? "font-alexandria" : "font-montserrat"}`}>
                  {t(siteConfig.location)}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className={`lg:col-span-7 ${isArabic ? "lg:col-start-1" : ""}`}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col ${isArabic ? "items-end text-right" : "items-start"} py-12`}
              >
                <div className="w-8 h-px bg-brand-gold mb-6" />
                <p
                  className={`text-brand-offwhite/90 leading-relaxed ${
                    isArabic ? "text-lg font-alexandria" : "text-xl font-cormorant font-light"
                  }`}
                >
                  {t(c.successMessage)}
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className={`grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 ${isArabic ? "text-right" : ""}`}
                noValidate
              >
                <div className="md:col-span-2">
                  <input id="contact-name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder={t(c.fields.name)} className={fieldClass} dir={isArabic ? "rtl" : "ltr"} />
                </div>
                <div>
                  <input id="contact-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder={t(c.fields.phone)} className={fieldClass} dir="ltr" />
                </div>
                <div>
                  <input id="contact-email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder={t(c.fields.email)} className={fieldClass} dir="ltr" />
                </div>

                <div>
                  <select name="interestedIn" value={form.interestedIn} onChange={handleChange} className={selectClass} dir={isArabic ? "rtl" : "ltr"}>
                    <option value="" disabled>{isArabic ? "مهتم بـ" : "Interested In"}</option>
                    <option value="the-verdant-residence" className="bg-brand-dark">{isArabic ? "مقر فيردانت" : "The Verdant Residence"}</option>
                    <option value="al-narjis" className="bg-brand-dark">{isArabic ? "مقر النرجس" : "Al Narjis Residence"}</option>
                    <option value="coral" className="bg-brand-dark">{isArabic ? "مقر كورال" : "Coral Residence"}</option>
                  </select>
                </div>
                <div>
                  <select name="propertyType" value={form.propertyType} onChange={handleChange} className={selectClass} dir={isArabic ? "rtl" : "ltr"}>
                    <option value="" disabled>{isArabic ? "نوع العقار" : "Property Type"}</option>
                    <option value="villa" className="bg-brand-dark">{isArabic ? "فيلا" : "Villa"}</option>
                    <option value="penthouse" className="bg-brand-dark">{isArabic ? "بنتهاوس" : "Penthouse"}</option>
                  </select>
                </div>
                
                <div>
                  <select name="budget" value={form.budget} onChange={handleChange} className={selectClass} dir={isArabic ? "rtl" : "ltr"}>
                    <option value="" disabled>{isArabic ? "الميزانية المتوقعة" : "Budget Range"}</option>
                    <option value="under-1m" className="bg-brand-dark">{isArabic ? "أقل من ١ مليون ريال" : "Under 1M SAR"}</option>
                    <option value="1m-3m" className="bg-brand-dark">{isArabic ? "١ - ٣ مليون ريال" : "1M - 3M SAR"}</option>
                    <option value="3m-plus" className="bg-brand-dark">{isArabic ? "أكثر من ٣ مليون ريال" : "3M+ SAR"}</option>
                  </select>
                </div>
                <div>
                  <select name="contactMethod" value={form.contactMethod} onChange={handleChange} className={selectClass} dir={isArabic ? "rtl" : "ltr"}>
                    <option value="" disabled>{isArabic ? "طريقة التواصل المفضلة" : "Preferred Contact Method"}</option>
                    <option value="phone" className="bg-brand-dark">{isArabic ? "مكالمة هاتفية" : "Phone Call"}</option>
                    <option value="whatsapp" className="bg-brand-dark">{isArabic ? "واتساب" : "WhatsApp"}</option>
                    <option value="email" className="bg-brand-dark">{isArabic ? "البريد الإلكتروني" : "Email"}</option>
                  </select>
                </div>
                <div>
                  <select name="contactTime" value={form.contactTime} onChange={handleChange} className={selectClass} dir={isArabic ? "rtl" : "ltr"}>
                    <option value="" disabled>{isArabic ? "وقت التواصل المفضل" : "Preferred Contact Time"}</option>
                    <option value="morning" className="bg-brand-dark">{isArabic ? "الصباح" : "Morning"}</option>
                    <option value="afternoon" className="bg-brand-dark">{isArabic ? "بعد الظهر" : "Afternoon"}</option>
                    <option value="evening" className="bg-brand-dark">{isArabic ? "المساء" : "Evening"}</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <textarea id="contact-message" name="message" rows={3} value={form.message} onChange={handleChange} placeholder={t(c.fields.message)} className={`${fieldClass} resize-none`} dir={isArabic ? "rtl" : "ltr"} />
                </div>

                <div className={`md:col-span-2 flex mt-4 ${isArabic ? "justify-end" : ""}`}>
                  <button
                    type="submit"
                    disabled={sending}
                    className={`group relative border border-brand-offwhite/20 hover:border-brand-gold px-12 py-5 text-brand-offwhite/80 hover:text-brand-offwhite transition-all duration-300 disabled:opacity-50 ${
                      isArabic ? "font-alexandria text-sm" : "font-montserrat text-[11px] tracking-[0.2em] uppercase"
                    }`}
                  >
                    {sending ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="w-3 h-3 border border-brand-offwhite/40 border-t-brand-gold rounded-full animate-spin" />
                        {isArabic ? "جارٍ الإرسال..." : "Sending..."}
                      </span>
                    ) : (
                      t(c.fields.submit)
                    )}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-brand-gold group-hover:w-full transition-all duration-500" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
