"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/content";

export default function PrivateViewingForm({ project }) {
  const { isArabic } = useLanguage();
  const [form, setForm] = useState({ 
    name: "", phone: "", email: "", date: "", time: "", contactMethod: "", message: "" 
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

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

  const fieldClass = `w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-dark placeholder-brand-dark/40 focus:outline-none focus:border-brand-gold transition-colors duration-300 ${
    isArabic ? "text-right font-alexandria text-sm" : "font-montserrat text-xs tracking-[0.08em]"
  }`;

  const selectClass = `w-full bg-transparent border-b border-brand-dark/20 py-4 text-brand-dark focus:outline-none focus:border-brand-gold transition-colors duration-300 appearance-none ${
    isArabic ? "text-right font-alexandria text-sm" : "font-montserrat text-xs tracking-[0.08em]"
  }`;

  return (
    <section id="viewing" className="py-24 bg-brand-offwhite border-t border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Info */}
          <div className={`${isArabic ? "lg:order-2 text-right" : ""}`}>
            <div className={`flex items-center gap-4 mb-6 ${isArabic ? "flex-row-reverse" : ""}`}>
              <div className="w-8 h-px bg-brand-gold" />
              <span className={`text-[10px] tracking-[0.3em] uppercase text-brand-secondary ${isArabic ? "font-alexandria" : "font-montserrat"}`}>
                {isArabic ? "استكشف" : "Experience"}
              </span>
            </div>
            
            <h2 className={`text-brand-dark leading-tight mb-6 ${
              isArabic ? "text-3xl md:text-4xl font-alexandria font-medium" : "text-4xl md:text-5xl font-cormorant font-light"
            }`}>
              {isArabic ? "احجز زيارة خاصة" : "Book a Private Viewing"}
            </h2>
            
            <p className={`text-brand-dark/60 leading-relaxed mb-12 max-w-md ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-sm"}`}>
              {isArabic 
                ? `اكتشف ${project.nameAr} شخصياً. سيسعد مستشارنا العقاري بمرافقتك في جولة خاصة لتقديم تفاصيل المشروع ومميزاته الحصرية.` 
                : `Experience ${project.nameEn} in person. Our property advisor will guide you through a private tour of the development, discussing architecture, availability, and exclusive details.`
              }
            </p>
            
            <div className="space-y-6">
               <div>
                 <p className={`text-brand-dark/40 mb-1 ${isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.25em] uppercase font-montserrat"}`}>
                   {isArabic ? "التواصل المباشر" : "Direct Contact"}
                 </p>
                 <a href={`tel:${siteConfig.whatsapp}`} className="block text-brand-dark hover:text-brand-gold transition-colors text-lg font-cormorant mb-1">
                   {siteConfig.whatsapp}
                 </a>
                 <a href={`mailto:${siteConfig.email}`} className="block text-brand-dark hover:text-brand-gold transition-colors text-sm font-montserrat">
                   {siteConfig.email}
                 </a>
               </div>
            </div>
          </div>
          
          {/* Right: Form */}
          <div className={`bg-white p-8 md:p-12 border border-brand-dark/5 shadow-xl shadow-brand-dark/5 ${isArabic ? "lg:order-1" : ""}`}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex flex-col ${isArabic ? "items-end text-right" : "items-start"} py-12`}
              >
                <div className="w-8 h-px bg-brand-gold mb-6" />
                <p className={`text-brand-dark leading-relaxed ${isArabic ? "text-lg font-alexandria" : "text-xl font-cormorant font-light"}`}>
                  {isArabic ? "شكرًا لك. سيتواصل معك مستشارنا العقاري قريباً لتأكيد الموعد." : "Thank you. Our property advisor will contact you shortly to confirm your viewing."}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className={`grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 ${isArabic ? "text-right" : ""}`} noValidate>
                <div className="md:col-span-2">
                  <input name="name" type="text" required value={form.name} onChange={handleChange} placeholder={isArabic ? "الاسم الكامل" : "Full Name"} className={fieldClass} dir={isArabic ? "rtl" : "ltr"} />
                </div>
                <div>
                  <input name="phone" type="tel" required value={form.phone} onChange={handleChange} placeholder={isArabic ? "رقم الهاتف" : "Phone"} className={fieldClass} dir="ltr" />
                </div>
                <div>
                  <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder={isArabic ? "البريد الإلكتروني" : "Email"} className={fieldClass} dir="ltr" />
                </div>
                <div>
                  <input name="date" type="date" required value={form.date} onChange={handleChange} className={`${fieldClass} cursor-text`} dir="ltr" />
                </div>
                <div>
                  <input name="time" type="time" required value={form.time} onChange={handleChange} className={`${fieldClass} cursor-text`} dir="ltr" />
                </div>
                <div className="md:col-span-2">
                  <select name="contactMethod" value={form.contactMethod} onChange={handleChange} className={selectClass} dir={isArabic ? "rtl" : "ltr"}>
                    <option value="" disabled>{isArabic ? "طريقة التواصل المفضلة" : "Preferred Contact Method"}</option>
                    <option value="phone">{isArabic ? "مكالمة هاتفية" : "Phone Call"}</option>
                    <option value="whatsapp">{isArabic ? "واتساب" : "WhatsApp"}</option>
                    <option value="email">{isArabic ? "البريد الإلكتروني" : "Email"}</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <textarea name="message" rows={3} value={form.message} onChange={handleChange} placeholder={isArabic ? "رسالة إضافية (اختياري)" : "Message (Optional)"} className={`${fieldClass} resize-none`} dir={isArabic ? "rtl" : "ltr"} />
                </div>
                
                <div className={`md:col-span-2 flex mt-4 ${isArabic ? "justify-end" : ""}`}>
                  <button
                    type="submit"
                    disabled={sending}
                    className={`group relative w-full border border-brand-gold bg-brand-gold text-brand-dark hover:bg-transparent px-8 py-4 transition-all duration-300 disabled:opacity-50 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[11px] tracking-[0.2em] uppercase"}`}
                  >
                    {sending ? (
                      <span className="inline-flex items-center justify-center gap-2">
                        <span className="w-3 h-3 border border-brand-dark/40 border-t-brand-dark rounded-full animate-spin" />
                        {isArabic ? "جارٍ الحجز..." : "Booking..."}
                      </span>
                    ) : (
                      isArabic ? "تأكيد الحجز" : "Confirm Booking"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
