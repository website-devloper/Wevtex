/**
 * Arabic twin of homeContent.ts / homeContent.en.ts: the home FAQ and the
 * services list for the RTL site (/ar). Same slugs, same images, same prices.
 * Copy supplied by the client's Arabic translation (MSA); prices use Latin
 * digits, as in the source document.
 */

import { priceOf, monthlyOf, formatAmount, fillPricesDeep } from "@/lib/pricing";
import type { Service } from "./homeContent";

const ar = (v: string | undefined) => formatAmount(v, "en") || undefined;

/** "ثم 390 درهم شهرياً", or nothing when no monthly fee is published. */
function monthlyNote(amount: string | undefined, before: string, after: string): string | undefined {
  return amount ? `${before} ${amount} ${after}` : undefined;
}

export const FAQS_AR = fillPricesDeep([
  { q: "متى يصبح موقعي على الإنترنت؟", a: "الموقع التعريفي يُطلَق في 2 إلى 4 أسابيع، والمتجر في 4 إلى 8. التاريخ مكتوب في عرض السعر قبل بدء العمل، وهو التاريخ الذي نلتزم به." },
  { q: "هل عليّ دفع كل شيء مقدّماً؟", a: "لا. السعر ثابت ويُدفَع على مراحل: تعتمد كل مرحلة قبل أن تُفوتَر. لا شيء مستحقّ قبل أن ترضى عن النتيجة." },
  { q: "هل يجدني عملائي على Google؟", a: "كل موقع يُطلَق جاهزاً لـ Google: السرعة والبنية والوسوم. وللتقدّم على المنافسين في عمليات البحث التنافسية، تتكفّل خدمة السيو وGoogle Maps بذلك." },
  { q: "ماذا لو أردت تغيير الوكالة يوماً ما؟", a: "تغادر بكل شيء. الكود والمحتوى والنطاق وصلاحيات الدخول باسمك منذ التسليم. لا نحتفظ بأي مفاتيح." },
  { q: "هل تتولّون الاستضافة والنطاق؟", a: "نعم. نُعدّ استضافة سريعة وآمنة ونطاقك، ثم ندير الاثنين لك. وإن فضّلت، نسلّمك المفاتيح ببساطة." },
  { q: "ماذا يحدث بعد الإطلاق؟", a: "لا نتركك وحدك. الدعم بعد الإطلاق مشمول في كل مشروع، ثم تتكفّل الصيانة الاختيارية بالتحديثات والنسخ الاحتياطي والمراقبة." },
  { q: "ما الذي تفعله وكالة التسويق الرقمي، وما الذي تفعله Wevtex؟", a: "وكالة التسويق الرقمي تساعد الشركة على أن تُوجَد وتُختار على الإنترنت. Wevtex وكالة ويب وتسويق رقمي في المغرب مقرّها الدار البيضاء: مواقع وتطبيقات جوال، سيو، إعلانات Google وMeta، وأتمتة، ضمن فريق واحد." },
  { q: "كم تكلّف وكالة التسويق الرقمي في المغرب؟", a: "في Wevtex لكل خدمة سعر بداية معلن: موقع تعريفي يبدأ من {{prix:website-creation/Vitrine}} درهم، السيو من {{prix:seo/Essentiel}} درهم شهرياً، وإدارة إعلانات Google أو Meta من {{prix:ads/Lancement}} درهم شهرياً. كل مشروع يحصل على عرض سعر نهائي." },
  { q: "كيف أختار أفضل وكالة ويب في المغرب؟", a: "أفضل وكالة ويب في المغرب بالنسبة لك هي التي تعرض مواقع حيّة يمكنك تجربتها، وتقدّم عرض سعر مفصّلاً بنداً بنداً، وتترك لك ملكية الموقع والكود والصلاحيات. واحذر ممّن يضمن المركز الأول على Google." },
]);

export const SERVICES_AR: Service[] = [
  {
    slug: "website-creation",
    image: "/images/services/website-creation.webp",
    cta: "أنشئ موقعي",
    name: "إنشاء المواقع",
    short: "موقع يجعل الهاتف يرنّ",
    desc: "موقع سريع يُعثَر عليه على Google ويحوّل الزيارات إلى اتصالات. وهو باسمك أنت.",
    price: ar(priceOf("website-creation", "Vitrine")),
    note: "باقة Basic، تُسلَّم في 5 إلى 7 أيام",
    featured: true,
    features: [
      "حتى 5 صفحات، متجاوبة",
      "كتابة المحتوى والتنسيق",
      "إعداد سيو أساسي",
      "نموذج تواصل وWhatsApp",
      "شهر من الدعم",
    ],
  },
  {
    slug: "seo",
    image: "/images/services/seo.webp",
    cta: "حسّن ترتيبي",
    name: "تحسين محرّكات البحث",
    short: "اظهر حين يبحث العملاء",
    desc: "عملاؤك يبحثون على Google بالفعل. نحرص أن يصلوا إليك أنت.",
    price: ar(priceOf("seo", "Essentiel")),
    note: "شهرياً · 3 أشهر كحدّ أدنى",
    features: [
      "تدقيق تقني وإصلاحات",
      "استراتيجية كلمات ومحتوى",
      "تحسين الصفحات",
      "بناء روابط خلفية",
      "تقرير ترتيب شهري",
    ],
  },
  {
    slug: "local-seo",
    image: "/images/services/local-seo.webp",
    cta: "ضعني على Google Maps",
    name: "Google Maps والسيو المحلي",
    short: "اتصالات من عملاء قريبين",
    desc: "حين يبحث أحدهم عن «قربي»، تظهر بطاقتك بتقييماتك ورقمك.",
    price: ar(priceOf("local-seo", "Mise en place")),
    note: "مرة واحدة، خلال أسبوعين",
    features: [
      "إعداد وتحسين بطاقة Google Business",
      "ترتيب على Google Maps",
      "أدلّة واستشهادات محلية",
      "استراتيجية تقييمات العملاء",
      "تقرير محلي شهري",
    ],
  },
  {
    slug: "ads",
    image: "/images/services/ads.webp",
    cta: "أطلق حملتي",
    name: "إعلانات Google وMeta",
    short: "عملاء من الأسبوع الأول",
    desc: "حملات Google وMeta تعمل بتكلفة لكل عميل: تعرف ماذا يعيد لك كل درهم.",
    price: ar(priceOf("ads", "Lancement")),
    note: "يومياً · ميزانية الإعلان غير مشمولة",
    features: [
      "Google وFacebook وInstagram",
      "استهداف الجمهور والكلمات",
      "مرئيات ونصوص الإعلان",
      "صفحة هبوط مخصّصة",
      "تتبّع التحويلات والتقارير",
    ],
  },
  {
    slug: "mobile-apps",
    image: "/images/services/mobile-apps.webp",
    cta: "سعّر تطبيقي",
    name: "تطوير تطبيقات الجوال",
    short: "خدمتك على هاتفهم",
    desc: "أيقونة على شاشة عملائك، على iOS وAndroid، فيعودون من تلقائهم.",
    price: ar(priceOf("mobile-apps", "Essentielle")),
    note: "النطاق يُحدَّد حسب المشروع",
    features: [
      "iOS وAndroid من قاعدة كود واحدة",
      "تصميم واجهة مشمول",
      "ربط واجهة خلفية وAPI",
      "النشر على App Store وGoogle Play",
      "ثلاثة أشهر دعم",
    ],
  },
  {
    slug: "desktop-apps",
    image: "/images/services/desktop-apps.webp",
    cta: "سعّر برنامجي",
    name: "برامج سطح المكتب",
    short: "لا مزيد من جداول Excel المرقّعة",
    desc: "برنامج يتبع طريقة عملك، يعمل دون اتصال، وبلا رخصة لكل مستخدم.",
    price: ar(priceOf("desktop-apps", "Outil simple")),
    note: "النطاق يُحدَّد حسب المشروع",
    features: [
      "نسختا Windows وmacOS",
      "يعمل دون اتصال",
      "تقارير وتصدير",
      "مُثبّت وتحديثات تلقائية",
      "جلسة تدريب لفريقك",
    ],
  },
  {
    slug: "custom-solutions",
    image: "/images/services/custom-solutions.webp",
    cta: "سعّر منصّتي",
    name: "الحلول الرقمية المخصّصة",
    short: "الأداة التي لا يبيعها السوق",
    desc: "بوابة عميل أو أداة عمل أو SaaS: حين لا يوجد شيء لمجالك، نبنيه.",
    price: ar(priceOf("custom-solutions", "Entreprises")),
    note: "النطاق يُحدَّد حسب المشروع",
    features: [
      "تحديد وتوصيف",
      "منطق عمل مخصّص",
      "أدوار وصلاحيات وسجلّ إجراءات",
      "واجهات API وتكاملات",
      "ستة أشهر دعم",
    ],
  },
  {
    slug: "whatsapp-bots",
    image: "/images/services/whatsapp-bots.webp",
    cta: "أتمِت WhatsApp",
    name: "روبوتات WhatsApp",
    short: "كل رسالة تُجاب، حتى ليلاً",
    desc: "يجيب، يفرز العملاء، ويحجز المواعيد. فريقك يتولّى العملاء الحقيقيين فقط.",
    price: ar(priceOf("whatsapp-bots", "Basic")),
    note: monthlyNote(ar(monthlyOf("whatsapp-bots", "Essentiel")), "ثم", "درهم شهرياً"),
    features: [
      "إعداد WhatsApp Business API",
      "مسارات محادثة مكتوبة لنشاطك",
      "تأهيل العملاء وتوجيههم",
      "مزامنة مع CRM أو جدول",
      "ضبط شهري",
    ],
  },
];
