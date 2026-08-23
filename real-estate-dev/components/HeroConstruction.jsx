"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useLanguage } from "@/context/LanguageContext";
import ConstructionOverlay from "./ConstructionOverlay";
import ProgressBar from "./ProgressBar";
import { heroContent } from "@/data/content";

/**
 * HeroConstruction v4 - WebP Frame Sequence + Canvas
 *
 * Deterministic frame-perfect scroll scrubbing.
 */
export default function HeroConstruction() {
  const { lang, isArabic } = useLanguage();
  const containerRef     = useRef(null);
  const canvasRef        = useRef(null);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isVideoReady, setIsVideoReady]       = useState(false);
  
  // Refs for logic
  const manifestRef      = useRef(null);
  const imageCache       = useRef(new Map());
  const rAFRef           = useRef(null);
  const targetProgress   = useRef(0);
  const displayProgRef   = useRef(0);
  const lastDrawnFrame   = useRef(-1);
  const uiThrottleRef    = useRef(0);

  const prefersReducedMotion = useRef(
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  /**
   * 1. Fetch Manifest on Mount
   */
  useEffect(() => {
    fetch("/videos/frames/manifest.json")
      .then((res) => res.json())
      .then((data) => {
        manifestRef.current = data;
        loadFrame(1, true); // load first frame immediately
      })
      .catch((err) => console.error("Failed to load frame manifest", err));
  }, []);

  /**
   * 2. Helper to get frame path
   */
  const getFramePath = (index) => {
    const padded = String(index).padStart(4, "0");
    return `/videos/frames/frame-${padded}.webp`;
  };

  /**
   * 3. Load a specific frame into the cache
   */
  const loadFrame = (index, isFirst = false) => {
    if (imageCache.current.has(index)) return;

    const img = new window.Image();
    img.src = getFramePath(index);
    
    // Add a placeholder to prevent duplicate requests
    imageCache.current.set(index, { loaded: false, img });

    img.onload = () => {
      imageCache.current.set(index, { loaded: true, img });
      
      // If it's the very first frame, draw it immediately to initialize the canvas
      if (isFirst && canvasRef.current && manifestRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        
        // Handle high DPI
        const dpr = window.devicePixelRatio || 1;
        const clampedDpr = Math.min(dpr, 1.5); // Cap for mobile performance
        
        canvasRef.current.width = manifestRef.current.width * clampedDpr;
        canvasRef.current.height = manifestRef.current.height * clampedDpr;
        ctx.scale(clampedDpr, clampedDpr);

        ctx.drawImage(img, 0, 0, manifestRef.current.width, manifestRef.current.height);
        setIsVideoReady(true);
        lastDrawnFrame.current = index;
      }
    };
  };

  /**
   * 4. Progressive Preloader (Sliding Window)
   */
  const preloadSurroundingFrames = (currentIndex) => {
    if (!manifestRef.current) return;
    const { frameCount } = manifestRef.current;
    
    // Load +-30 frames around current position
    const windowSize = 30;
    const start = Math.max(1, currentIndex - windowSize);
    const end = Math.min(frameCount, currentIndex + windowSize);

    for (let i = start; i <= end; i++) {
      if (!imageCache.current.has(i)) {
        loadFrame(i);
      }
    }
  };

  /**
   * 5. Read raw scroll progress
   */
  const handleProgress = useCallback((rawProgress) => {
    targetProgress.current = rawProgress;

    const now = performance.now();
    if (now - uiThrottleRef.current > 66) { // ~15fps for UI
      uiThrottleRef.current = now;
      setDisplayProgress(rawProgress);
    }
  }, []);

  useScrollProgress(containerRef, handleProgress, {
    enabled: !prefersReducedMotion.current,
    smoothing: 1, // Raw
  });

  /**
   * 6. Render Loop (rAF)
   */
  useEffect(() => {
    if (prefersReducedMotion.current) return;

    const renderLoop = () => {
      if (manifestRef.current && canvasRef.current) {
        const delta = targetProgress.current - displayProgRef.current;
        displayProgRef.current += delta * 0.25;

        if (Math.abs(delta) < 0.001) {
          displayProgRef.current = targetProgress.current;
        }

        const { frameCount, width, height } = manifestRef.current;
        // Calculate 1-indexed frame number
        const frameIndex = Math.round(displayProgRef.current * (frameCount - 1)) + 1;
        
        const clampedIndex = Math.max(1, Math.min(frameCount, frameIndex));

        // Draw if we moved to a new frame and it's loaded
        if (clampedIndex !== lastDrawnFrame.current) {
          const cached = imageCache.current.get(clampedIndex);
          if (cached && cached.loaded) {
            const ctx = canvasRef.current.getContext("2d");
            ctx.drawImage(cached.img, 0, 0, width, height);
            lastDrawnFrame.current = clampedIndex;
          }
        }

        // Trigger progressive preloading based on the target (where they are scrolling to)
        const targetIndex = Math.round(targetProgress.current * (frameCount - 1)) + 1;
        preloadSurroundingFrames(targetIndex);
      }

      rAFRef.current = requestAnimationFrame(renderLoop);
    };

    rAFRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (rAFRef.current) cancelAnimationFrame(rAFRef.current);
    };
  }, []);


  return (
    <section
      ref={containerRef}
      className="relative h-[500vh] md:h-[650vh]"
      aria-label={isArabic ? "مقطع البناء التفاعلي" : "Interactive construction sequence"}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#080e0b]">

        {/* Explicit Poster */}
        <AnimatePresence>
          {!isVideoReady && (
            <motion.div
              key="poster"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 z-10"
            >
              <Image
                src="/images/construction-poster.jpg"
                alt="Construction loading..."
                fill
                className="object-cover"
                priority
              />
              
              {/* Subtle Loading Indicator if manifest takes time */}
              <div className="absolute bottom-12 inset-x-0 flex justify-center z-20">
                <p className="text-[9px] tracking-[0.3em] uppercase font-montserrat text-brand-gold/60 animate-pulse">
                  {isArabic ? "جاري التحميل" : "Architecture"}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas Sequence */}
        <div className="absolute inset-0">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        </div>

        {/* Overlays */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 35%, transparent 60%, rgba(0,0,0,0.12) 100%)",
          }}
        />

        <div
          className={`absolute inset-y-0 z-10 pointer-events-none hidden md:block ${
            isArabic ? "right-0 w-[22%]" : "left-0 w-[22%]"
          }`}
          style={{
            background: isArabic
              ? "linear-gradient(to left, rgba(0,0,0,0.28) 0%, transparent 100%)"
              : "linear-gradient(to right, rgba(0,0,0,0.28) 0%, transparent 100%)",
          }}
        />

        <div className="absolute top-7 inset-x-0 flex justify-center z-20 pointer-events-none">
          <span
            className={`text-brand-offwhite/70 tracking-[0.38em] uppercase ${
              isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat"
            }`}
          >
            {isArabic ? "تطوير عقاري" : "Real Estate Development"}
          </span>
        </div>

        <div
          className={`absolute top-1/2 -translate-y-1/2 z-20 hidden md:block ${
            isArabic
              ? "right-8 lg:right-12 max-w-[260px] lg:max-w-[300px]"
              : "left-8 lg:left-12 max-w-[260px] lg:max-w-[300px]"
          }`}
        >
          <ConstructionOverlay progress={displayProgress} lang={lang} isArabic={isArabic} />
        </div>

        <div className="absolute bottom-24 inset-x-0 px-6 z-20 md:hidden">
          <ConstructionOverlay progress={displayProgress} lang={lang} isArabic={isArabic} />
        </div>

        <div
          className={`absolute bottom-7 z-20 px-8 lg:px-12 ${
            isArabic ? "right-0 w-72" : "left-0 w-72"
          }`}
        >
          <ProgressBar progress={displayProgress} isArabic={isArabic} />
          <p
            className={`mt-1.5 text-[9px] tracking-[0.22em] text-brand-offwhite/25 uppercase ${
              isArabic ? "text-right font-alexandria" : "font-montserrat"
            }`}
          >
            {isArabic ? "اسحب للبناء" : "Scroll to build"}
          </p>
        </div>

        {displayProgress < 0.02 && (
          <div className="absolute bottom-20 inset-x-0 flex justify-center z-20 pointer-events-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-px h-7 bg-brand-offwhite/20"
                style={{ animation: "bounce-slow 2s ease-in-out infinite" }}
              />
            </div>
          </div>
        )}

        {displayProgress > 0.95 && (
          <div className="absolute bottom-20 inset-x-0 flex justify-center z-20 pointer-events-none">
            <div className="text-center">
              <p
                className={`text-brand-offwhite/35 text-[10px] tracking-[0.28em] uppercase mb-1.5 font-montserrat`}
              >
                {isArabic ? "اكتمل البناء" : "Construction complete"}
              </p>
              <div className="mx-auto w-px h-6 bg-brand-gold/40 animate-pulse" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
