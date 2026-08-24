"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/content";

export default function ContactPage() {
  const { isArabic } = useLanguage();
  const [formStatus, setFormStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  const labelClass = `block mb-3 text-brand-dark/50 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`;
  const inputClass = `w-full bg-transparent border-b border-brand-dark/20 pb-3 focus:outline-none focus:border-brand-gold transition-colors text-brand-dark ${isArabic ? "font-alexandria text-sm text-right" : "font-montserrat text-sm"}`;
  
  const whatsappMessage = isArabic 
    ? "مرحباً، أود معرفة المزيد عن مشاريعكم السكنية وترتيب استشارة خاصة." 
    : "Hi, I'd like to learn more about your residential developments and arrange a private consultation.";
    
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      <Navbar />
      <main dir={isArabic ? "rtl" : "ltr"} className="bg-brand-offwhite min-h-screen overflow-hidden">
        
        {/* Split Editorial Layout */}
        <section className="flex flex-col lg:flex-row min-h-screen">
          
          {/* Left: Architectural Image (45%) */}
          <div className="w-full lg:w-[45%] h-[50vh] lg:h-auto relative overflow-hidden order-1 lg:order-1">
            <motion.div 
              className="absolute inset-0 w-full h-full"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              {/* Premium evening/golden-hour architectural image */}
              <Image 
                src="/images/properties/wadi-residence.jpg" 
                alt="Contact Real Estate Development" 
                fill 
                priority
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-brand-dark/10 mix-blend-multiply" />
            </motion.div>
          </div>

          {/* Right: Contact Content (55%) */}
          <div className="w-full lg:w-[55%] flex flex-col pt-28 lg:pt-40  pb-20 px-6 md:px-16 lg:px-24 order-2 lg:order-2 bg-brand-offwhite">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="max-w-xl"
            >
              {/* Intro Label */}
              <div className="flex items-center gap-4 mb-8">
                <span className="w-6 h-px bg-brand-gold" />
                <span className={`text-brand-dark/60 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`}>
                  {isArabic ? "تواصل معنا" : "Contact"}
                </span>
              </div>

              {/* Headline */}
              <h1 className={`text-brand-dark mb-6 leading-[1.1] ${isArabic ? "text-4xl md:text-5xl font-alexandria font-medium" : "text-5xl md:text-6xl font-cormorant font-light"}`}>
                {isArabic ? "لنَبْنِ ما هو قادم." : "Let's build what comes next."}
              </h1>

              {/* Supporting Copy */}
              <p className={`text-brand-dark/70 mb-12 ${isArabic ? "font-alexandria text-sm leading-[2]" : "font-montserrat text-sm leading-relaxed"}`}>
                {isArabic 
                  ? "سواء كنت تستكشف منزلًا جديدًا، أو تطلب تفاصيل أحد مشاريعنا، أو ترغب في حجز زيارة خاصة، نحن هنا لمساعدتك." 
                  : "Whether you are exploring a residence, requesting project details, or planning a private viewing, our team is here to guide you."}
              </p>

              {/* Contact Info Block */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16 border-l-2 border-brand-gold/30 pl-6 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-6"
              >
                <div>
                  <h4 className={`text-brand-dark mb-2 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                    {isArabic ? "دبي / الرياض" : "Dubai / Riyadh"}
                  </h4>
                  <p className={`text-brand-dark/50 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[11px]"}`}>
                    {siteConfig.email}
                  </p>
                </div>
                <div>
                  <h4 className={`text-brand-dark mb-2 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"}`}>
                    {isArabic ? "واتساب" : "WhatsApp"}
                  </h4>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className={`text-brand-dark/50 hover:text-brand-gold transition-colors ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[11px]"}`}>
                    {siteConfig.whatsapp}
                  </a>
                </div>
              </motion.div>

              {/* Form */}
              {formStatus === "success" ? (
                <div className="bg-white border border-brand-dark/10 p-12 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center mb-6">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-brand-gold">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <h3 className={`text-2xl mb-4 text-brand-dark ${isArabic ? "font-alexandria" : "font-cormorant"}`}>
                    {isArabic ? "شكراً لاهتمامكم" : "Thank you."}
                  </h3>
                  <p className={`text-brand-dark/60 max-w-sm ${isArabic ? "font-alexandria text-sm leading-[2]" : "font-montserrat text-sm leading-relaxed"}`}>
                    {isArabic 
                      ? "سيقوم مستشار العقارات لدينا بالتواصل معكم قريباً." 
                      : "Our property advisor will contact you shortly."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-10">
                    <div>
                      <label className={labelClass}>{isArabic ? "الاسم الكامل" : "Full Name"}</label>
                      <input type="text" required className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>{isArabic ? "رقم الهاتف" : "Phone"}</label>
                      <input type="tel" required className={inputClass} dir="ltr" />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>{isArabic ? "البريد الإلكتروني" : "Email"}</label>
                    <input type="email" required className={inputClass} dir="ltr" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-10">
                    <div>
                      <label className={labelClass}>{isArabic ? "نوع العقار المفضل" : "Property Type"}</label>
                      <select required className={inputClass} defaultValue="">
                        <option value="" disabled></option>
                        <option value="villa">{isArabic ? "فيلا" : "Villa"}</option>
                        <option value="apartment">{isArabic ? "شقة" : "Apartment"}</option>
                        <option value="townhouse">{isArabic ? "تاون هاوس" : "Townhouse"}</option>
                        <option value="investment">{isArabic ? "استثمار" : "Investment"}</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>{isArabic ? "الميزانية المتوقعة" : "Budget"}</label>
                      <select required className={inputClass} defaultValue="">
                        <option value="" disabled></option>
                        <option value="1m">{isArabic ? "أقل من ١ مليون ر.س" : "Under SAR 1M"}</option>
                        <option value="1-2m">{isArabic ? "١ مليون – ٢ مليون ر.س" : "SAR 1M–2M"}</option>
                        <option value="2-3m">{isArabic ? "٢ مليون – ٣ مليون ر.س" : "SAR 2M–3M"}</option>
                        <option value="3m+">{isArabic ? "٣ مليون+ ر.س" : "SAR 3M+"}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-10">
                    <div>
                      <label className={labelClass}>{isArabic ? "طريقة التواصل المفضلة" : "Preferred Contact Method"}</label>
                      <select className={inputClass} defaultValue="">
                        <option value="" disabled></option>
                        <option value="whatsapp">{isArabic ? "واتساب" : "WhatsApp"}</option>
                        <option value="phone">{isArabic ? "اتصال هاتفي" : "Phone Call"}</option>
                        <option value="email">{isArabic ? "بريد إلكتروني" : "Email"}</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>{isArabic ? "الوقت المفضل للتواصل" : "Preferred Contact Time"}</label>
                      <select className={inputClass} defaultValue="">
                        <option value="" disabled></option>
                        <option value="morning">{isArabic ? "الصباح" : "Morning"}</option>
                        <option value="afternoon">{isArabic ? "بعد الظهر" : "Afternoon"}</option>
                        <option value="evening">{isArabic ? "المساء" : "Evening"}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>{isArabic ? "رسالة" : "Message"}</label>
                    <textarea rows="2" className={`${inputClass} resize-none`}></textarea>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button 
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className={`group flex items-center justify-center gap-3 bg-brand-dark text-white px-8 py-4 hover:bg-brand-secondary transition-colors flex-1 disabled:opacity-50 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`}
                    >
                      {formStatus === "submitting" ? (isArabic ? "جاري الإرسال..." : "Sending...") : (isArabic ? "اطلب استشارة خاصة" : "Request a Private Consultation")}
                      {formStatus !== "submitting" && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="transform transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180">
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                      )}
                    </button>
                    
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center justify-center gap-3 border border-brand-dark/20 text-brand-dark px-8 py-4 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-colors duration-300 ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-[10px] tracking-[0.2em] uppercase"}`}
                    >
                      {isArabic ? "محادثة واتساب" : "Chat on WhatsApp"}
                    </a>
                  </div>
                </form>
              )}
            </motion.div>

            {/* Secondary CTA Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="mt-24 pt-16 border-t border-brand-dark/10 max-w-xl "
              id="viewing"
            >
              <h5 className={`text-brand-dark/50 mb-4 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest uppercase"}`}>
                {isArabic ? "زيارات خاصة" : "PRIVATE VIEWINGS"}
              </h5>
              <p className={`text-brand-dark mb-6 max-w-sm ${isArabic ? "font-alexandria text-lg leading-[1.8]" : "font-cormorant text-2xl"}`}>
                {isArabic 
                  ? "استكشف مساكننا من خلال زيارة خاصة تُرتب لتناسب جدولك الزمني." 
                  : "Explore our residences through a private viewing arranged around your schedule."}
              </p>
              <a href="#viewing" className={`group inline-flex items-center gap-2 text-brand-gold hover:text-brand-dark transition-colors ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-wide uppercase"}`}>
                {isArabic ? "احجز زيارة خاصة" : "Book a Private Viewing"}
                <span className="rtl:rotate-180 transform transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">→</span>
              </a>
            </motion.div>
          </div>
        </section>

        
      </main>

      {/* Footer wrapping to ensure it sits cleanly at the bottom */}
      <div className=" bg-brand-offwhite">
        <Footer />
      </div>

      <WhatsAppButton message={whatsappMessage} />
    </>
  );
}
