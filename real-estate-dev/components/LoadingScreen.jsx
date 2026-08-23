"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/content";

/**
 * LoadingScreen
 *
 * Short architectural loading experience (~1.5s).
 * Off-white background, thin line reveal, brand wordmark, percentage counter.
 * Exits upward with Framer Motion.
 */
export default function LoadingScreen({ onComplete }) {
  const { isArabic, t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1400; // ms

    const tick = (now) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      // Ease in-out curve
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setProgress(Math.round(eased * 100));

      if (p < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 600);
        }, 200);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="loader"
          exit={{ y: "-100%", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] bg-brand-offwhite flex flex-col items-center justify-center"
        >
          {/* Thin architectural lines */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-1/3 inset-x-0 h-px bg-brand-dark/10 origin-left"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-1/3 inset-x-0 h-px bg-brand-dark/10 origin-right"
            />
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.2, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-1/3 w-px bg-brand-dark/10 origin-top"
            />
          </div>

          {/* Brand wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <span
              className={`block text-brand-dark tracking-[0.4em] uppercase mb-1 ${
                isArabic ? "text-base font-alexandria" : "text-xs font-montserrat"
              }`}
            >
              {t(siteConfig.companyName)}
            </span>
            {/* Gold accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="h-px bg-brand-gold/60 origin-center"
            />
          </motion.div>

          {/* Percentage counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="absolute bottom-12 right-12 text-right"
          >
            <span className="text-brand-dark/30 text-[10px] tracking-[0.25em] font-montserrat tabular-nums">
              {String(progress).padStart(3, "0")}
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
