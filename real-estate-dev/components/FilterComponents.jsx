import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (num >= 1000) return (num / 1000).toFixed(0) + "K";
  return num.toString();
}

function formatCurrency(num, isArabic) {
  if (num === null || num === undefined) return "";
  const formatted = formatNumber(num);
  return isArabic ? `${formatted} ر.س` : `SAR ${formatted}`;
}

export function FilterSidebar({ options, active, onChange, isArabic }) {
  const toggleArrayItem = (key, value) => {
    onChange(prev => {
      const current = prev[key] || [];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [key]: updated };
    });
  };

  const clearAll = () => {
    onChange({
      locations: [],
      types: [],
      bedrooms: [],
      statuses: [],
      minPrice: null,
      maxPrice: null,
      minArea: null,
      maxArea: null
    });
  };

  const hasActiveFilters = 
    active.locations.length > 0 || 
    active.types.length > 0 || 
    active.bedrooms.length > 0 || 
    active.statuses.length > 0 || 
    active.minPrice !== null || 
    active.minArea !== null;

  return (
    <div className={`space-y-10 ${isArabic ? "text-right font-alexandria" : "text-left font-montserrat"}`}>
      <div className={`flex items-center justify-between ${isArabic ? "flex-row-reverse" : ""}`}>
        <h3 className={`text-brand-dark ${isArabic ? "text-xl font-medium" : "text-lg font-cormorant font-medium uppercase tracking-widest"}`}>
          {isArabic ? "التصفية" : "Filters"}
        </h3>
        {hasActiveFilters && (
          <button 
            onClick={clearAll}
            className={`text-brand-secondary hover:text-brand-dark transition-colors ${isArabic ? "text-sm" : "text-[10px] uppercase tracking-widest"}`}
          >
            {isArabic ? "مسح الكل" : "Reset Filters"}
          </button>
        )}
      </div>

      {/* Locations */}
      {options.locationsEn.length > 0 && (
        <FilterGroup title={isArabic ? "الموقع" : "Location"} isArabic={isArabic}>
          {(isArabic ? options.locationsAr : options.locationsEn).map((loc, idx) => (
            <Checkbox 
              key={idx} 
              label={loc} 
              checked={active.locations.includes(loc)} 
              onChange={() => toggleArrayItem("locations", loc)} 
              isArabic={isArabic} 
            />
          ))}
        </FilterGroup>
      )}

      {/* Types */}
      {options.typesEn.length > 0 && (
        <FilterGroup title={isArabic ? "نوع العقار" : "Type"} isArabic={isArabic}>
          {(isArabic ? options.typesAr : options.typesEn).map((type, idx) => (
            <Checkbox 
              key={idx} 
              label={type} 
              checked={active.types.includes(type)} 
              onChange={() => toggleArrayItem("types", type)} 
              isArabic={isArabic} 
            />
          ))}
        </FilterGroup>
      )}

      {/* Bedrooms */}
      {options.bedrooms.length > 0 && (
        <FilterGroup title={isArabic ? "غرف النوم" : "Bedrooms"} isArabic={isArabic}>
          {options.bedrooms.map((bed, idx) => (
            <Checkbox 
              key={idx} 
              label={isArabic ? `${bed} غرف` : `${bed} Bedrooms`} 
              checked={active.bedrooms.includes(bed.toString())} 
              onChange={() => toggleArrayItem("bedrooms", bed.toString())} 
              isArabic={isArabic} 
            />
          ))}
        </FilterGroup>
      )}

      {/* Price Range */}
      {options.maxPrice > 0 && (
        <FilterGroup title={isArabic ? "السعر" : "Price"} isArabic={isArabic}>
          <RangeInput 
            min={options.minPrice} 
            max={options.maxPrice} 
            activeMin={active.minPrice}
            activeMax={active.maxPrice}
            onChange={(min, max) => onChange(prev => ({ ...prev, minPrice: min, maxPrice: max }))}
            format={(v) => formatCurrency(v, isArabic)}
            isArabic={isArabic}
          />
        </FilterGroup>
      )}

      {/* Area Range */}
      {options.maxArea > 0 && (
        <FilterGroup title={isArabic ? "المساحة" : "Area"} isArabic={isArabic}>
          <RangeInput 
            min={options.minArea} 
            max={options.maxArea} 
            activeMin={active.minArea}
            activeMax={active.maxArea}
            onChange={(min, max) => onChange(prev => ({ ...prev, minArea: min, maxArea: max }))}
            format={(v) => isArabic ? `${v} م²` : `${v} m²`}
            isArabic={isArabic}
          />
        </FilterGroup>
      )}

      {/* Status */}
      {options.statusesEn.length > 0 && (
        <FilterGroup title={isArabic ? "الحالة" : "Status"} isArabic={isArabic}>
          {(isArabic ? options.statusesAr : options.statusesEn).map((status, idx) => (
            <Checkbox 
              key={idx} 
              label={status} 
              checked={active.statuses.includes(status)} 
              onChange={() => toggleArrayItem("statuses", status)} 
              isArabic={isArabic} 
            />
          ))}
        </FilterGroup>
      )}
    </div>
  );
}

function FilterGroup({ title, children, isArabic }) {
  return (
    <div className="space-y-4">
      <h4 className={`text-brand-dark/50 border-b border-brand-dark/10 pb-2 ${isArabic ? "text-sm" : "text-[11px] uppercase tracking-widest"}`}>
        {title}
      </h4>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
}

function Checkbox({ label, checked, onChange, isArabic }) {
  return (
    <label className={`flex items-center gap-3 cursor-pointer group ${isArabic ? "flex-row-reverse" : ""}`}>
      <input 
        type="checkbox" 
        className="hidden" 
        checked={checked} 
        onChange={onChange} 
      />
      <div className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors ${
        checked ? "bg-brand-secondary border-brand-secondary" : "border-brand-dark/20 group-hover:border-brand-secondary/50"
      }`}>
        {checked && (
          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className={`text-brand-dark transition-colors group-hover:text-brand-secondary ${
        isArabic ? "text-sm" : "text-xs tracking-wide"
      }`}>
        {label}
      </span>
    </label>
  );
}

function RangeInput({ min, max, activeMin, activeMax, onChange, format, isArabic }) {
  const currentMin = activeMin !== null ? activeMin : min;
  const currentMax = activeMax !== null ? activeMax : max;

  return (
    <div className="space-y-4">
      <div className={`flex items-center justify-between text-brand-dark/70 ${isArabic ? "flex-row-reverse text-sm" : "text-xs tracking-wide"}`}>
        <span>{format(currentMin)}</span>
        <span>—</span>
        <span>{format(currentMax)}</span>
      </div>
      <div className={`flex items-center gap-3 ${isArabic ? "flex-row-reverse" : ""}`}>
        <select 
          className={`flex-1 bg-transparent border-b border-brand-dark/20 pb-1 text-brand-dark focus:outline-none focus:border-brand-secondary cursor-pointer ${
            isArabic ? "text-right text-sm" : "text-left text-xs tracking-wide"
          }`}
          value={activeMin || ""}
          onChange={(e) => {
            const val = e.target.value ? Number(e.target.value) : null;
            onChange(val, activeMax);
          }}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <option value="">{isArabic ? "الحد الأدنى" : "Min"}</option>
          {[0, 0.25, 0.5, 0.75, 1].map(pct => {
            const val = min + (max - min) * pct;
            return <option key={pct} value={val}>{format(val)}</option>;
          })}
        </select>
        <span className="text-brand-dark/30">-</span>
        <select 
          className={`flex-1 bg-transparent border-b border-brand-dark/20 pb-1 text-brand-dark focus:outline-none focus:border-brand-secondary cursor-pointer ${
            isArabic ? "text-right text-sm" : "text-left text-xs tracking-wide"
          }`}
          value={activeMax || ""}
          onChange={(e) => {
            const val = e.target.value ? Number(e.target.value) : null;
            onChange(activeMin, val);
          }}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <option value="">{isArabic ? "الحد الأقصى" : "Max"}</option>
          {[0, 0.25, 0.5, 0.75, 1].map(pct => {
            const val = min + (max - min) * pct;
            return <option key={pct} value={val}>{format(val)}</option>;
          })}
        </select>
      </div>
    </div>
  );
}

export function FilterChips({ active, onChange, isArabic }) {
  const chips = [];

  const removeArrayItem = (key, value) => {
    onChange(prev => ({
      ...prev,
      [key]: prev[key].filter(item => item !== value)
    }));
  };

  const removeRange = (minKey, maxKey) => {
    onChange(prev => ({
      ...prev,
      [minKey]: null,
      [maxKey]: null
    }));
  };

  ['locations', 'types', 'bedrooms', 'statuses'].forEach(key => {
    if (active[key]) {
      active[key].forEach(val => {
        let label = val;
        if (key === "bedrooms") {
          label = isArabic ? `${val} غرف` : `${val} Beds`;
        }
        chips.push({ label, onRemove: () => removeArrayItem(key, val) });
      });
    }
  });

  if (active.minPrice !== null || active.maxPrice !== null) {
    chips.push({ 
      label: isArabic 
        ? `${active.minPrice ? formatCurrency(active.minPrice, true) : '0'} - ${active.maxPrice ? formatCurrency(active.maxPrice, true) : 'أقصى'}`
        : `${active.minPrice ? formatCurrency(active.minPrice, false) : '0'} - ${active.maxPrice ? formatCurrency(active.maxPrice, false) : 'Max'}`,
      onRemove: () => removeRange('minPrice', 'maxPrice')
    });
  }

  if (active.minArea !== null || active.maxArea !== null) {
    chips.push({ 
      label: isArabic 
        ? `${active.minArea || 0} - ${active.maxArea || 'أقصى'} م²`
        : `${active.minArea || 0} - ${active.maxArea || 'Max'} m²`,
      onRemove: () => removeRange('minArea', 'maxArea')
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-2 mb-8 ${isArabic ? "flex-row-reverse" : ""}`}>
      <AnimatePresence>
        {chips.map((chip, idx) => (
          <motion.div
            key={`${chip.label}-${idx}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-secondary/30 bg-white ${
              isArabic ? "flex-row-reverse font-alexandria text-xs" : "font-montserrat text-[10px] tracking-wide"
            }`}
          >
            <span className="text-brand-dark mt-px">{chip.label}</span>
            <button 
              onClick={chip.onRemove}
              className="text-brand-dark/50 hover:text-brand-secondary transition-colors"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        ))}
        {chips.length > 1 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => onChange({
              locations: [], types: [], bedrooms: [], statuses: [],
              minPrice: null, maxPrice: null, minArea: null, maxArea: null
            })}
            className={`px-3 py-1.5 text-brand-secondary hover:text-brand-dark transition-colors ${
              isArabic ? "font-alexandria text-xs" : "font-montserrat text-[10px] tracking-widest uppercase"
            }`}
          >
            {isArabic ? "مسح الكل" : "Clear All"}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FilterDrawer({ isOpen, onClose, options, active, onChange, isArabic }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ x: isArabic ? "-100%" : "100%" }}
        animate={{ x: 0 }}
        exit={{ x: isArabic ? "-100%" : "100%" }}
        transition={{ type: "tween", duration: 0.4, ease: "easeOut" }}
        className="relative w-full max-w-sm h-full bg-brand-offwhite shadow-2xl flex flex-col z-10"
      >
        <div className={`flex items-center justify-between p-6 border-b border-brand-dark/10 ${isArabic ? "flex-row-reverse" : ""}`}>
          <h2 className={`text-brand-dark ${isArabic ? "text-xl font-medium font-alexandria" : "text-lg font-cormorant font-medium uppercase tracking-widest"}`}>
            {isArabic ? "التصفية" : "Filters"}
          </h2>
          <button onClick={onClose} className="p-2 -m-2 text-brand-dark/60 hover:text-brand-dark">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <FilterSidebar options={options} active={active} onChange={onChange} isArabic={isArabic} />
        </div>

        <div className="p-6 border-t border-brand-dark/10 bg-white">
          <button 
            onClick={onClose}
            className={`w-full py-3 bg-brand-dark text-white transition-colors hover:bg-brand-secondary ${
              isArabic ? "font-alexandria text-sm" : "font-montserrat text-xs tracking-widest uppercase"
            }`}
          >
            {isArabic ? "عرض النتائج" : "Show Results"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
