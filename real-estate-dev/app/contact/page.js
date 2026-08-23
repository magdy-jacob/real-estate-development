"use client";

import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Breadcrumb from "@/components/Breadcrumb";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { isArabic } = useLanguage();

  return (
    <>
      {/* Navbar always visible on inner pages (handled inside Navbar via usePathname) */}
      <Navbar />

      <main dir={isArabic ? "rtl" : "ltr"}>
        {/* Compact page header — breadcrumb-level only, no duplicate heading */}
        

        {/* The ContactSection contains the full heading + form */}
        <ContactSection />
        <Footer />
      </main>

      <WhatsAppButton />
    </>
  );
}
