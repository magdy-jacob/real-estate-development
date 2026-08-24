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
    typeEn: "Contemporary Residential Community",
    typeAr: "مجتمع سكني معاصر",
    startingPrice: "SAR 790,000",
    startingPriceAr: "٧٩٠٬٠٠٠ ر.س",
    statusEn: "Now Selling",
    statusAr: "متاح للبيع",
    heroImage: "/images/properties/verdant-residence.jpg", // Placeholder

    // Story
    visionEn: "A singular residential composition set within a quiet corner of north Riyadh. The Verdant Residence balances contemporary form with warm materiality, creating a sanctuary that feels deeply connected to its environment yet entirely private.",
    visionAr: "تكوين سكني فريد يقع في ركن هادئ من شمال الرياض. يوازن مقر فيردانت بين الشكل المعاصر والمواد الدافئة، ليخلق ملاذاً يشعرك بارتباط عميق ببيئته مع الحفاظ على الخصوصية التامة.",
    
    architectureEn: "Designed with a profound respect for light and volume. The architecture relies on clean, geometric lines softened by natural stone, warm timber, and integrated greenery. Every space is oriented to maximize natural illumination while protecting interior privacy.",
    architectureAr: "صُمم باحترام عميق للضوء والحجم. تعتمد العمارة على خطوط هندسية نظيفة تلطفها الأحجار الطبيعية والخشب الدافئ والمساحات الخضراء المدمجة. تم توجيه كل مساحة لزيادة الإضاءة الطبيعية مع حماية الخصوصية الداخلية.",
    
    experienceEn: "Living here is a quiet revelation. It is an experience of effortless luxury where meticulous craftsmanship meets modern ease. From the private garden terraces to the smart climate infrastructure, every detail is engineered for the way you live.",
    experienceAr: "العيش هنا هو اكتشاف هادئ. إنها تجربة من الفخامة العفوية حيث تلتقي الحرفية الدقيقة بالراحة الحديثة. من شرفات الحدائق الخاصة إلى البنية التحتية الذكية للمناخ، تم هندسة كل تفصيل ليتناسب مع طريقة عيشك.",

    // Gallery (Categorized)
    gallery: {
      exterior: ["/images/properties/verdant-residence.jpg", "/images/property-exterior.jpg"],
      interior: ["/images/property-interior-1.jpg", "/images/property-interior-2.jpg"],
      landscape: ["/images/properties/verdant-residence.jpg"],
      details: ["/images/property-interior-1.jpg"],
    },

    // Units Demo Data
    units: [
      { id: "V-01", typeEn: "Villa", typeAr: "فيلا", areaEn: "320 m²", areaAr: "٣٢٠ م²", beds: 4, priceEn: "SAR 1.2M", priceAr: "١.٢ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "V-02", typeEn: "Villa", typeAr: "فيلا", areaEn: "340 m²", areaAr: "٣٤٠ م²", beds: 4, priceEn: "SAR 1.4M", priceAr: "١.٤ مليون ر.س", statusEn: "Reserved", statusAr: "محجوز" },
      { id: "V-03", typeEn: "Villa", typeAr: "فيلا", areaEn: "400 m²", areaAr: "٤٠٠ م²", beds: 5, priceEn: "SAR 1.8M", priceAr: "١.٨ مليون ر.س", statusEn: "Available", statusAr: "متاح" },
      { id: "P-01", typeEn: "Penthouse", typeAr: "بنتهاوس", areaEn: "280 m²", areaAr: "٢٨٠ م²", beds: 3, priceEn: "SAR 950K", priceAr: "٩٥٠ ألف ر.س", statusEn: "Sold", statusAr: "مباع" },
    ]
  },
  {
    slug: "al-narjis-residence",
    nameEn: "Al Narjis Residence",
    nameAr: "مقر النرجس",
    locationEn: "Riyadh, Saudi Arabia",
    locationAr: "الرياض، المملكة العربية السعودية",
    typeEn: "Exclusive Villa Collection",
    typeAr: "مجموعة فلل حصرية",
    startingPrice: "SAR 1,200,000",
    startingPriceAr: "١٬٢٠٠٬٠٠٠ ر.س",
    statusEn: "Under Construction",
    statusAr: "قيد الإنشاء",
    heroImage: "/images/properties/narjis-residence.jpg",
    visionEn: "A visionary project located in Al Narjis...",
    visionAr: "مشروع رائد يقع في النرجس...",
    gallery: { exterior: ["/images/properties/narjis-residence.jpg"] },
    units: []
  },
  {
    slug: "coral-residence",
    nameEn: "Coral Residence",
    nameAr: "مقر كورال",
    locationEn: "Jeddah, Saudi Arabia",
    locationAr: "جدة، المملكة العربية السعودية",
    typeEn: "Coastal Living",
    typeAr: "حياة ساحلية",
    startingPrice: "SAR 1,500,000",
    startingPriceAr: "١٬٥٠٠٬٠٠٠ ر.س",
    statusEn: "Planning Phase",
    statusAr: "قيد التخطيط",
    heroImage: "/images/properties/coral-residence.jpg",
    visionEn: "Redefining coastal luxury...",
    visionAr: "إعادة تعريف الفخامة الساحلية...",
    gallery: { exterior: ["/images/properties/coral-residence.jpg"] },
    units: []
  }
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
