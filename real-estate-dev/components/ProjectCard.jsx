"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

/**
 * ProjectCard
 *
 * Luxury editorial card for Developer Projects (Signature Developments).
 * Includes interactive turntable using WebP frame sequences on a canvas.
 */
export default function ProjectCard({ project }) {
  const { isArabic } = useLanguage();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered]     = useState(false);
  
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  
  const targetProgress = useRef(0.5);
  const displayProgress = useRef(0.5);
  
  const framesCache = useRef({});
  const [manifest, setManifest] = useState(null);
  const [framesReady, setFramesReady] = useState(false);

  const [isPointerDevice, setIsPointerDevice] = useState(false);

  const turntableData = project?.turntable;

  useEffect(() => {
    // Check if the device has a fine pointer (e.g. a mouse) and respects motion
    const pointerMedia = window.matchMedia('(pointer: fine)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    setIsPointerDevice(pointerMedia.matches && !motionMedia.matches);
    
    const handlePointerChange = (e) => setIsPointerDevice(e.matches && !motionMedia.matches);
    pointerMedia.addEventListener('change', handlePointerChange);
    return () => pointerMedia.removeEventListener('change', handlePointerChange);
  }, []);

  // Cleanup RAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // 1. Fetch manifest if pointer device and turntable data exists
  useEffect(() => {
    if (!isPointerDevice || !turntableData?.manifest) return;
    
    let isMounted = true;
    fetch(turntableData.manifest)
      .then(res => res.json())
      .then(data => {
        if (isMounted) setManifest(data);
      })
      .catch(err => console.error("Failed to load turntable manifest", err));
      
    return () => { isMounted = false; };
  }, [isPointerDevice, turntableData]);

  // 2. Preload center frame when hovered for the first time
  useEffect(() => {
    if (hovered && manifest && turntableData?.path && !framesReady) {
      const centerIndex = Math.floor(manifest.frameCount / 2);
      loadFrame(centerIndex).then(() => {
        setFramesReady(true);
        drawFrame(centerIndex);
      });
    }
  }, [hovered, manifest, turntableData, framesReady]);

  // Set initial canvas dimensions when manifest is loaded
  useEffect(() => {
    if (manifest && canvasRef.current) {
      canvasRef.current.width = manifest.width;
      canvasRef.current.height = manifest.height;
    }
  }, [manifest]);

  const loadFrame = (index) => {
    return new Promise((resolve, reject) => {
      if (framesCache.current[index]) {
        resolve(framesCache.current[index]);
        return;
      }
      
      // FFmpeg sequence 1-indexed by default frame-%04d.webp starting from 1
      const paddedIndex = String(index + 1).padStart(4, "0");
      const url = `${turntableData.path}frame-${paddedIndex}.webp`;
      
      const img = new window.Image();
      img.onload = () => {
        framesCache.current[index] = img;
        resolve(img);
      };
      img.onerror = reject;
      img.src = url;
    });
  };

  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    const img = framesCache.current[index];
    
    if (canvas && ctx && img) {
      // Draw object-cover style
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.width;
      const ih = img.height;
      
      const cratio = cw / ch;
      const iratio = iw / ih;
      
      let sw, sh, sx, sy;
      
      if (iratio > cratio) {
        sh = ih;
        sw = ih * cratio;
        sx = (iw - sw) / 2;
        sy = 0;
      } else {
        sw = iw;
        sh = iw / cratio;
        sx = 0;
        sy = (ih - sh) / 2;
      }
      
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    }
  };

  const preloadSurroundingFrames = (centerIndex) => {
    if (!manifest) return;
    const range = 6;
    for (let i = Math.max(0, centerIndex - range); i <= Math.min(manifest.frameCount - 1, centerIndex + range); i++) {
      if (!framesCache.current[i]) {
        loadFrame(i);
      }
    }
  };

  const renderLoop = () => {
    if (!manifest) {
      rafRef.current = null;
      return;
    }
    
    const diff = targetProgress.current - displayProgress.current;
    
    if (Math.abs(diff) > 0.005) {
      displayProgress.current += diff * 0.15;
      
      const frameIndex = Math.max(0, Math.min(
        Math.round(displayProgress.current * (manifest.frameCount - 1)),
        manifest.frameCount - 1
      ));
      
      if (framesCache.current[frameIndex]) {
        drawFrame(frameIndex);
      } else {
        // If frame is missing, request it and wait for it
        loadFrame(frameIndex).then(() => drawFrame(frameIndex));
      }
      
      rafRef.current = requestAnimationFrame(renderLoop);
    } else {
      displayProgress.current = targetProgress.current;
      const frameIndex = Math.round(displayProgress.current * (manifest.frameCount - 1));
      if (framesCache.current[frameIndex]) {
        drawFrame(frameIndex);
      }
      rafRef.current = null;
    }
  };
  
  const handleMouseMove = (e) => {
    if (!isPointerDevice || !manifest || !framesReady) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const progress = x / rect.width; // 0 to 1
    
    targetProgress.current = progress;
    
    const centerIndex = Math.round(progress * (manifest.frameCount - 1));
    preloadSurroundingFrames(centerIndex);
    
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(renderLoop);
    }
  };

  if (!project) return null;

  const title    = isArabic ? project.nameAr : project.nameEn;
  const location = isArabic ? project.locationAr : project.locationEn;
  const type     = isArabic ? project.typeAr : project.typeEn;
  const price    = isArabic ? project.startingPriceAr : project.startingPrice;
  const status   = isArabic ? project.statusAr : project.statusEn;

  return (
    <Link
      href={`/developments/${project.slug}`}
      className="group block"
      aria-label={`${isArabic ? "عرض" : "View"} ${title}`}
    >
      <motion.article
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => {
          setHovered(false);
          // Smoothly return the canvas to the center frame on hover exit
          if (isPointerDevice && manifest) {
            targetProgress.current = 0.5;
            if (!rafRef.current) {
              rafRef.current = requestAnimationFrame(renderLoop);
            }
          }
        }}
      >
        {/* Image / Canvas Container */}
        <div 
          ref={containerRef}
          className="relative overflow-hidden" 
          style={{ aspectRatio: "4/3" }}
          onMouseMove={handleMouseMove}
        >
          {!imgLoaded && (
            <div className="absolute inset-0 bg-brand-dark/10 animate-shimmer" />
          )}

          {/* Static Image (Fallback/Default) */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: hovered ? 1.04 : 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image
              src={project.heroImage}
              alt={title}
              fill
              className={`object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"
              onLoad={() => setImgLoaded(true)}
            />
          </motion.div>

          {/* Turntable Canvas Overlay */}
          {turntableData && isPointerDevice && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0, scale: 1 }}
              animate={{ 
                opacity: (hovered && framesReady) ? 1 : 0,
                scale: hovered ? 1.04 : 1
              }}
              transition={{ 
                opacity: { duration: 0.4 },
                scale: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
              }}
            >
              <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-brand-dark/15 pointer-events-none z-10"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* Type badge */}
          <div className={`absolute top-3.5 ${isArabic ? "left-3.5" : "right-3.5"} bg-brand-dark/65 backdrop-blur-sm px-3 py-1 z-20`}>
            <span className={`text-brand-offwhite/80 ${
              isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.18em] uppercase font-montserrat"
            }`}>
              {type}
            </span>
          </div>

          {/* Status badge */}
          <div className={`absolute bottom-3.5 ${isArabic ? "right-3.5" : "left-3.5"} z-20`}>
            <span className={`inline-flex items-center gap-1.5 ${isArabic ? "flex-row-reverse" : ""}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                project.statusEn === "Now Selling" ? "bg-green-400" : "bg-brand-gold"
              }`} />
              <span className={`text-brand-offwhite/65 ${
                isArabic ? "text-xs font-alexandria" : "text-[9px] tracking-[0.1em] font-montserrat"
              }`}>
                {status}
              </span>
            </span>
          </div>
        </div>

        {/* Card info */}
        <motion.div 
          className={`pt-5 ${isArabic ? "text-right" : ""}`}
          animate={{ y: hovered ? -2 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className={`flex justify-between items-baseline mb-2 ${isArabic ? "flex-row-reverse" : ""}`}>
            <h3 className={`text-brand-dark ${
              isArabic ? "text-lg font-alexandria font-medium" : "text-xl font-cormorant font-medium"
            }`}>
              {title}
            </h3>
            <span className={`text-brand-gold ${
              isArabic ? "text-sm font-alexandria" : "text-[11px] font-montserrat font-medium"
            }`}>
              {price}
            </span>
          </div>
          
          <div className={`flex items-center gap-1.5 mb-5 ${isArabic ? "flex-row-reverse" : ""}`}>
            <svg className="w-3 h-3 text-brand-dark/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className={`text-brand-dark/60 ${
              isArabic ? "text-xs font-alexandria" : "text-[10px] font-montserrat tracking-widest uppercase"
            }`}>
              {location}
            </p>
          </div>

          <div className={`flex items-center text-brand-secondary gap-2 transition-colors duration-300 group-hover:text-brand-dark ${
            isArabic ? "flex-row-reverse" : ""
          }`}>
            <span className={`text-xs ${isArabic ? "font-alexandria" : "font-montserrat font-medium"}`}>
              {isArabic ? "استكشف المشروع" : "Explore Project"}
            </span>
            <motion.span 
              animate={{ x: hovered ? (isArabic ? -4 : 4) : 0 }}
              transition={{ duration: 0.3 }}
              className="text-sm"
            >
              {isArabic ? "←" : "→"}
            </motion.span>
          </div>
        </motion.div>
      </motion.article>
    </Link>
  );
}
