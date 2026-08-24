/**
 * Parses a price string into a number.
 * e.g. "SAR 790,000" -> 790000
 * e.g. "SAR 1.2M" -> 1200000
 * e.g. "SAR 950K" -> 950000
 */
export function parsePrice(priceString) {
  if (!priceString || priceString === "-") return null;
  const normalized = priceString.toString().toUpperCase().replace(/SAR/g, "").replace(/,/g, "").trim();
  
  if (normalized.includes("M")) {
    return parseFloat(normalized.replace("M", "")) * 1000000;
  }
  if (normalized.includes("K")) {
    return parseFloat(normalized.replace("K", "")) * 1000;
  }
  const parsed = parseFloat(normalized);
  return isNaN(parsed) ? null : parsed;
}

/**
 * Parses an area string into a number.
 * e.g. "320 m²" -> 320
 */
export function parseArea(areaString) {
  if (!areaString || areaString === "-") return null;
  const parsed = parseFloat(areaString.toString().replace(/[^\d.]/g, ""));
  return isNaN(parsed) ? null : parsed;
}

/**
 * Extracts all available filter options from the given projects dataset.
 */
export function extractFilterOptions(projects) {
  const options = {
    locationsEn: new Set(),
    locationsAr: new Set(),
    typesEn: new Set(),
    typesAr: new Set(),
    bedrooms: new Set(),
    statusesEn: new Set(),
    statusesAr: new Set(),
    minPrice: Infinity,
    maxPrice: -Infinity,
    minArea: Infinity,
    maxArea: -Infinity,
  };

  projects.forEach((project) => {
    // Location
    if (project.locationEn) options.locationsEn.add(project.locationEn.split(',')[0].trim());
    if (project.locationAr) options.locationsAr.add(project.locationAr.split('،')[0].trim());
    
    // Status
    if (project.statusEn) options.statusesEn.add(project.statusEn);
    if (project.statusAr) options.statusesAr.add(project.statusAr);

    // Project base price (in case there are no units)
    const basePrice = parsePrice(project.startingPrice);
    if (basePrice) {
      options.minPrice = Math.min(options.minPrice, basePrice);
      options.maxPrice = Math.max(options.maxPrice, basePrice);
    }

    // Unit-level metadata
    if (project.units && Array.isArray(project.units)) {
      project.units.forEach((unit) => {
        if (unit.typeEn) options.typesEn.add(unit.typeEn);
        if (unit.typeAr) options.typesAr.add(unit.typeAr);
        
        if (unit.beds) options.bedrooms.add(unit.beds);
        
        const price = parsePrice(unit.priceEn);
        if (price) {
          options.minPrice = Math.min(options.minPrice, price);
          options.maxPrice = Math.max(options.maxPrice, price);
        }

        const area = parseArea(unit.areaEn);
        if (area) {
          options.minArea = Math.min(options.minArea, area);
          options.maxArea = Math.max(options.maxArea, area);
        }
      });
    }
  });

  // Handle cases where no valid numbers were found
  if (options.minPrice === Infinity) { options.minPrice = 0; options.maxPrice = 0; }
  if (options.minArea === Infinity) { options.minArea = 0; options.maxArea = 0; }

  return {
    locationsEn: Array.from(options.locationsEn).sort(),
    locationsAr: Array.from(options.locationsAr).sort(),
    typesEn: Array.from(options.typesEn).sort(),
    typesAr: Array.from(options.typesAr).sort(),
    bedrooms: Array.from(options.bedrooms).sort((a, b) => a - b),
    statusesEn: Array.from(options.statusesEn).sort(),
    statusesAr: Array.from(options.statusesAr).sort(),
    minPrice: options.minPrice,
    maxPrice: options.maxPrice,
    minArea: options.minArea,
    maxArea: options.maxArea,
  };
}

/**
 * Filters the projects based on the active filters.
 */
export function filterProjects(projects, activeFilters, isArabic) {
  return projects.filter((project) => {
    let match = true;

    // 1. Location (OR logic within array)
    if (activeFilters.locations && activeFilters.locations.length > 0) {
      const projLoc = isArabic ? project.locationAr.split('،')[0].trim() : project.locationEn.split(',')[0].trim();
      if (!activeFilters.locations.includes(projLoc)) {
        match = false;
      }
    }

    // 2. Status (OR logic within array)
    if (match && activeFilters.statuses && activeFilters.statuses.length > 0) {
      const projStatus = isArabic ? project.statusAr : project.statusEn;
      if (!activeFilters.statuses.includes(projStatus)) {
        match = false;
      }
    }

    // For Unit-level filters (Type, Bedrooms, Area, Price), a project matches if ANY of its units match ALL active unit filters,
    // OR if the project itself matches (for projects without detailed units).
    if (match && (
      (activeFilters.types && activeFilters.types.length > 0) ||
      (activeFilters.bedrooms && activeFilters.bedrooms.length > 0) ||
      (activeFilters.minPrice !== null && activeFilters.maxPrice !== null) ||
      (activeFilters.minArea !== null && activeFilters.maxArea !== null)
    )) {
      
      if (project.units && project.units.length > 0) {
        // Check if at least one unit satisfies all unit-level filters
        const hasMatchingUnit = project.units.some((unit) => {
          let unitMatch = true;
          
          if (activeFilters.types && activeFilters.types.length > 0) {
            const unitType = isArabic ? unit.typeAr : unit.typeEn;
            if (!activeFilters.types.includes(unitType)) unitMatch = false;
          }

          if (unitMatch && activeFilters.bedrooms && activeFilters.bedrooms.length > 0) {
            if (!activeFilters.bedrooms.includes(unit.beds.toString())) unitMatch = false;
          }

          if (unitMatch && activeFilters.minPrice !== null && activeFilters.maxPrice !== null) {
            const price = parsePrice(unit.priceEn);
            if (price !== null && (price < activeFilters.minPrice || price > activeFilters.maxPrice)) {
              unitMatch = false;
            }
          }

          if (unitMatch && activeFilters.minArea !== null && activeFilters.maxArea !== null) {
            const area = parseArea(unit.areaEn);
            if (area !== null && (area < activeFilters.minArea || area > activeFilters.maxArea)) {
              unitMatch = false;
            }
          }

          return unitMatch;
        });

        if (!hasMatchingUnit) {
          match = false;
        }
      } else {
        // Project has no units, fallback to project-level checks for price
        if (activeFilters.minPrice !== null && activeFilters.maxPrice !== null) {
          const basePrice = parsePrice(project.startingPrice);
          if (basePrice !== null && (basePrice < activeFilters.minPrice || basePrice > activeFilters.maxPrice)) {
            match = false;
          }
        }
        
        // If types/bedrooms/area are filtered but project has no units, exclude it
        if ((activeFilters.types && activeFilters.types.length > 0) || 
            (activeFilters.bedrooms && activeFilters.bedrooms.length > 0) ||
            (activeFilters.minArea !== null && activeFilters.maxArea !== null)) {
          match = false;
        }
      }
    }

    return match;
  });
}
