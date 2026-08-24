"use client";

import { useState } from "react";

export default function PropertyContactForm({ propertyName, isArabic }) {
  const [status, setStatus] = useState("idle"); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
      <div className="bg-brand-dark text-brand-offwhite p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 rounded-full border border-brand-gold flex items-center justify-center mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-brand-gold">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 className={`text-3xl mb-4 ${isArabic ? "font-alexandria" : "font-cormorant"}`}>
          {isArabic ? "شكراً لاهتمامكم" : "Thank you."}
        </h3>
        <p className={`text-brand-offwhite/60 max-w-md mx-auto ${isArabic ? "font-alexandria text-sm leading-[2]" : "font-montserrat text-sm leading-relaxed"}`}>
          {isArabic 
            ? "سيقوم مستشار العقارات لدينا بالتواصل معكم قريباً لترتيب زيارة خاصة." 
            : "Our property advisor will contact you shortly to arrange your private viewing."}
        </p>
      </div>
    );
  }

  const labelClass = `block mb-2 text-brand-dark/60 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest uppercase"}`;
  const inputClass = `w-full bg-transparent border-b border-brand-dark/20 py-3 focus:outline-none focus:border-brand-gold transition-colors text-brand-dark ${isArabic ? "font-alexandria text-sm text-right" : "font-montserrat text-sm"}`;

  return (
    <div className="bg-[#FAFAFA] p-8 md:p-12 lg:p-16 border border-brand-dark/5">
      <h3 className={`text-3xl md:text-4xl text-brand-dark mb-8 text-center ${isArabic ? "font-alexandria" : "font-cormorant font-light"}`}>
        {isArabic ? "احجز زيارة خاصة" : "Book a Private Viewing"}
      </h3>
      
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-8" dir={isArabic ? "rtl" : "ltr"}>
        {/* Pre-filled Property Name */}
        <div>
          <label className={labelClass}>
            {isArabic ? "العقار" : "Property"}
          </label>
          <input 
            type="text" 
            value={propertyName} 
            readOnly 
            className={`${inputClass} text-brand-gold font-medium`} 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className={labelClass}>
              {isArabic ? "الاسم الكامل" : "Full Name"}
            </label>
            <input type="text" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>
              {isArabic ? "رقم الهاتف" : "Phone"}
            </label>
            <input type="tel" required className={inputClass} dir="ltr" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className={labelClass}>
              {isArabic ? "البريد الإلكتروني" : "Email"}
            </label>
            <input type="email" required className={inputClass} dir="ltr" />
          </div>
          <div>
            <label className={labelClass}>
              {isArabic ? "طريقة التواصل المفضلة" : "Preferred Contact Method"}
            </label>
            <select className={inputClass}>
              <option value="phone">{isArabic ? "مكالمة هاتفية" : "Phone Call"}</option>
              <option value="whatsapp">{isArabic ? "واتساب" : "WhatsApp"}</option>
              <option value="email">{isArabic ? "بريد إلكتروني" : "Email"}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className={labelClass}>
              {isArabic ? "التاريخ المفضل" : "Preferred Date"}
            </label>
            <input type="date" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>
              {isArabic ? "الوقت المفضل" : "Preferred Time"}
            </label>
            <select className={inputClass}>
              <option value="morning">{isArabic ? "الصباح (٩ ص - ١٢ م)" : "Morning (9 AM - 12 PM)"}</option>
              <option value="afternoon">{isArabic ? "بعد الظهر (١٢ م - ٤ م)" : "Afternoon (12 PM - 4 PM)"}</option>
              <option value="evening">{isArabic ? "المساء (٤ م - ٨ م)" : "Evening (4 PM - 8 PM)"}</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>
            {isArabic ? "رسالة (اختياري)" : "Message (Optional)"}
          </label>
          <textarea rows="3" className={`${inputClass} resize-none`}></textarea>
        </div>

        <button 
          type="submit" 
          disabled={status === "submitting"}
          className={`w-full bg-brand-dark text-white py-5 mt-4 hover:bg-brand-secondary transition-colors ${isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-[0.2em] uppercase"} disabled:opacity-50`}
        >
          {status === "submitting" 
            ? (isArabic ? "جاري الإرسال..." : "Sending...") 
            : (isArabic ? "احجز الزيارة" : "Book Private Viewing")}
        </button>
      </form>
    </div>
  );
}
