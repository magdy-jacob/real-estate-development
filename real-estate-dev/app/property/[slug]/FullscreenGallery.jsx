"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function FullscreenGallery({ images, title, isArabic }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, nextImage, prevImage]);

  // Main Editorial Layout Grid (max 7 images shown in the preview)
  const displayImages = images.slice(0, 7);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
        {/* Main Hero Image */}
        {displayImages[0] && (
          <div
            className="md:col-span-8 row-span-2 relative overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(0)}
          >
            <Image
              src={displayImages[0].src}
              alt={displayImages[0].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
            <div className={`absolute bottom-4 ${isArabic ? 'right-4' : 'left-4'} bg-white/90 backdrop-blur-sm px-3 py-1 text-xs uppercase tracking-widest text-brand-dark`}>
              {displayImages[0].category}
            </div>
          </div>
        )}

        {/* Top Right Image */}
        {displayImages[1] && (
          <div
            className="md:col-span-4 row-span-1 relative overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(1)}
          >
            <Image
              src={displayImages[1].src}
              alt={displayImages[1].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className={`absolute bottom-4 ${isArabic ? 'right-4' : 'left-4'} bg-white/90 backdrop-blur-sm px-3 py-1 text-xs uppercase tracking-widest text-brand-dark`}>
              {displayImages[1].category}
            </div>
          </div>
        )}

        {/* Middle Right Image */}
        {displayImages[2] && (
          <div
            className="md:col-span-4 row-span-1 relative overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(2)}
          >
            <Image
              src={displayImages[2].src}
              alt={displayImages[2].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className={`absolute bottom-4 ${isArabic ? 'right-4' : 'left-4'} bg-white/90 backdrop-blur-sm px-3 py-1 text-xs uppercase tracking-widest text-brand-dark`}>
              {displayImages[2].category}
            </div>
          </div>
        )}

        {/* Bottom Row Images */}
        {displayImages.slice(3).map((img, i) => (
          <div
            key={i + 3}
            className="md:col-span-3 row-span-1 relative overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(i + 3)}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {i === displayImages.slice(3).length - 1 && images.length > 7 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-lg font-light tracking-widest">
                +{images.length - 7}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/95 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-50 p-2"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Counter */}
            <div className={`absolute top-8 ${isArabic ? 'left-8' : 'right-8 mt-12 md:mt-0 md:left-8'} text-white/70 tracking-widest text-sm font-light`}>
              {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </div>

            {/* Prev Button */}
            <button
              onClick={prevImage}
              className={`absolute top-1/2 -translate-y-1/2 ${isArabic ? 'right-4 md:right-8' : 'left-4 md:left-8'} text-white/50 hover:text-white transition-colors z-50 p-4`}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                {isArabic ? <polyline points="9 18 15 12 9 6"></polyline> : <polyline points="15 18 9 12 15 6"></polyline>}
              </svg>
            </button>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className={`absolute top-1/2 -translate-y-1/2 ${isArabic ? 'left-4 md:left-8' : 'right-4 md:right-8'} text-white/50 hover:text-white transition-colors z-50 p-4`}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                {isArabic ? <polyline points="15 18 9 12 15 6"></polyline> : <polyline points="9 18 15 12 9 6"></polyline>}
              </svg>
            </button>

            {/* Image */}
            <div className="relative w-[90vw] h-[80vh] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={1}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = swipePower(offset.x, velocity.x);
                    if (swipe < -swipeConfidenceThreshold) {
                      nextImage();
                    } else if (swipe > swipeConfidenceThreshold) {
                      prevImage();
                    }
                  }}
                >
                  <Image
                    src={images[currentIndex].src}
                    alt={images[currentIndex].alt}
                    fill
                    className="object-contain"
                    quality={100}
                    priority
                  />
                  <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 text-white/70 uppercase tracking-widest text-xs">
                    {images[currentIndex].category}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const swipeConfidenceThreshold = 10000;
const swipePower = (offset, velocity) => {
  return Math.abs(offset) * velocity;
};
