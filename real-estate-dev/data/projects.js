// =============================================================================
// REAL ESTATE DEVELOPMENT — PROJECTS DATA
// Developer-level project narratives. Differentiated from individual unit properties.
// =============================================================================

export const projects = [
  {
    slug: "the-verdant-residence",
    
    // Core details
    nameEn: "The Verdant Residence",
    nameAr: "مقر فيردانت",
    locationEn: "Riyadh, Saudi Arabia",
    locationAr: "الرياض، المملكة العربية السعودية",
    typeEn: "Contemporary Residential Villa / Residential Development",
    typeAr: "فيلا سكنية معاصرة / تطوير سكني",
    startingPrice: "SAR 790,000",
    startingPriceAr: "٧٩٠٬٠٠٠ ر.س",
    statusEn: "Now Selling",
    statusAr: "متاح للبيع",
    heroImage: "/images/projects/verdant-residence/hero.jpg",
    shortDescriptionEn: "A singular residential composition set within a quiet corner of north Riyadh.",
    shortDescriptionAr: "تكوين سكني فريد يقع في ركن هادئ من شمال الرياض.",

    // Story
    visionEn: "A singular residential composition set within a quiet corner of north Riyadh. The Verdant Residence balances contemporary form with warm materiality, creating a sanctuary that feels deeply connected to its environment yet entirely private.",
    visionAr: "تكوين سكني فريد يقع في ركن هادئ من شمال الرياض. يوازن مقر فيردانت بين الشكل المعاصر والمواد الدافئة، ليخلق ملاذاً يشعرك بارتباط عميق ببيئته مع الحفاظ على الخصوصية التامة.",
    
    architectureEn: "Designed with a profound respect for light and volume. The architecture relies on clean, geometric lines softened by natural stone, warm timber, and integrated greenery. Every space is oriented to maximize natural illumination while protecting interior privacy.",
    architectureAr: "صُمم باحترام عميق للضوء والحجم. تعتمد العمارة على خطوط هندسية نظيفة تلطفها الأحجار الطبيعية والخشب الدافئ والمساحات الخضراء المدمجة. تم توجيه كل مساحة لزيادة الإضاءة الطبيعية مع حماية الخصوصية الداخلية.",
    
    experienceEn: "Living here is a quiet revelation. It is an experience of effortless luxury where meticulous craftsmanship meets modern ease. From the private garden terraces to the smart climate infrastructure, every detail is engineered for the way you live.",
    experienceAr: "العيش هنا هو اكتشاف هادئ. إنها تجربة من الفخامة العفوية حيث تلتقي الحرفية الدقيقة بالراحة الحديثة. من شرفات الحدائق الخاصة إلى البنية التحتية الذكية للمناخ، تم هندسة كل تفصيل ليتناسب مع طريقة عيشك.",

    architectureConcepts: [
      { id: "form", titleEn: "Form", titleAr: "الشكل", descEn: "Clean, geometric lines define the visual presence.", descAr: "خطوط هندسية نظيفة تحدد الحضور البصري." },
      { id: "light", titleEn: "Light", titleAr: "الضوء", descEn: "Oriented to capture and diffuse natural illumination.", descAr: "موجه لالتقاط ونشر الإضاءة الطبيعية." },
      { id: "material", titleEn: "Material", titleAr: "المواد", descEn: "A tactile palette of natural stone and warm timber.", descAr: "لوحة ملموسة من الحجر الطبيعي والخشب الدافئ." },
      { id: "space", titleEn: "Space", titleAr: "المساحة", descEn: "Volumes designed for calm, connected living.", descAr: "أحجام مصممة لحياة هادئة ومتصلة." }
    ],

    architectureImage: "/images/projects/verdant-residence/architecture.jpg",

    // Gallery (Categorized)
    gallery: {
      exterior: ["/images/projects/verdant-residence/gallery-exterior-1.jpg"],
      interior: ["/images/projects/verdant-residence/gallery-interior-1.jpg", "/images/projects/verdant-residence/gallery-interior-2.jpg"],
      landscape: ["/images/projects/verdant-residence/gallery-landscape-1.jpg"],
      details: ["/images/projects/verdant-residence/gallery-details-1.jpg"],
      lifestyle: ["/images/projects/verdant-residence/gallery-interior-2.jpg"],
      night: ["/images/projects/verdant-residence/gallery-night-1.jpg"],
    },

    // Amenities
    amenities: [
      { id: "pool", titleEn: "Swimming Pool", titleAr: "مسبح", descEn: "Private temperature-controlled pools.", descAr: "مسابح خاصة يمكن التحكم بدرجة حرارتها.", image: "/images/projects/verdant-residence/amenity-pool.jpg" },
      { id: "clubhouse", titleEn: "Clubhouse", titleAr: "نادي", descEn: "Exclusive resident clubhouse.", descAr: "نادي حصري للمقيمين.", image: "/images/projects/verdant-residence/amenity-clubhouse.jpg" },
      { id: "gardens", titleEn: "Landscaped Gardens", titleAr: "حدائق منسقة", descEn: "Lush greenery throughout the property.", descAr: "مساحات خضراء وفيرة في جميع أنحاء العقار.", image: "/images/projects/verdant-residence/amenity-gardens.jpg" },
      { id: "fitness", titleEn: "Fitness Area", titleAr: "منطقة لياقة", descEn: "State-of-the-art gym facilities.", descAr: "مرافق رياضية حديثة.", image: "/images/projects/verdant-residence/amenity-fitness.jpg" },
      { id: "lounge", titleEn: "Lounge", titleAr: "صالة", descEn: "Relaxing resident lounge.", descAr: "صالة استرخاء للمقيمين.", image: "/images/projects/verdant-residence/amenity-lounge.jpg" },
      { id: "security", titleEn: "Security", titleAr: "أمن", descEn: "24/7 advanced security.", descAr: "أمن متقدم على مدار الساعة.", image: "/images/projects/verdant-residence/amenity-security.jpg" },
    ],

    // Masterplan (Demo Data)
    masterplanImage: "/images/projects/verdant-residence/masterplan.jpg",
    masterplanHotspots: [
      { id: "zone-a", x: 30, y: 40, nameEn: "Zone A - Villas", nameAr: "المنطقة أ - فلل", typeEn: "Villa", typeAr: "فيلا", areaEn: "320 m²", areaAr: "٣٢٠ م²", priceEn: "SAR 1.2M", priceAr: "١.٢ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "zone-b", x: 70, y: 60, nameEn: "Zone B - Amenities", nameAr: "المنطقة ب - مرافق", typeEn: "Clubhouse", typeAr: "نادي", areaEn: "-", areaAr: "-", priceEn: "-", priceAr: "-", statusEn: "Built", statusAr: "مكتمل" }
    ],

    // Floor Plans (Demo Data)
    floorPlans: [
      { id: "ground", titleEn: "Ground Floor", titleAr: "الطابق الأرضي", areaEn: "150 m²", areaAr: "١٥٠ م²", beds: 1, baths: 2, parking: 2, image: "/images/projects/verdant-residence/floorplan-ground.jpg" },
      { id: "first", titleEn: "First Floor", titleAr: "الطابق الأول", areaEn: "170 m²", areaAr: "١٧٠ م²", beds: 3, baths: 3, parking: 0, image: "/images/projects/verdant-residence/floorplan-first.jpg" },
    ],

    // Units Demo Data
    units: [
      { id: "V-01", typeEn: "Villa", typeAr: "فيلا", areaEn: "320 m²", areaAr: "٣٢٠ م²", beds: 4, baths: 4, priceEn: "SAR 1.2M", priceAr: "١.٢ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "V-02", typeEn: "Villa", typeAr: "فيلا", areaEn: "340 m²", areaAr: "٣٤٠ م²", beds: 4, baths: 4, priceEn: "SAR 1.4M", priceAr: "١.٤ مليون ر.س", statusEn: "Reserved", statusAr: "محجوز" },
      { id: "V-03", typeEn: "Villa", typeAr: "فيلا", areaEn: "400 m²", areaAr: "٤٠٠ م²", beds: 5, baths: 5, priceEn: "SAR 1.8M", priceAr: "١.٨ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "P-01", typeEn: "Penthouse", typeAr: "بنتهاوس", areaEn: "280 m²", areaAr: "٢٨٠ م²", beds: 3, baths: 3, priceEn: "SAR 950K", priceAr: "٩٥٠ ألف ر.س", statusEn: "Sold", statusAr: "مباع" },
    ],

    // Payment Plan
    paymentPlan: [
      { step: 1, percent: "10%", titleEn: "Reservation", titleAr: "الحجز", descEn: "Upon signing", descAr: "عند التوقيع" },
      { step: 2, percent: "30%", titleEn: "Construction", titleAr: "الإنشاء", descEn: "During building phase", descAr: "خلال مرحلة البناء" },
      { step: 3, percent: "60%", titleEn: "Handover", titleAr: "التسليم", descEn: "On completion", descAr: "عند الاكتمال" }
    ],

    // Location
    location: {
      mapImage: "/images/projects/verdant-residence/location-map.jpg",
      districtsEn: ["KAFD", "King Khalid International Airport", "Diplomatic Quarter"],
      districtsAr: ["مركز الملك عبدالله المالي", "مطار الملك خالد الدولي", "حي السفارات"],
      distances: [
        { timeEn: "15 min", timeAr: "١٥ دقيقة", destEn: "KAFD", destAr: "مركز الملك عبدالله المالي" },
        { timeEn: "20 min", timeAr: "٢٠ دقيقة", destEn: "King Khalid International Airport", destAr: "مطار الملك خالد الدولي" }
      ]
    }
  },
  {
    slug: "the-palm-courtyard",
    nameEn: "The Palm Courtyard",
    nameAr: "فناء النخيل",
    locationEn: "Jeddah, Saudi Arabia",
    locationAr: "جدة، المملكة العربية السعودية",
    typeEn: "Exclusive Villa Collection",
    typeAr: "مجموعة فلل حصرية",
    startingPrice: "SAR 1,200,000",
    startingPriceAr: "١٬٢٠٠٬٠٠٠ ر.س",
    statusEn: "Under Construction",
    statusAr: "قيد الإنشاء",
    heroImage: "/images/properties/palm-courtyard.jpg",
    shortDescriptionEn: "An expansive residence conceived around a private landscaped courtyard.",
    shortDescriptionAr: "منزل فسيح صُمِّم حول فناء خاص مزروع بالنباتات.",
    visionEn: "A visionary project located in Jeddah...",
    visionAr: "مشروع رائد يقع في جدة...",
    gallery: { exterior: ["/images/properties/palm-courtyard.jpg"] },
    units: []
  },
  {
    slug: "the-wadi-residence",
    nameEn: "The Wadi Residence",
    nameAr: "منزل الوادي",
    locationEn: "Riyadh, Saudi Arabia",
    locationAr: "الرياض، المملكة العربية السعودية",
    typeEn: "Modern Family Villa",
    typeAr: "فيلا عائلية حديثة",
    startingPrice: "SAR 1,280,000",
    startingPriceAr: "١٬٢٨٠٬٠٠٠ ر.س",
    statusEn: "Planning Phase",
    statusAr: "قيد التخطيط",
    heroImage: "/images/properties/wadi-residence.jpg",
    shortDescriptionEn: "A considered family home set against the natural landscape of south Riyadh.",
    shortDescriptionAr: "منزل عائلي متأنٍّ يقع في أحضان الطبيعة جنوب الرياض.",
    visionEn: "Redefining natural luxury...",
    visionAr: "إعادة تعريف الفخامة الطبيعية...",
    gallery: { exterior: ["/images/properties/wadi-residence.jpg"] },
    units: []
  }
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
