"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroConstruction from "@/components/HeroConstruction";
import AboutSection from "@/components/AboutSection";
import NumbersSection from "@/components/NumbersSection";
import SignatureDevelopments from "@/components/SignatureDevelopments";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {/* Loading screen */}
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Main site */}
      <main>
        <Navbar />

        {/* 1. Hero — scroll-driven construction experience */}
        <HeroConstruction />

        {/* 2. About */}
        <AboutSection />

        {/* 3. Numbers */}
        <NumbersSection />

        {/* 4. Signature Developments */}
        <SignatureDevelopments />

        {/* 6. Contact */}
        <ContactSection />

        {/* 7. Footer */}
        <Footer />
      </main>

      {/* Floating WhatsApp */}
      <WhatsAppButton />
    </>
  );
}
