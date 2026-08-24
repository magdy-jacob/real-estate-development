// =============================================================================
// REAL ESTATE DEVELOPMENT — CONTENT DATA
// All bilingual content, company info, and configurable stage ranges live here.
// =============================================================================

export const siteConfig = {
  companyName: {
    en: "Real Estate Development",
    ar: "تطوير عقاري",
  },
  tagline: {
    en: "We build spaces designed for the way life should feel.",
    ar: "نطوّر مساحات صُمِّمت لتمنح الحياة معناها الأعمق.",
  },
  email: "hello@realestatedevelopment.com",
  location: {
    en: "Riyadh, Saudi Arabia",
    ar: "الرياض، المملكة العربية السعودية",
  },
  whatsapp: "+966500000000",
  socialLinks: {
    instagram: "#",
    facebook:  "#",
    snapchat:  "#",
  },
  copyright: {
    en: "© 2026 Maged jacob. All rights reserved.",
    ar: "© 2026 مجدي يعقوب جميع الحقوق محفوظة.",
  },
};

// =============================================================================
// NAVIGATION
// =============================================================================

export const navLinks = [
  { href: "/",             labelEn: "Home",         labelAr: "الرئيسية"   },
  { href: "/developments",labelEn: "Developments", labelAr: "المشاريع"     },
  { href: "/about",        labelEn: "About",        labelAr: "من نحن"     },
  { href: "/contact",      labelEn: "Contact",      labelAr: "تواصل معنا" },
];

// =============================================================================
// CONSTRUCTION STAGES
// Adjust start/end values (0–1) after visual testing against the video.
// =============================================================================

export const constructionStages = [
  {
    id: "land",
    start: 0,    end: 0.15,
    labelEn: "LAND",
    labelAr: "الأرض",
    descEn:  "Vision.",
    descAr:  "الرؤية.",
  },
  {
    id: "foundation",
    start: 0.15, end: 0.30,
    labelEn: "FOUNDATION",
    labelAr: "الأساس",
    descEn:  "Precision.",
    descAr:  "الدقة.",
  },
  {
    id: "structure",
    start: 0.30, end: 0.50,
    labelEn: "STRUCTURE",
    labelAr: "الهيكل",
    descEn:  "Strength.",
    descAr:  "القوة.",
  },
  {
    id: "architecture",
    start: 0.50, end: 0.70,
    labelEn: "ARCHITECTURE",
    labelAr: "العمارة",
    descEn:  "Identity.",
    descAr:  "الهوية.",
  },
  {
    id: "landscape",
    start: 0.70, end: 0.85,
    labelEn: "LANDSCAPE",
    labelAr: "المناظر الطبيعية",
    descEn:  "Life.",
    descAr:  "الحياة.",
  },
  {
    id: "reveal",
    start: 0.85, end: 1,
    labelEn: "FINAL REVEAL",
    labelAr: "المشهد الأخير",
    descEn:  "Legacy.",
    descAr:  "الإرث.",
  },
];

// =============================================================================
// HERO SECTION
// =============================================================================

export const heroContent = {
  headline: {
    en: "BUILDING THE NEXT GENERATION OF RIYADH",
    ar: "نبني الجيل القادم من الرياض",
  },
  subheadline: {
    en: "Thoughtfully designed residences where architecture, nature and modern living come together.",
    ar: "مساكن مصممة بعناية حيث تتلاقى العمارة والطبيعة والحياة العصرية.",
  },
  cta: {
    en: "Book a Visit",
    ar: "احجز زيارتك",
  },
  scrollPrompt: {
    en: "Scroll to build",
    ar: "اسحب للبناء",
  },
};

// =============================================================================
// ABOUT SECTION
// =============================================================================

export const aboutContent = {
  eyebrow: { en: "Who We Are", ar: "من نحن" },
  headline: {
    en: "Built with intention.\nDesigned for what comes next.",
    ar: "نُطوّر بعناية.\nونصمّم لما هو قادم.",
  },
  body: {
    en: "Real Estate Development is a forward-thinking residential developer rooted in Riyadh, Saudi Arabia. We combine architectural thinking, disciplined planning, and premium materials to deliver homes that hold long-term value.\n\nWe don't simply sell properties. We imagine, develop, build, and deliver — with commitment to every detail that shapes how people live.",
    ar: "تطوير عقاري شركة تطوير سكني رائدة مقرها الرياض، المملكة العربية السعودية. نجمع بين العقل المعماري والتخطيط المنضبط والمواد الرفيعة لتقديم منازل ذات قيمة طويلة الأمد.\n\nنحن لا نبيع العقارات فحسب — نحن نتخيّل ونطوّر ونبني ونسلِّم، بالتزام تام بكل تفصيل يُشكِّل أسلوب الحياة.",
  },
  pillars: [
    {
      icon: "◈",
      titleEn: "Architectural Thinking",
      titleAr: "التفكير المعماري",
      descEn:  "Every design decision is purposeful.",
      descAr:  "كل قرار تصميمي يخدم غاية واضحة.",
    },
    {
      icon: "◇",
      titleEn: "Premium Materials",
      titleAr: "مواد رفيعة",
      descEn:  "Quality that outlasts trends.",
      descAr:  "جودة تتجاوز الموضة وتصمد عبر الزمن.",
    },
    {
      icon: "○",
      titleEn: "Long-Term Value",
      titleAr: "قيمة طويلة الأمد",
      descEn:  "Homes built to appreciate.",
      descAr:  "منازل مصمّمة لتزداد قيمةً مع الوقت.",
    },
  ],
};

export const aboutStory = {
  videoFrames: "/videos/about-frames/",
  manifest: "/videos/about-frames/manifest.json",
  stages: [
    {
      key: "imagine",
      titleEn: "WE IMAGINE.",
      titleAr: "نحن نتخيل",
      textEn: "Every development begins with a point of view.",
      textAr: "كل مشروع يبدأ برؤية واضحة."
    },
    {
      key: "understand",
      titleEn: "WE UNDERSTAND.",
      titleAr: "نحن نفهم",
      textEn: "We study the land, light, context and the way people live.",
      textAr: "ندرس الأرض، الضوء، السياق وطريقة عيش الناس."
    },
    {
      key: "develop",
      titleEn: "WE DEVELOP.",
      titleAr: "نحن نطوّر",
      textEn: "Ideas become structure, proportion and place.",
      textAr: "الأفكار تتحول إلى هيكل، نسب ومكان."
    },
    {
      key: "craft",
      titleEn: "WE CRAFT.",
      titleAr: "نحن نصنع",
      textEn: "Every material has a purpose.",
      textAr: "كل مادة لها غرض."
    },
    {
      key: "complete",
      titleEn: "WE COMPLETE.",
      titleAr: "نحن نُكمل",
      textEn: "Architecture becomes life when it meets nature.",
      textAr: "العمارة تدب فيها الحياة عندما تلتقي بالطبيعة."
    },
    {
      key: "deliver",
      titleEn: "WE DELIVER.",
      titleAr: "نحن نُسلّم",
      textEn: "Spaces designed for the years ahead.",
      textAr: "مساحات صُممت للسنوات القادمة."
    }
  ]
};

// =============================================================================
// NUMBERS SECTION
// =============================================================================

export const companyNumbers = [
  { prefix: "01", prefixAr: "٠١", labelEn: "Signature Development", labelAr: "مشروع مميز" },
  { prefix: "24+", prefixAr: "+٢٤", labelEn: "Residences", labelAr: "وحدة سكنية" },
  { prefix: "06", prefixAr: "٠٦", labelEn: "Years of Development", labelAr: "سنوات من التطوير" },
  { prefix: "30M+", prefixAr: "٣٠ مليون", labelEn: "Development Value", labelAr: "قيمة التطوير" },
];

// =============================================================================
// FEATURED PROJECT SECTION
// =============================================================================

export const featuredProject = {
  titleEn:       "The Verdant Residence",
  titleAr:       "مقر فيردانت",
  locationEn:    "Riyadh, Saudi Arabia",
  locationAr:    "الرياض، المملكة العربية السعودية",
  typeEn:        "Contemporary Residential Villa",
  typeAr:        "فيلا سكنية معاصرة",
  bedrooms:      4,
  bedroomsAr:    "٤",
  area:          "320 m²",
  areaAr:        "٣٢٠ م²",
  price:         "SAR 790,000",
  priceAr:       "٧٩٠٬٠٠٠ ر.س",
  slug:          "the-verdant-residence",
  descriptionEn: "A singular residential composition set within a quiet corner of north Riyadh. The Verdant Residence balances contemporary form with warm materiality — travertine, warm timber, and a lush private garden.",
  descriptionAr: "تكوين سكني فريد في ركن هادئ من شمال الرياض. يوازن مقر فيردانت بين الشكل المعاصر والمواد الدافئة — الترافرتين والخشب الطبيعي وحديقة خاصة خضراء.",
  ctaEn:         "Explore Project",
  ctaAr:         "استكشف المشروع",
  image:         "/images/properties/verdant-residence.jpg",
};

// =============================================================================
// CONTACT SECTION
// =============================================================================

export const contactContent = {
  eyebrow: {
    en: "Private Viewing",
    ar: "عرض خاص",
  },
  headline: {
    en: "Experience the next chapter of living.",
    ar: "اختبر الفصل التالي من المعيشة.",
  },
  subtext: {
    en: "Request a project brochure or book a private viewing of our model residences.",
    ar: "اطلب الكتيب التعريفي للمشروع أو احجز موعداً خاصاً لزيارة النماذج السكنية.",
  },
  fields: {
    name:    { en: "Name",    ar: "الاسم"               },
    phone:   { en: "Phone",   ar: "رقم الهاتف"          },
    email:   { en: "Email",   ar: "البريد الإلكتروني"   },
    message: { en: "Message", ar: "رسالتك"              },
    submit:  { en: "Submit Request", ar: "إرسال الطلب"   },
  },
  successMessage: {
    en: "Thank you. We'll be in touch shortly.",
    ar: "شكرًا لتواصلك. سنعود إليك قريبًا.",
  },
};

// =============================================================================
// ABOUT PAGE (extended)
// =============================================================================

export const aboutPageContent = {
  hero: {
    eyebrowEn: "Our Story",
    eyebrowAr: "قصتنا",
    headlineEn: "A developer with\na point of view.",
    headlineAr: "مطوّر يمتلك\nرؤية واضحة.",
  },
  process: {
    headlineEn: "How we work.",
    headlineAr: "كيف نعمل.",
    steps: [
      {
        number: "01",
        titleEn: "Imagine",      titleAr: "التخيّل",
        descEn:  "We begin with land, context, and vision — asking what this place deserves to become.",
        descAr:  "نبدأ بالأرض والسياق والرؤية، نتساءل: ما الذي يستحق هذا المكان أن يصير إليه؟",
      },
      {
        number: "02",
        titleEn: "Develop",     titleAr: "التطوير",
        descEn:  "Meticulous planning, engineering, and coordination transform vision into structure.",
        descAr:  "التخطيط الدقيق والهندسة والتنسيق المحكم تحوّل الرؤية إلى هيكل حقيقي.",
      },
      {
        number: "03",
        titleEn: "Build",       titleAr: "البناء",
        descEn:  "We build with our own teams, maintaining control over every detail and material.",
        descAr:  "نبني بفرقنا الخاصة، محتفظين بالإشراف الكامل على كل تفصيل وكل مادة.",
      },
      {
        number: "04",
        titleEn: "Deliver",     titleAr: "التسليم",
        descEn:  "Every home is handed over with the same care it was conceived with.",
        descAr:  "كل منزل يُسلَّم بالعناية ذاتها التي انطلق بها التصوير الأول.",
      },
    ],
  },
};
