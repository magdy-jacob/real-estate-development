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
    en: "© 2026 Real Estate Development. All rights reserved.",
    ar: "© 2026 تطوير عقاري. جميع الحقوق محفوظة.",
  },
};

// =============================================================================
// NAVIGATION
// =============================================================================

export const navLinks = [
  { href: "/",       labelEn: "Home",    labelAr: "الرئيسية"   },
  { href: "/about",  labelEn: "About",   labelAr: "من نحن"     },
  { href: "/contact",labelEn: "Contact", labelAr: "تواصل معنا" },
];

// =============================================================================
// CONSTRUCTION STAGES
// Adjust start/end values (0–1) after visual testing against the video.
// =============================================================================

export const constructionStages = [
  {
    id: "foundation",
    start: 0,    end: 0.18,
    labelEn: "THE FOUNDATION",
    labelAr: "الأساس",
    descEn:  "Where every vision begins.",
    descAr:  "من هنا تبدأ كل رؤية.",
  },
  {
    id: "structure",
    start: 0.18, end: 0.38,
    labelEn: "THE STRUCTURE",
    labelAr: "الهيكل",
    descEn:  "Built with precision.",
    descAr:  "يُشيَّد بدقة متناهية.",
  },
  {
    id: "form",
    start: 0.38, end: 0.62,
    labelEn: "THE FORM",
    labelAr: "التكوين",
    descEn:  "Architecture takes shape.",
    descAr:  "حيث تتشكّل العمارة وتأخذ هيئتها.",
  },
  {
    id: "detail",
    start: 0.62, end: 0.84,
    labelEn: "THE DETAIL",
    labelAr: "التفاصيل",
    descEn:  "Every element has a purpose.",
    descAr:  "كل عنصر يحمل غايته.",
  },
  {
    id: "finish",
    start: 0.84, end: 1,
    labelEn: "THE FINISH",
    labelAr: "اللمسة الأخيرة",
    descEn:  "A place becomes home.",
    descAr:  "حين يصبح المكان بيتًا.",
  },
];

// =============================================================================
// HERO SECTION
// =============================================================================

export const heroContent = {
  headline: {
    en: "Real Estate Development",
    ar: "تطوير عقاري",
  },
  subheadline: {
    en: "We build spaces designed for the way life should feel.",
    ar: "نطوّر مساحات صُمِّمت لتمنح الحياة معناها الأعمق.",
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

// =============================================================================
// NUMBERS SECTION
// =============================================================================

export const companyNumbers = [
  {
    prefix:   "01",
    prefixAr: "٠١",
    labelEn:  "Signature Project",
    labelAr:  "مشروع متميز",
  },
  {
    prefix:   "24+",
    prefixAr: "٢٤+",
    labelEn:  "Residences Delivered",
    labelAr:  "وحدة سكنية مسلَّمة",
  },
  {
    prefix:   "06",
    prefixAr: "٠٦",
    labelEn:  "Years of Development",
    labelAr:  "سنوات من التطوير",
  },
  {
    prefix:   "$200K+",
    prefixAr: "٢٠٠K+",
    labelEn:  "Average Property Value",
    labelAr:  "متوسط قيمة العقار",
  },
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
    en: "Get in Touch",
    ar: "تواصل معنا",
  },
  headline: {
    en: "Let's build what comes next.",
    ar: "لنصنع معًا ما هو قادم.",
  },
  subtext: {
    en: "Reach out to discuss your future home or investment.",
    ar: "تواصل معنا للحديث عن منزلك المستقبلي أو فرصتك الاستثمارية.",
  },
  fields: {
    name:    { en: "Name",    ar: "الاسم"               },
    phone:   { en: "Phone",   ar: "رقم الهاتف"          },
    email:   { en: "Email",   ar: "البريد الإلكتروني"   },
    message: { en: "Message", ar: "رسالتك"              },
    submit:  { en: "Send Inquiry", ar: "إرسال الطلب"   },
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
