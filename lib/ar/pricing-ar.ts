/**
 * Arabic strings for the pricing content that lives in lib/pricing.generated.json
 * (dashboard-generated, fr/en only). Consumed by tiersFor() in lib/content.ts
 * and by PricingPageView for the /ar pricing and service pages. Keyed by the
 * same serviceId / tier key / addon id as the generated data, so a new pack the
 * dashboard adds simply falls back to English until it is translated here.
 */

type TierAr = { name: string; note: string; features: string[] };

export const PACK_AR: Record<string, Record<string, TierAr>> = {
  "website-creation": {
    Vitrine: {
      name: "أساسي",
      note: "موقع تعريفي (واجهة أمامية)، يُسلَّم خلال 5 إلى 7 أيام",
      features: [
        "حتى 5 صفحات: الرئيسية، الخدمات، من نحن، التواصل",
        "تصميم خاصّ بألوان علامتك",
        "عرض مثالي على الهاتف واللوحي والحاسوب",
        "نموذج تواصل مربوط ببريدك الإلكتروني",
        "زرّ WhatsApp وروابط لحساباتك الاجتماعية",
        "اسم النطاق والاستضافة مجاناً السنة الأولى",
        "صفحات ثابتة، دون لوحة إدارة",
      ],
    },
    Business: {
      name: "قياسي",
      note: "واجهة أمامية وخلفية، يُسلَّم خلال 2 إلى 3 أسابيع",
      features: [
        "كلّ ما في الباقة الأساسية",
        "حتى 12 صفحة",
        "واجهة خلفية خاصّة بقاعدة بيانات",
        "لوحة إدارة: غيّر نصوصك وصورك بنفسك",
        "مدوّنة أو أخبار، تُدار من لوحتك",
        "حفظ رسائل النماذج مع تنبيهات بريد",
        "سيو أساسي: وسوم، خريطة موقع، Search Console",
      ],
    },
    Boutique: {
      name: "متكامل",
      note: "متجر إلكتروني بلوحة إدارة، يُسلَّم خلال 4 إلى 6 أسابيع",
      features: [
        "كلّ ما في الباقة القياسية",
        "كتالوج منتجات، خيارات وإدارة مخزون",
        "سلّة ودفع إلكتروني",
        "لوحة إدارة: الطلبات، العملاء، المخزون، العروض",
        "حسابات العملاء وسجلّ الطلبات",
        "تكاليف الشحن قابلة للضبط حسب المدينة",
        "ساعة تدريب على التسليم عبر الفيديو",
      ],
    },
  },
  seo: {
    Essentiel: {
      name: "أساسي",
      note: "شهرياً، بحدّ أدنى 3 أشهر",
      features: [
        "بحث في الكلمات المفتاحية الأساسية لمجالك",
        "تحسين العناوين والأوصاف والوسوم",
        "خريطة موقع XML وrobots.txt، مُرسَلة إلى Google",
        "تنصيب وإعداد Search Console وAnalytics",
        "إصلاح الأخطاء التقنية التي تعيق الفهرسة",
        "تقرير ترتيب شهري",
      ],
    },
    Croissance: {
      name: "متوسّط",
      note: "شهرياً، بحدّ أدنى 3 أشهر",
      features: [
        "كلّ ما في الباقة الأساسية",
        "تحسين بطاقة Google Maps، صور ومنشورات",
        "بحث كلمات مفتاحية بمساعدة الذكاء الاصطناعي على نيّة الشراء",
        "إعادة كتابة صفحاتك الحالية لتلك الكلمات",
        "سيو محلي: صفحات مدن وأدلّة مغربية",
        "تتبّع المكالمات والطلبات الواردة من Google",
      ],
    },
    Concurrentiel: {
      name: "متقدّم",
      note: "شهرياً، للأسواق التنافسية",
      features: [
        "كلّ ما في الباقة المتوسّطة",
        "بحث كلمات متقدّم وتحليل المنافسين",
        "استراتيجية محتوى وكتابة مقالات مُحسّنة",
        "إدراج على Clutch وSortlist وأدلّة مرجعية",
        "بناء روابط واستشهادات لتعزيز سلطتك",
        "عمل تقني عميق، سرعة وCore Web Vitals",
        "استهداف الصفحة الأولى لعباراتك ذات الأولوية",
      ],
    },
  },
  "local-seo": {
    "Mise en place": {
      name: "الإعداد",
      note: "مرّة واحدة، خلال أسبوعين",
      features: [
        "إنشاء البطاقة أو استلامها",
        "تحسين التصنيفات ونطاق الخدمة",
        "الصور والخدمات",
        "10 أدلّة محلية",
      ],
    },
  },
  ads: {
    Lancement: {
      name: "إدارة الحملات",
      note: "أتعاب الإدارة، لا تشمل ميزانية الإعلان",
      features: [
        "حملات Google وFacebook وInstagram",
        "تصميم المرئيات وكتابة نصوص الإعلان",
        "استهداف حسب المدينة والعمر والاهتمامات",
        "صفحة هبوط مبنيّة للتحويل",
        "تتبّع التحويلات: مكالمات، WhatsApp، نماذج",
        "ضبط المزايدات والميزانية باستمرار",
        "تقرير أداء كلّ أسبوع",
      ],
    },
  },
  "mobile-apps": {
    Essentielle: {
      name: "تطبيق iOS وAndroid",
      note: "يُتّفَق على النطاق معاً قبل البدء",
      features: [
        "قاعدة كود واحدة لـ iOS وAndroid، بـ Flutter",
        "تصميم واجهة خاصّ، شاشة بشاشة",
        "حسابات مستخدمين وإشعارات",
        "واجهة خلفية وقاعدة بيانات وAPI",
        "لوحة لإدارة محتواك",
        "نشر على App Store وGoogle Play",
        "ثلاثة أشهر إصلاحات مشمولة بعد الإطلاق",
      ],
    },
  },
  "desktop-apps": {
    "Outil simple": {
      name: "برنامج مكتبي مخصّص",
      note: "يُتّفَق على النطاق معاً قبل البدء",
      features: [
        "Windows وmacOS، يعمل دون اتّصال",
        "إدارة، فوترة، مخزون أو إنتاج، حسب مجالك",
        "قاعدة بيانات محلية أو مشتركة بين المحطّات",
        "طباعة وتصدير Excel أو PDF",
        "نسخ احتياطي تلقائي لبياناتك",
        "دون رخصة شهرية، البرنامج ملكك",
        "تدريب فريقك عند التسليم",
      ],
    },
  },
  "custom-solutions": {
    Entreprises: {
      name: "للمؤسّسات",
      note: "2 إلى 3 أسابيع، والمُخرَج ملكك",
      features: [
        "ورشات مع فرقك",
        "عمليات موثّقة",
        "نموذج بيانات",
        "نطاق مُسعّر",
        "يُخصَم من المشروع إن تابعت",
      ],
    },
  },
};

type AddonAr = { h: string; p: string; unit: string };

export const ADDONS_AR: Record<string, AddonAr> = {
  "extra-page": {
    h: "صفحة إضافية",
    p: "أبعد من الصفحات المشمولة في باقتك، بالتصميم والتنفيذ.",
    unit: "لكلّ صفحة",
  },
  copywriting: {
    h: "كتابة المحتوى",
    p: "نكتب نصوصك، بالعربية أو الفرنسية، مُفكَّراً فيها لـ Google ولعملائك.",
    unit: "لكلّ صفحة",
  },
  "second-language": {
    h: "لغة ثانية",
    p: "موقعك بالفرنسية أو الإنجليزية، مع محدّد اللغة ووسوم hreflang.",
    unit: "لكلّ لغة",
  },
  logo: {
    h: "الشعار والهوية البصرية",
    p: "ثلاثة مقترحات، تختار واحداً، يُسلَّم بصيغ متّجهة وصيغ للشبكات.",
    unit: "مرّة واحدة",
  },
  payment: {
    h: "الدفع الإلكتروني",
    p: "ربط بوابة دفع، مع اختبار شامل مضمّن.",
    unit: "مرّة واحدة",
  },
  maintenance: {
    h: "الصيانة",
    p: "تحديثات، نسخ احتياطي، إصلاحات وساعة تعديلات بسيطة شهرياً.",
    unit: "شهرياً",
  },
  hosting: {
    h: "الاستضافة والنطاق",
    p: "من السنة الثانية: استضافة، نطاق، شهادة SSL وصناديق بريد.",
    unit: "سنوياً",
  },
};

/** Section eyebrow + title for each priced service, in Arabic. */
export const SERVICE_PRICING_AR: Record<string, { eyebrow: string; name: string }> = {
  "website-creation": { eyebrow: "تصميم وتطوير المواقع", name: "إنشاء المواقع" },
  seo: { eyebrow: "تحسين محرّكات البحث", name: "خدمات السيو" },
  "local-seo": { eyebrow: "السيو المحلي", name: "Google Maps والسيو المحلي" },
  ads: { eyebrow: "الإعلانات المدفوعة", name: "إعلانات Google وMeta" },
  "mobile-apps": { eyebrow: "تطبيقات الجوال", name: "تطوير تطبيقات الجوال" },
  "desktop-apps": { eyebrow: "برامج سطح المكتب", name: "البرامج المخصّصة" },
  "custom-solutions": { eyebrow: "حلول مخصّصة", name: "تطبيقات ويب مخصّصة" },
};

/** "A partir de 500" (a French prefix baked into the generated price) → "من 500". */
export function localizeAddonPrice(price: string, locale: string): string {
  if (locale === "fr") return price;
  const m = price.match(/^A partir de\s+(.+)$/i);
  if (!m) return price;
  return locale === "ar" ? `من ${m[1]}` : `From ${m[1]}`;
}
