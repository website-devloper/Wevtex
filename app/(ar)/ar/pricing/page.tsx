import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n-paths";
import { PricingPageView } from "@/components/wevtex/PricingPageView";
import { getServices } from "@/lib/content";
import { JsonLd, breadcrumb } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "الأسعار | مواقع وسيو وتطبيقات في المغرب | WEVTEX" },
  description:
    "كل سعر معلن: مواقع من 1,899 درهم، سيو من 1,000 درهم شهرياً، إعلانات 200 درهم يومياً، تطبيقات من 8,000 درهم، إضافةً إلى سعر كل خيار إضافي.",
  alternates: { canonical: "/ar/pricing", languages: languageAlternates("/tarifs") },
  openGraph: {
    title: "الأسعار | WEVTEX",
    description: "كل باقة وخيار، بسعر معلن: مواقع، سيو، إعلانات، تطبيقات وبرامج مخصّصة.",
    url: "/ar/pricing",
    locale: "ar_MA",
  },
};

export default async function ArabicPricingPage() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "الأسعار", path: "/ar/pricing" }])} />
      <PricingPageView services={await getServices("ar")} />
    </>
  );
}
