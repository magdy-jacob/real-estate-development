"use client";

/**
 * ProgressBar — thin construction progress indicator
 *
 * Props:
 *   progress (number 0–1): derived from hero scroll
 *   isArabic (bool): for RTL layout
 */
export default function ProgressBar({ progress = 0, isArabic = false }) {
  const percentage = Math.round(progress * 100);

  return (
    <div
      className={`flex items-center gap-4 ${isArabic ? "flex-row-reverse" : "flex-row"}`}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={isArabic ? "تقدم البناء" : "Construction progress"}
    >
      {/* Left label */}
      <span className="text-[10px] tracking-[0.2em] text-brand-offwhite/40 font-montserrat tabular-nums">
        01
      </span>

      {/* Track */}
      <div className="relative flex-1 h-px bg-brand-offwhite/15 overflow-hidden">
        {/* Fill */}
        <div
          className="absolute inset-y-0 left-0 bg-brand-gold transition-none"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Percentage */}
      <span className="text-[10px] tracking-[0.15em] text-brand-offwhite/60 font-montserrat tabular-nums min-w-[2.5rem] text-right">
        {percentage}%
      </span>
    </div>
  );
}
