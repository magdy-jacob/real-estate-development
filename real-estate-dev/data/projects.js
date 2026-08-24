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
    turntable: {
      path: "/videos/property-turntables/frames/verdant-residence/",
      manifest: "/videos/property-turntables/frames/verdant-residence/manifest.json"
    },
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
    turntable: {
      path: "/videos/property-turntables/frames/palm-courtyard/",
      manifest: "/videos/property-turntables/frames/palm-courtyard/manifest.json"
    },
    shortDescriptionEn: "An expansive residence conceived around a private landscaped courtyard.",
    shortDescriptionAr: "منزل فسيح صُمِّم حول فناء خاص مزروع بالنباتات.",
    
    visionEn: "A visionary project located in Jeddah. The Palm Courtyard reimagines traditional courtyard living for the modern era, creating a private oasis in the heart of the coastal city.",
    visionAr: "مشروع رائد يقع في جدة. يعيد فناء النخيل تصور معيشة الفناء التقليدية للعصر الحديث، ليخلق واحة خاصة في قلب المدينة الساحلية.",
    
    architectureEn: "Drawing from vernacular traditions, the architecture utilizes warm beige stone and natural timber screens. The inward-looking design ensures privacy while allowing for expansive glass openings that connect seamlessly to the central courtyard.",
    architectureAr: "تستمد العمارة إلهامها من التقاليد المحلية، حيث تستخدم الحجر البيج الدافئ وشاشات الخشب الطبيعي. يضمن التصميم الموجه للداخل الخصوصية مع السماح بفتحات زجاجية واسعة تتصل بسلاسة بالفناء المركزي.",
    
    experienceEn: "An effortless indoor-outdoor connection defines the experience. Residents enjoy the serenity of their private courtyard, cooled by natural breezes, while surrounded by sophisticated, light-filled interiors.",
    experienceAr: "اتصال سلس بين الداخل والخارج يحدد التجربة. يستمتع المقيمون بهدوء فنائهم الخاص، الذي تبرده النسائم الطبيعية، بينما تحيط بهم مساحات داخلية راقية مليئة بالضوء.",

    architectureConcepts: [
      { id: "form", titleEn: "Form", titleAr: "الشكل", descEn: "Inward-looking layout focusing on a lush central courtyard.", descAr: "تصميم موجه للداخل يركز على فناء مركزي خصب." },
      { id: "light", titleEn: "Light", titleAr: "الضوء", descEn: "Filtered light through wooden screens and direct sunlight in the courtyard.", descAr: "ضوء مصفى عبر الشاشات الخشبية وأشعة شمس مباشرة في الفناء." },
      { id: "material", titleEn: "Material", titleAr: "المواد", descEn: "Warm beige stone and intricately carved natural timber.", descAr: "حجر بيج دافئ وخشب طبيعي منحوت بدقة." },
      { id: "space", titleEn: "Space", titleAr: "المساحة", descEn: "Seamless transitions between interior living areas and open-air spaces.", descAr: "انتقالات سلسة بين مناطق المعيشة الداخلية والمساحات المفتوحة." }
    ],

    architectureImage: "/images/properties/palm-courtyard.jpg",

    gallery: {
      exterior: ["/images/properties/palm-courtyard.jpg"],
      interior: ["/images/property-interior-1.jpg", "/images/property-interior-2.jpg"],
      landscape: ["/images/properties/palm-courtyard.jpg"],
      details: ["/images/property-exterior.jpg"],
      lifestyle: ["/images/properties/palm-interior.jpg"],
      night: ["/images/properties/palm-courtyard.jpg"],
    },

    amenities: [
      { id: "pool", titleEn: "Courtyard Pool", titleAr: "مسبح الفناء", descEn: "Private temperature-controlled pool.", descAr: "مسبح خاص يمكن التحكم بدرجة حرارته.", image: "/images/properties/palm-courtyard.jpg" },
      { id: "lounge", titleEn: "Family Lounge", titleAr: "صالة عائلية", descEn: "Panoramic lounge area.", descAr: "منطقة صالة بانورامية.", image: "/images/properties/palm-interior.jpg" },
      { id: "rooftop", titleEn: "Rooftop Terrace", titleAr: "تراس السطح", descEn: "Private terrace with sea views.", descAr: "تراس خاص بإطلالات على البحر.", image: "/images/property-exterior.jpg" },
    ],

    masterplanImage: "/images/properties/palm-courtyard.jpg",
    masterplanHotspots: [
      { id: "zone-a", x: 40, y: 50, nameEn: "Zone A - Courtyard Villas", nameAr: "المنطقة أ - فلل الفناء", typeEn: "Villa", typeAr: "فيلا", areaEn: "410 m²", areaAr: "٤١٠ م²", priceEn: "SAR 1.45M", priceAr: "١.٤٥ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "zone-b", x: 60, y: 70, nameEn: "Zone B - Shared Amenities", nameAr: "المنطقة ب - مرافق مشتركة", typeEn: "Recreation", typeAr: "ترفيه", areaEn: "-", areaAr: "-", priceEn: "-", priceAr: "-", statusEn: "Built", statusAr: "مكتمل" }
    ],

    floorPlans: [
      { id: "ground", titleEn: "Ground Floor", titleAr: "الطابق الأرضي", areaEn: "220 m²", areaAr: "٢٢٠ م²", beds: 1, baths: 2, parking: 3, image: "/images/properties/palm-courtyard.jpg" },
      { id: "first", titleEn: "First Floor", titleAr: "الطابق الأول", areaEn: "190 m²", areaAr: "١٩٠ م²", beds: 4, baths: 4, parking: 0, image: "/images/property-interior-2.jpg" },
    ],

    units: [
      { id: "C-12", typeEn: "Courtyard Villa", typeAr: "فيلا فناء", areaEn: "410 m²", areaAr: "٤١٠ م²", beds: 5, baths: 6, priceEn: "SAR 1.45M", priceAr: "١.٤٥ مليون ر.س", statusEn: "Reserved", statusAr: "محجوز" },
      { id: "C-14", typeEn: "Courtyard Villa", typeAr: "فيلا فناء", areaEn: "420 m²", areaAr: "٤٢٠ م²", beds: 5, baths: 6, priceEn: "SAR 1.50M", priceAr: "١.٥ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "C-15", typeEn: "Courtyard Villa", typeAr: "فيلا فناء", areaEn: "450 m²", areaAr: "٤٥٠ م²", beds: 5, baths: 6, priceEn: "SAR 1.65M", priceAr: "١.٦٥ مليون ر.س", statusEn: "Sold", statusAr: "مباع" },
    ],

    paymentPlan: [
      { step: 1, percent: "15%", titleEn: "Reservation", titleAr: "الحجز", descEn: "On signing", descAr: "عند التوقيع" },
      { step: 2, percent: "35%", titleEn: "Construction", titleAr: "أثناء البناء", descEn: "During construction", descAr: "خلال البناء" },
      { step: 3, percent: "50%", titleEn: "Handover", titleAr: "عند التسليم", descEn: "Upon completion", descAr: "عند الانتهاء" }
    ],

    location: {
      mapImage: "/images/property-exterior.jpg",
      districtsEn: ["Ash Shati", "Red Sea Mall", "Jeddah Corniche"],
      districtsAr: ["حي الشاطئ", "رد سي مول", "كورنيش جدة"],
      distances: [
        { timeEn: "5 min", timeAr: "٥ دقائق", destEn: "Jeddah Corniche", destAr: "كورنيش جدة" },
        { timeEn: "25 min", timeAr: "٢٥ دقيقة", destEn: "King Abdulaziz Int. Airport", destAr: "مطار الملك عبدالعزيز الدولي" }
      ]
    }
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
    turntable: {
      path: "/videos/property-turntables/frames/wadi-residence/",
      manifest: "/videos/property-turntables/frames/wadi-residence/manifest.json"
    },
    shortDescriptionEn: "A considered family home set against the natural landscape of south Riyadh.",
    shortDescriptionAr: "منزل عائلي متأنٍّ يقع في أحضان الطبيعة جنوب الرياض.",
    
    visionEn: "Redefining natural luxury. The Wadi Residence is designed to harmonize with the unique topography of south Riyadh, offering a tranquil lifestyle deeply rooted in its surroundings.",
    visionAr: "إعادة تعريف الفخامة الطبيعية. تم تصميم منزل الوادي ليتناغم مع التضاريس الفريدة لجنوب الرياض، ليقدم أسلوب حياة هادئ متجذر بعمق في محيطه.",
    
    architectureEn: "The architecture uses the site's natural slope as a design driver. Terraced levels cascade gently into the landscape, combining rugged local stone with refined timber elements for a look that is both grounded and elegant.",
    architectureAr: "تستخدم العمارة الانحدار الطبيعي للموقع كمحرك للتصميم. تتدرج المستويات بلطف نحو المناظر الطبيعية، وتجمع بين الحجر المحلي الخشن وعناصر الخشب المصقولة لمظهر متجذر وأنيق في آن واحد.",
    
    experienceEn: "A life of serene elevation. The multi-level design creates unique vantage points and varied outdoor spaces, allowing residents to enjoy the natural beauty of the wadi from the comfort of a highly sophisticated home.",
    experienceAr: "حياة من الرقي الهادئ. يخلق التصميم متعدد المستويات نقاط مشاهدة فريدة ومساحات خارجية متنوعة، مما يتيح للمقيمين الاستمتاع بالجمال الطبيعي للوادي من راحة منزل متطور للغاية.",

    architectureConcepts: [
      { id: "form", titleEn: "Form", titleAr: "الشكل", descEn: "Terraced design adapting to the natural slope of the wadi landscape.", descAr: "تصميم متدرج يتكيف مع الانحدار الطبيعي لمناظر الوادي." },
      { id: "light", titleEn: "Light", titleAr: "الضوء", descEn: "Strategically placed windows capture morning light while shielding from harsh sun.", descAr: "نوافذ موضوعة استراتيجياً لالتقاط ضوء الصباح مع الحماية من شمس الظهيرة." },
      { id: "material", titleEn: "Material", titleAr: "المواد", descEn: "Rugged local stone juxtaposed with refined timber elements.", descAr: "حجر محلي خشن متجاور مع عناصر خشبية مصقولة." },
      { id: "space", titleEn: "Space", titleAr: "المساحة", descEn: "Multi-level living spaces that follow the terrain.", descAr: "مساحات معيشة متعددة المستويات تتبع التضاريس." }
    ],

    architectureImage: "/images/properties/wadi-residence.jpg",

    gallery: {
      exterior: ["/images/properties/wadi-residence.jpg"],
      interior: ["/images/property-interior-1.jpg", "/images/properties/wadi-interior.jpg"],
      landscape: ["/images/property-exterior.jpg"],
      details: ["/images/property-interior-2.jpg"],
      lifestyle: ["/images/properties/wadi-interior.jpg"],
      night: ["/images/properties/wadi-residence.jpg"],
    },

    amenities: [
      { id: "gym", titleEn: "Wellness Center", titleAr: "مركز عافية", descEn: "Fully equipped gym and spa.", descAr: "صالة ألعاب رياضية وسبا مجهزة بالكامل.", image: "/images/property-interior-1.jpg" },
      { id: "cinema", titleEn: "Home Theater", titleAr: "مسرح منزلي", descEn: "Private cinema room.", descAr: "غرفة سينما خاصة.", image: "/images/property-interior-2.jpg" },
      { id: "library", titleEn: "Library", titleAr: "مكتبة", descEn: "Quiet study and reading room.", descAr: "غرفة دراسة وقراءة هادئة.", image: "/images/properties/wadi-interior.jpg" },
    ],

    masterplanImage: "/images/properties/wadi-residence.jpg",
    masterplanHotspots: [
      { id: "zone-a", x: 50, y: 50, nameEn: "Zone A - Valley Villas", nameAr: "المنطقة أ - فلل الوادي", typeEn: "Villa", typeAr: "فيلا", areaEn: "365 m²", areaAr: "٣٦٥ م²", priceEn: "SAR 1.28M", priceAr: "١.٢٨ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "zone-b", x: 20, y: 80, nameEn: "Zone B - Green Spaces", nameAr: "المنطقة ب - مساحات خضراء", typeEn: "Park", typeAr: "حديقة", areaEn: "-", areaAr: "-", priceEn: "-", priceAr: "-", statusEn: "Built", statusAr: "مكتمل" }
    ],

    floorPlans: [
      { id: "ground", titleEn: "Ground Floor", titleAr: "الطابق الأرضي", areaEn: "170 m²", areaAr: "١٧٠ م²", beds: 1, baths: 2, parking: 2, image: "/images/properties/wadi-residence.jpg" },
      { id: "first", titleEn: "First Floor", titleAr: "الطابق الأول", areaEn: "140 m²", areaAr: "١٤٠ م²", beds: 3, baths: 3, parking: 0, image: "/images/properties/wadi-interior.jpg" },
      { id: "basement", titleEn: "Basement / Wellness", titleAr: "القبو / العافية", areaEn: "55 m²", areaAr: "٥٥ م²", beds: 0, baths: 1, parking: 0, image: "/images/property-interior-1.jpg" },
    ],

    units: [
      { id: "W-7", typeEn: "Valley Villa", typeAr: "فيلا وادي", areaEn: "365 m²", areaAr: "٣٦٥ م²", beds: 4, baths: 5, priceEn: "SAR 1.28M", priceAr: "١.٢٨ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "W-8", typeEn: "Valley Villa", typeAr: "فيلا وادي", areaEn: "370 m²", areaAr: "٣٧٠ م²", beds: 4, baths: 5, priceEn: "SAR 1.30M", priceAr: "١.٣ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "W-9", typeEn: "Valley Villa", typeAr: "فيلا وادي", areaEn: "390 m²", areaAr: "٣٩٠ م²", beds: 5, baths: 6, priceEn: "SAR 1.45M", priceAr: "١.٤٥ مليون ر.س", statusEn: "Sold", statusAr: "مباع" },
    ],

    paymentPlan: [
      { step: 1, percent: "10%", titleEn: "Reservation", titleAr: "الحجز", descEn: "On signing", descAr: "عند التوقيع" },
      { step: 2, percent: "40%", titleEn: "Construction", titleAr: "أثناء البناء", descEn: "During construction", descAr: "خلال البناء" },
      { step: 3, percent: "50%", titleEn: "Handover", titleAr: "عند التسليم", descEn: "Upon completion", descAr: "عند الانتهاء" }
    ],

    location: {
      mapImage: "/images/properties/wadi-residence.jpg",
      districtsEn: ["Hanifa Valley", "Diriyah Gate", "Diplomatic Quarter"],
      districtsAr: ["وادي حنيفة", "بوابة الدرعية", "حي السفارات"],
      distances: [
        { timeEn: "2 min", timeAr: "دقيقتان", destEn: "Wadi Hanifa Park", destAr: "متنزه وادي حنيفة" },
        { timeEn: "15 min", timeAr: "١٥ دقيقة", destEn: "Diriyah Gate", destAr: "بوابة الدرعية" }
      ]
    }
  }
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
