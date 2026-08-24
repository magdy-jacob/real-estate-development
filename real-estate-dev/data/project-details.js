// =============================================================================
// REAL ESTATE DEVELOPMENT — PROJECT DETAILS DATA
// Shared detailed data for property pages (Amenities, Plans, etc.)
// =============================================================================

export const paymentPlanData = {
  en: {
    title: "Payment Plan",
    description: "A structured, transparent payment milestone plan designed to provide peace of mind from reservation to final handover.",
    milestones: [
      { percentage: "10%", title: "Reservation", description: "Upon booking to secure the unit." },
      { percentage: "30%", title: "Construction", description: "Linked to key construction milestones." },
      { percentage: "60%", title: "Handover", description: "Upon project completion and key handover." },
    ]
  },
  ar: {
    title: "خطة الدفع",
    description: "خطة دفع منظمة وشفافة مصممة لتوفير راحة البال من الحجز وحتى التسليم النهائي.",
    milestones: [
      { percentage: "١٠٪", title: "الحجز", description: "عند الحجز لتأمين الوحدة." },
      { percentage: "٣٠٪", title: "البناء", description: "مرتبطة بمراحل البناء الرئيسية." },
      { percentage: "٦٠٪", title: "التسليم", description: "عند اكتمال المشروع وتسليم المفاتيح." },
    ]
  }
};

export const amenitiesData = {
  en: {
    title: "Signature Amenities",
    items: [
      { name: "Private Pool", description: "Temperature-controlled swimming pool with natural stone decking.", icon: "pool" },
      { name: "Lush Gardens", description: "Landscaped private gardens for calm and seclusion.", icon: "leaf" },
      { name: "Smart Home", integrated: true, description: "Advanced climate and security control systems.", icon: "cpu" },
      { name: "Covered Parking", description: "Secure, shaded parking for up to 2 vehicles.", icon: "car" },
      { name: "24/7 Security", description: "Round-the-clock community security and surveillance.", icon: "shield" },
      { name: "Fitness Lounge", description: "Community gym equipped with state-of-the-art facilities.", icon: "activity" }
    ]
  },
  ar: {
    title: "المرافق المميزة",
    items: [
      { name: "مسبح خاص", description: "مسبح يمكن التحكم بدرجة حرارته مع أرضيات من الحجر الطبيعي.", icon: "pool" },
      { name: "حدائق غناء", description: "حدائق خاصة منسقة للهدوء والعزلة.", icon: "leaf" },
      { name: "منزل ذكي", integrated: true, description: "أنظمة متطورة للتحكم بالمناخ والأمن.", icon: "cpu" },
      { name: "موقف مسقوف", description: "موقف مظلل وآمن يتسع لسيارتين.", icon: "car" },
      { name: "أمن على مدار الساعة", description: "أمن ومراقبة مجتمعية على مدار الساعة.", icon: "shield" },
      { name: "صالة رياضية", description: "صالة ألعاب رياضية مجتمعية مجهزة بأحدث المرافق.", icon: "activity" }
    ]
  }
};

export const floorPlansData = {
  en: {
    title: "Floor Plans",
    description: "Intelligently designed layouts maximizing space, light, and architectural flow.",
    plans: [
      {
        name: "Ground Floor",
        area: "140 m²",
        features: ["Living Area", "Dining", "Kitchen", "Guest Bath", "Garden Access"],
        image: "/images/properties/verdant-residence.jpg" // Placeholder
      },
      {
        name: "First Floor",
        area: "130 m²",
        features: ["Master Suite", "2 Bedrooms", "2 Bathrooms", "Family Lounge"],
        image: "/images/properties/verdant-residence.jpg" // Placeholder
      },
      {
        name: "Roof Level",
        area: "50 m²",
        features: ["Maid's Room", "Laundry", "Roof Terrace"],
        image: "/images/properties/verdant-residence.jpg" // Placeholder
      }
    ]
  },
  ar: {
    title: "المخططات الطابقية",
    description: "مخططات مصممة بذكاء لزيادة المساحة والضوء والانسيابية المعمارية.",
    plans: [
      {
        name: "الطابق الأرضي",
        area: "١٤٠ م²",
        features: ["منطقة معيشة", "طعام", "مطبخ", "حمام ضيوف", "مدخل للحديقة"],
        image: "/images/properties/verdant-residence.jpg" // Placeholder
      },
      {
        name: "الطابق الأول",
        area: "١٣٠ م²",
        features: ["جناح رئيسي", "غرفتا نوم", "حمامان", "صالة عائلية"],
        image: "/images/properties/verdant-residence.jpg" // Placeholder
      },
      {
        name: "طابق السطح",
        area: "٥٠ م²",
        features: ["غرفة خادمة", "غسيل", "تراس السطح"],
        image: "/images/properties/verdant-residence.jpg" // Placeholder
      }
    ]
  }
};

export const masterplanData = {
  en: {
    title: "The Masterplan",
    description: "A meticulously planned community integrating natural landscapes with contemporary residential forms.",
    image: "/images/properties/verdant-residence.jpg" // Placeholder
  },
  ar: {
    title: "المخطط الرئيسي",
    description: "مجتمع مخطط بدقة يدمج المناظر الطبيعية مع الأشكال السكنية المعاصرة.",
    image: "/images/properties/verdant-residence.jpg" // Placeholder
  }
};
