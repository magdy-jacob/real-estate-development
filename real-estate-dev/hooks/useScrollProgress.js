"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * useScrollProgress — v2
 *
 * Calculates scroll progress (0→1) relative to a container element.
 * Implements smooth interpolation so video.currentTime does NOT jump —
 * it glides toward the target position each animation frame.
 *
 * Flow:
 *   scroll position → rawProgress (0→1)
 *     → targetTimeRef (= rawProgress × duration)
 *     → interpolated currentTime (lerp each rAF)
 *     → onProgress(interpolated)           ← for video.currentTime
 *     → onDisplayProgress(raw, throttled)  ← for UI elements only
 *
 * @param {React.RefObject} containerRef
 * @param {function} onProgress        - called every rAF with smooth value
 * @param {object}   options
 * @param {boolean}  options.enabled
 * @param {number}   options.smoothing - lerp factor per frame (0.04–0.15)
 *                                       Lower = smoother/slower, Higher = snappier
 */
export function useScrollProgress(containerRef, onProgress, options = {}) {
  const { enabled = true, smoothing = 0.08 } = options;

  const rafRef         = useRef(null);
  const targetRef      = useRef(0);   // where scroll says we should be
  const currentRef     = useRef(0);   // smoothed current value
  const lastEmitRef    = useRef(-1);  // last value sent to onProgress

  const readRaw = useCallback(() => {
    const el = containerRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return 0;
    return Math.min(Math.max(-rect.top / scrollable, 0), 1);
  }, [containerRef]);

  useEffect(() => {
    if (!enabled) return;

    const loop = () => {
      // 1. Read the instantaneous scroll-based target
      targetRef.current = readRaw();

      // 2. Lerp currentRef toward target — cinematic glide
      const delta = targetRef.current - currentRef.current;
      currentRef.current += delta * smoothing;

      // 3. Snap to target when very close (avoids infinite micro-updates)
      if (Math.abs(delta) < 0.0002) {
        currentRef.current = targetRef.current;
      }

      // 4. Emit only when value meaningfully changes
      if (Math.abs(currentRef.current - lastEmitRef.current) > 0.0003) {
        lastEmitRef.current = currentRef.current;
        onProgress(currentRef.current);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled, smoothing, readRaw, onProgress]);
}
