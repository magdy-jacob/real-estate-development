"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useLanguage } from "@/context/LanguageContext";
import ConstructionOverlay from "./ConstructionOverlay";
import ProgressBar from "./ProgressBar";
import Link from "next/link";

/**
 * HeroConstruction v5 - WebP Canvas Sequence + MP4 Fallback
 */
export default function HeroConstruction() {
  const { lang, isArabic } = useLanguage();
  const containerRef     = useRef(null);
  const canvasRef        = useRef(null);
  const videoRef         = useRef(null);

  const [displayProgress, setDisplayProgress] = useState(0);
  const [isVideoReady, setIsVideoReady]       = useState(false);
  const [loadPercent, setLoadPercent]         = useState(0);
  const [fallbackToVideo, setFallbackToVideo] = useState(false);
  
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
   * 1. Detect Features & Fetch Manifest on Mount
   */
  useEffect(() => {
    // Check if Canvas is supported
    const isCanvasSupported = typeof document !== 'undefined' && document.createElement('canvas').getContext('2d');
    
    if (!isCanvasSupported) {
      setFallbackToVideo(true);
      return;
    }

    fetch("/videos/frames/manifest.json")
      .then((res) => {
        if (!res.ok) throw new Error("Manifest not found");
        return res.json();
      })
      .then((data) => {
        manifestRef.current = data;
        loadFrame(1, true); // load first frame immediately
        // Preload the initial batch so the loader progresses
        const initialBatch = Math.min(data.frameCount, typeof window !== "undefined" && window.innerWidth < 768 ? 10 : 25);
        for(let i = 2; i <= initialBatch; i++) {
          loadFrame(i);
        }
      })
      .catch((err) => {
        console.error("Failed to load frame manifest, falling back to MP4.", err);
        setFallbackToVideo(true);
      });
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
    
    // Placeholder to prevent duplicate requests
    imageCache.current.set(index, { loaded: false, img });

    img.onload = () => {
      imageCache.current.set(index, { loaded: true, img });
      
      // Update loading percentage if not yet ready
      if (!isVideoReady && manifestRef.current) {
        const targetBatch = typeof window !== "undefined" && window.innerWidth < 768 ? 10 : 25;
        const loadedCount = Array.from(imageCache.current.values()).filter(v => v.loaded).length;
        const pct = Math.min(100, Math.round((loadedCount / targetBatch) * 100));
        setLoadPercent(pct);
      }
      
      // First frame initialization
      if (isFirst && canvasRef.current && manifestRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        const dpr = window.devicePixelRatio || 1;
        const clampedDpr = Math.min(dpr, 1.5); // Cap for mobile memory
        
        canvasRef.current.width = manifestRef.current.width * clampedDpr;
        canvasRef.current.height = manifestRef.current.height * clampedDpr;
        ctx.scale(clampedDpr, clampedDpr);

        ctx.drawImage(img, 0, 0, manifestRef.current.width, manifestRef.current.height);
        setIsVideoReady(true);
        lastDrawnFrame.current = index;
      }
    };
    
    img.onerror = () => {
      // If a frame fails (e.g. 404), gracefully ignore or fallback
      imageCache.current.set(index, { loaded: false, img: null });
    };
  };

  /**
   * 4. Progressive Preloader (Sliding Window)
   */
  const preloadSurroundingFrames = (currentIndex) => {
    if (!manifestRef.current) return;
    const { frameCount } = manifestRef.current;
    
    // Dynamic window based on device width to save memory on mobile
    const windowSize = typeof window !== "undefined" && window.innerWidth < 768 ? 10 : 25;
    const start = Math.max(1, currentIndex - windowSize);
    const end = Math.min(frameCount, currentIndex + windowSize);

    for (let i = start; i <= end; i++) {
      if (!imageCache.current.has(i)) {
        loadFrame(i);
      }
    }
  };

  /**
   * 5. Fallback Video initialization
   */
  useEffect(() => {
    if (!fallbackToVideo) return;
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => setIsVideoReady(true);
    if (video.readyState >= 3) setIsVideoReady(true);

    const stop = () => { if (!video.paused) video.pause(); };
    const init = () => { video.pause(); };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("canplaythrough", handleCanPlay);
    video.addEventListener("play", stop);
    video.addEventListener("loadedmetadata", init);
    
    video.pause();
    if (video.readyState === 0) video.load();

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("canplaythrough", handleCanPlay);
      video.removeEventListener("play", stop);
      video.removeEventListener("loadedmetadata", init);
    };
  }, [fallbackToVideo]);

  /**
   * 6. Read raw scroll progress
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
   * 7. Render Loop (rAF) for both Canvas and Video
   */
  useEffect(() => {
    if (prefersReducedMotion.current) return;

    const renderLoop = () => {
      const delta = targetProgress.current - displayProgRef.current;
      displayProgRef.current += delta * 0.25;

      if (Math.abs(delta) < 0.001) {
        displayProgRef.current = targetProgress.current;
      }

      if (fallbackToVideo) {
        // Fallback: MP4 scrubbing
        const video = videoRef.current;
        if (video && video.readyState >= 1 && isFinite(video.duration)) {
          if (Math.abs(video.currentTime - displayProgRef.current * video.duration) > 0.001) {
            video.currentTime = displayProgRef.current * video.duration;
          }
        }
      } else if (manifestRef.current && canvasRef.current) {
        // Primary: WebP Canvas Frame Sequence
        const { frameCount, width, height } = manifestRef.current;
        const frameIndex = Math.round(displayProgRef.current * (frameCount - 1)) + 1;
        const clampedIndex = Math.max(1, Math.min(frameCount, frameIndex));

        if (clampedIndex !== lastDrawnFrame.current) {
          const cached = imageCache.current.get(clampedIndex);
          if (cached && cached.loaded && cached.img) {
            const ctx = canvasRef.current.getContext("2d");
            ctx.drawImage(cached.img, 0, 0, width, height);
            lastDrawnFrame.current = clampedIndex;
          }
        }
        
        // Target index for preloader
        const targetIndex = Math.round(targetProgress.current * (frameCount - 1)) + 1;
        preloadSurroundingFrames(targetIndex);
      }

      rAFRef.current = requestAnimationFrame(renderLoop);
    };

    rAFRef.current = requestAnimationFrame(renderLoop);

    return () => {
      if (rAFRef.current) cancelAnimationFrame(rAFRef.current);
    };
  }, [fallbackToVideo]);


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
              
              {/* Subtle Loading Indicator */}
              <div className="absolute bottom-12 inset-x-0 flex justify-center z-20">
                <p className="text-[9px] tracking-[0.3em] uppercase font-montserrat text-brand-gold/80 flex gap-2 items-center animate-pulse">
                  <span>{isArabic ? "جاري التحميل" : "ARCHITECTURE"}</span>
                  {!fallbackToVideo && <span>{loadPercent}%</span>}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Visual Engine */}
        <div className="absolute inset-0">
          {fallbackToVideo ? (
            <video
              ref={videoRef}
              src="/videos/architectural_construction.mp4"
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          ) : (
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover"
              aria-hidden="true"
            />
          )}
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
          <div className="absolute bottom-20 inset-x-0 flex flex-col items-center justify-center z-30 pointer-events-auto">
            <div className="text-center pointer-events-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
              <p
                className={`text-brand-offwhite/60 text-[10px] tracking-[0.28em] uppercase mb-5 font-montserrat`}
              >
                {isArabic ? "استكشف مقر فيردانت" : "Explore The Verdant Residence"}
              </p>
              <Link
                href="/developments/the-verdant-residence"
                className={`inline-flex items-center justify-center gap-3 border border-brand-gold/40 bg-brand-dark/50 backdrop-blur-sm text-brand-gold px-8 py-3.5 hover:bg-brand-gold hover:text-brand-dark transition-colors duration-300 ${isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-[0.15em] uppercase"}`}
              >
                {isArabic ? "اكتشف المشروع" : "Discover the Project"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
