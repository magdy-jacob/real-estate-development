"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, navLinks } from "@/data/content";

const SocialIcon = ({ type }) => {
  if (type === "instagram")
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    );
  if (type === "facebook")
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  // snapchat
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2C7 2 5 5.5 5 9v1c-1 0-2 .5-2 1.5S4 13 5 13c.5 2 2 4 4.5 5-.5.5-2 1-4 1.5 0 .5.5 1 1.5 1.5 0 0 1-.5 5-.5s5 .5 5 .5c1-.5 1.5-1 1.5-1.5-2-.5-3.5-1-4-1.5C16 17 17.5 15 18 13c1 0 3-.5 3-1.5S19 10 18 10V9c0-3.5-2-7-6-7z" />
    </svg>
  );
};

const socials = [
  { type: "instagram", href: "#", label: "Instagram" },
  { type: "facebook",  href: "#", label: "Facebook"  },
  { type: "snapchat",  href: "#", label: "Snapchat"  },
];

export default function Footer() {
  const { isArabic, t } = useLanguage();

  const labelClass = isArabic
    ? "text-xs font-alexandria text-brand-offwhite/25 mb-3"
    : "text-[9px] tracking-[0.28em] uppercase font-montserrat text-brand-offwhite/25 mb-3";

  const linkClass = isArabic
    ? "text-sm font-alexandria text-brand-offwhite/45 hover:text-brand-offwhite transition-colors duration-300"
    : "text-xs font-montserrat text-brand-offwhite/45 hover:text-brand-offwhite transition-colors duration-300";

  return (
    <footer
      className="relative bg-brand-dark border-t border-brand-offwhite/7 py-14 md:py-18"
      role="contentinfo"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Main grid — always LTR order, dir attribute handles RTL flip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <p className={`text-brand-offwhite/80 tracking-[0.28em] uppercase mb-2 ${
              isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat"
            }`}>
              {t(siteConfig.companyName)}
            </p>
            <div className="w-5 h-px bg-brand-gold mb-4" />
            <p className={`text-brand-offwhite/30 mb-1 ${isArabic ? "text-sm font-alexandria" : "text-xs font-montserrat"}`}>
              {t(siteConfig.location)}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className={`text-brand-offwhite/30 hover:text-brand-gold transition-colors duration-300 block mt-0.5 ${
                isArabic ? "text-sm font-alexandria" : "text-xs font-montserrat"
              }`}
            >
              {siteConfig.email}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <p className={labelClass}>{isArabic ? "روابط" : "Navigation"}</p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass}>
                  {isArabic ? link.labelAr : link.labelEn}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className={labelClass}>{isArabic ? "تابعنا" : "Follow"}</p>
            <div className="flex items-center gap-3">
              {socials.map(({ type, href, label }) => (
                <a
                  key={type}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 border border-brand-offwhite/12 flex items-center justify-center text-brand-offwhite/35 hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
                >
                  <SocialIcon type={type} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-offwhite/7 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <Link href="https://magdyPortfolio.netlify.app/" className={`text-brand-offwhite/20 ${isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat tracking-[0.08em]"}`}>
            {t(siteConfig.copyright)}
          </Link>
          <Link
            href="/privacy"
            className={`text-brand-offwhite/20 hover:text-brand-offwhite/40 transition-colors duration-300 ${
              isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat tracking-[0.08em]"
            }`}
          >
            {isArabic ? "سياسة الخصوصية" : "Privacy Policy"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
