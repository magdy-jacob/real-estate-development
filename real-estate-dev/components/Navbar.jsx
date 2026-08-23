"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { navLinks, siteConfig } from "@/data/content";

/**
 * Navbar — v2
 *
 * Home page (/):
 *   Hidden during hero scroll zone. Fades in after ~80vh scroll.
 *
 * Inner pages (/about, /contact, /property/...):
 *   Always visible from the start. No scroll dependency.
 *
 * Style: glass morphism, thin border, backdrop-blur.
 * Mobile: hamburger → full-screen overlay.
 */
export default function Navbar() {
  const { lang, isArabic, t } = useLanguage();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [mobileOpen, setMobileOpen]             = useState(false);
  const [scrolled, setScrolled]                 = useState(false);

  // On home page: watch scroll to show navbar after hero
  useEffect(() => {
    if (!isHomePage) return;
    const handleScroll = () => {
      const vh = window.innerHeight;
      setScrolledPastHero(window.scrollY > vh * 0.75);
      setScrolled(window.scrollY > vh * 2.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  // On inner pages: always visible and dark-tinted
  useEffect(() => {
    if (!isHomePage) {
      setScrolledPastHero(true);
      setScrolled(true);
    }
  }, [isHomePage]);

  // Close mobile menu on pathname change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const visible = isHomePage ? scrolledPastHero : true;

  const menuVariants = {
    closed: { opacity: 0, y: "-100%" },
    open:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit:   { opacity: 0, y: "-100%", transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } },
  };

  const linkVariants = {
    closed: { opacity: 0, y: 16 },
    open: (i) => ({
      opacity: 1, y: 0,
      transition: { delay: 0.08 + i * 0.06, duration: 0.35, ease: "easeOut" },
    }),
  };

  // The underline indicator for active route
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            key="navbar"
            initial={isHomePage ? { opacity: 0, y: -16 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed top-0 inset-x-0 z-50"
          >
            <div
              className={`mx-3 mt-3 border border-white/8 backdrop-blur-md transition-colors duration-500 ${
                scrolled ? "bg-brand-dark/85" : "bg-black/25"
              }`}
            >
              <div
                className={`flex items-center justify-between px-5 py-3.5 ${
                  isArabic ? "flex-row-reverse" : ""
                }`}
              >
                {/* Wordmark */}
                <Link href="/" aria-label={isArabic ? "تطوير عقاري" : "Real Estate Development"} className="shrink min-w-0 max-w-[45%] md:max-w-none">
                  <span
                    className={`text-brand-offwhite/85 uppercase hover:text-brand-gold transition-colors duration-300 block md:inline ${
                      isArabic 
                        ? "text-[10px] md:text-xs font-alexandria leading-[1.4] md:leading-normal tracking-wide md:tracking-[0.28em]" 
                        : "text-[10px] font-montserrat leading-[1.4] md:leading-normal tracking-[0.22em] md:tracking-[0.28em]"
                    }`}
                  >
                    {isArabic ? (
                      <>تطوير<br className="md:hidden" /> عقاري</>
                    ) : (
                      <>REAL ESTATE<br className="md:hidden" /> DEVELOPMENT</>
                    )}
                  </span>
                </Link>

                {/* Desktop nav */}
                <nav
                  className={`hidden md:flex items-center gap-7 ${isArabic ? "flex-row-reverse" : ""}`}
                  aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
                >
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`group relative transition-colors duration-300 ${
                        isActive(link.href)
                          ? "text-brand-offwhite"
                          : "text-brand-offwhite/55 hover:text-brand-offwhite/90"
                      } ${
                        isArabic
                          ? "text-sm font-alexandria"
                          : "text-[10px] tracking-[0.18em] uppercase font-montserrat"
                      }`}
                    >
                      {isArabic ? link.labelAr : link.labelEn}
                      {/* Active gold indicator */}
                      {isActive(link.href) && (
                        <span className="absolute -bottom-1 left-0 w-full h-px bg-brand-gold/70" />
                      )}
                      {/* Hover indicator */}
                      {!isActive(link.href) && (
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-offwhite/30 group-hover:w-full transition-all duration-300" />
                      )}
                    </Link>
                  ))}
                  <LanguageSwitcher />
                </nav>

                {/* Mobile controls */}
                <div className={`flex md:hidden items-center gap-4 ${isArabic ? "flex-row-reverse" : ""}`}>
                  <LanguageSwitcher />
                  <button
                    onClick={() => setMobileOpen((v) => !v)}
                    className="w-6 h-4 flex flex-col justify-between"
                    aria-label={isArabic ? "فتح القائمة" : "Open menu"}
                    aria-expanded={mobileOpen}
                  >
                    <span className={`block w-full h-px bg-brand-offwhite/80 transition-all duration-300 origin-center ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`} />
                    <span className={`block h-px bg-brand-offwhite/80 transition-all duration-300 ${mobileOpen ? "opacity-0 w-0" : "w-3/4"} ${isArabic ? "" : "self-end"}`} />
                    <span className={`block w-full h-px bg-brand-offwhite/80 transition-all duration-300 origin-center ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="exit"
            className="fixed inset-0 z-40 bg-brand-dark flex flex-col justify-center items-center"
          >
            {/* Close */}
            <button
              onClick={() => setMobileOpen(false)}
              className={`absolute top-6 text-brand-offwhite/40 hover:text-brand-offwhite text-xl transition-colors ${
                isArabic ? "left-6" : "right-6"
              }`}
              aria-label={isArabic ? "إغلاق" : "Close"}
            >
              ✕
            </button>

            <nav className="flex flex-col items-center gap-9">
              {navLinks.map((link, i) => (
                <motion.div key={link.href} custom={i} variants={linkVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`transition-colors duration-300 ${
                      isActive(link.href) ? "text-brand-gold" : "text-brand-offwhite hover:text-brand-gold"
                    } ${
                      isArabic
                        ? "text-3xl font-alexandria"
                        : "text-3xl font-cormorant font-light tracking-wide"
                    }`}
                  >
                    {isArabic ? link.labelAr : link.labelEn}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="absolute bottom-8 text-center">
              <p className={`text-brand-offwhite/18 text-[10px] tracking-[0.3em] uppercase font-montserrat`}>
                {t(siteConfig.companyName)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
