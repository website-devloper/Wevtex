import type { Locale } from "@/lib/i18n";

/** Blog post categories are a fixed select (English values in the CMS). On the
    Arabic site they are shown in Arabic; other locales keep the stored value. */
const CAT_AR: Record<string, string> = {
  SEO: "السيو",
  Automation: "الأتمتة",
  Technology: "التقنية",
  Strategy: "الاستراتيجية",
  "E-commerce": "التجارة الإلكترونية",
  Advertising: "الإعلان",
  "Pricing & budget": "الأسعار والميزانية",
  "Choosing a provider": "اختيار مزوّد",
};

export function catLabel(category: string, locale: Locale): string {
  return locale === "ar" ? CAT_AR[category] ?? category : category;
}
