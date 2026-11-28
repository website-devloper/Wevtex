import type { Metadata } from "next";
import { FaqView } from "@/components/wevtex/FaqView";
import { ALL_FAQS_EN, FAQ_GROUPS_EN } from "@/lib/en/faq-data";
import { JsonLd, breadcrumb, faqSchema } from "@/components/seo/JsonLd";
import { languageAlternates } from "@/lib/i18n-paths";

/** /ar/faq — reuses English FAQ data for now; chrome is Arabic.
 *  TODO(ar): lib/ar/faq-data. */

export const metadata: Metadata = {
  title: { absolute: "الأسئلة الشائعة | تصميم المواقع في المغرب | WEVTEX" },
  description:
    "الأسعار، الآجال، ملكية الموقع، الاستضافة، السيو والصيانة: إجابات واضحة قبل أن تبدأ مشروعك على الويب في المغرب.",
  alternates: { canonical: "/ar/faq", languages: languageAlternates("/faq") },
  openGraph: {
    title: "الأسئلة الشائعة | WEVTEX",
    description: "الأسعار، الآجال، الملكية، الاستضافة، السيو: إجابات واضحة قبل بدء مشروع ويب في المغرب.",
    url: "/ar/faq",
    type: "website",
    locale: "ar_MA",
  },
};

export default function ArabicFaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(ALL_FAQS_EN, "ar")} />
      <JsonLd data={breadcrumb([{ name: "الأسئلة الشائعة", path: "/ar/faq" }], "ar")} />
      <FaqView groups={FAQ_GROUPS_EN} />
    </>
  );
}
