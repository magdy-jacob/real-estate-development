"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { aboutStory } from "@/data/content";

export default function AboutCinematicStory() {
  const { isArabic } = useLanguage();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [manifest, setManifest] = useState(null);
  
  // Track current visual stage
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  // Load manifest
  useEffect(() => {
    fetch(aboutStory.manifest)
      .then(res => res.json())
      .then(data => setManifest(data))
      .catch(err => console.error("Failed to load about frames manifest", err));
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth the scroll progress to avoid jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 90,
    mass: 0.1
  });

  // Preloading cache and tracking
  const frameCache = useRef(new Map());
  const maxPreloadedFrame = useRef(0);
  const isRendering = useRef(false);
  const currentFrameRef = useRef(-1);

  // Initialize and render loop
  useEffect(() => {
    if (!manifest || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Handle high DPI displays safely
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2 to save memory
    const logicalWidth = canvas.clientWidth;
    const logicalHeight = canvas.clientHeight;
    
    // Set actual canvas resolution based on container size, maintaining video aspect ratio
    const videoAspect = manifest.width / manifest.height;
    const containerAspect = logicalWidth / logicalHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    // Cover the canvas area (object-fit: cover equivalent)
    if (containerAspect > videoAspect) {
      drawWidth = logicalWidth;
      drawHeight = logicalWidth / videoAspect;
      offsetX = 0;
      offsetY = (logicalHeight - drawHeight) / 2;
    } else {
      drawHeight = logicalHeight;
      drawWidth = logicalHeight * videoAspect;
      offsetX = (logicalWidth - drawWidth) / 2;
      offsetY = 0;
    }

    canvas.width = logicalWidth * dpr;
    canvas.height = logicalHeight * dpr;
    ctx.scale(dpr, dpr);

    // Helper to get frame path
    const getFrameUrl = (index) => {
      // 1-indexed, zero-padded to 4 digits
      const paddedIndex = String(index + 1).padStart(4, "0");
      return `${aboutStory.videoFrames}frame-${paddedIndex}.webp`;
    };

    // Smart preloader
    const preloadFrames = (startIndex, count) => {
      const endIndex = Math.min(startIndex + count, manifest.frameCount - 1);
      
      for (let i = startIndex; i <= endIndex; i++) {
        if (!frameCache.current.has(i)) {
          // Put a placeholder to avoid double-fetching
          frameCache.current.set(i, "loading");
          
          const img = new Image();
          img.onload = () => {
            frameCache.current.set(i, img);
            maxPreloadedFrame.current = Math.max(maxPreloadedFrame.current, i);
            
            // If this is the frame we're currently waiting to draw, draw it
            if (i === currentFrameRef.current) {
              drawFrame(i);
            }
          };
          img.src = getFrameUrl(i);
        }
      }
    };

    // Initial preload (first 30 frames)
    preloadFrames(0, 30);

    const drawFrame = (frameIndex) => {
      const frameData = frameCache.current.get(frameIndex);
      if (frameData && frameData !== "loading") {
        ctx.fillStyle = "#0F3D2E"; // Background color in case of gaps
        ctx.fillRect(0, 0, logicalWidth, logicalHeight);
        ctx.drawImage(frameData, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    // Animation Loop
    const renderLoop = () => {
      const progress = smoothProgress.get();
      
      // Calculate target frame
      const targetFrame = Math.max(0, Math.min(
        manifest.frameCount - 1,
        Math.round(progress * (manifest.frameCount - 1))
      ));

      if (targetFrame !== currentFrameRef.current) {
        currentFrameRef.current = targetFrame;
        drawFrame(targetFrame);
        
        // Preload ahead based on current frame
        preloadFrames(targetFrame, 20);

        // Calculate text stage
        const numStages = aboutStory.stages.length;
        // Divide progress evenly among stages
        const stageIndex = Math.min(
          numStages - 1, 
          Math.floor(progress * numStages)
        );
        
        if (stageIndex !== currentStageIndex) {
          setCurrentStageIndex(stageIndex);
        }
      }

      isRendering.current = requestAnimationFrame(renderLoop);
    };

    isRendering.current = requestAnimationFrame(renderLoop);

    return () => {
      if (isRendering.current) cancelAnimationFrame(isRendering.current);
    };
  }, [manifest, smoothProgress]);

  // Handle Resize safely (simple reload to recalculate dimensions is safest for canvas)
  useEffect(() => {
    const handleResize = () => {
      // Trigger a re-render of the effect above by slightly modifying state or just let the user refresh
      // For cinematic experiences, resize mid-scroll is rare. We'll skip complex resize handling to keep performance high.
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentStage = aboutStory.stages[currentStageIndex];

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "600vh" }}>
      {/* Sticky container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col lg:flex-row bg-brand-offwhite">
        
        {/* Editorial Text Area */}
        <div className={`relative z-10 flex flex-col justify-center px-8 md:px-16 lg:px-24 w-full h-[40vh] lg:h-full lg:w-2/5 shrink-0 ${
          isArabic ? "lg:order-2 text-right" : "lg:order-1 text-left"
        }`}>
          {/* Progress Indicator */}
          <div className={`absolute top-24 lg:top-32 ${isArabic ? "right-8 md:right-16 lg:right-24" : "left-8 md:left-16 lg:left-24"}`}>
            <p className="text-brand-dark/50 font-montserrat text-xs tracking-[0.2em]">
              {String(currentStageIndex + 1).padStart(2, '0')} / {String(aboutStory.stages.length).padStart(2, '0')}
            </p>
          </div>

          <div className="relative w-full h-32 md:h-40">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage?.key || 'empty'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col justify-center"
              >
                {currentStage && (
                  <>
                    <h2 className={`text-brand-dark mb-4 ${
                      isArabic ? "font-alexandria text-3xl md:text-4xl font-medium" : "font-cormorant text-4xl md:text-5xl font-light tracking-wide uppercase"
                    }`}>
                      {isArabic ? currentStage.titleAr : currentStage.titleEn}
                    </h2>
                    <p className={`text-brand-dark/70 max-w-sm ${
                      isArabic ? "font-alexandria text-base leading-relaxed" : "font-montserrat text-sm leading-relaxed"
                    }`}>
                      {isArabic ? currentStage.textAr : currentStage.textEn}
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Cinematic Canvas Area */}
        <div className={`relative w-full h-[60vh] lg:h-full lg:w-3/5 ${
          isArabic ? "lg:order-1" : "lg:order-2"
        }`}>
          {/* Subtle gradient overlay to blend edge on desktop */}
          <div className="hidden lg:block absolute inset-y-0 w-32 z-10 pointer-events-none left-0 bg-gradient-to-r from-brand-offwhite to-transparent" />
          
          {/* Canvas */}
          <canvas 
            ref={canvasRef} 
            className="w-full h-full block bg-brand-offwhite" 
            style={{ objectFit: "cover" }}
          />

          {!manifest && (
            <div className="absolute inset-0 flex items-center justify-center bg-brand-offwhite">
              <div className="w-6 h-6 border-2 border-brand-secondary border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
