import type { Metadata } from "next";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import { ContactView } from "@/components/wevtex/ContactView";
import { CONTACT_FAQS_EN } from "@/lib/en/contact-content";
import { languageAlternates } from "@/lib/i18n-paths";

/** /ar/contact — reuses English contact FAQs for now; chrome is Arabic.
 *  TODO(ar): lib/ar/contact-content. */

export const metadata: Metadata = {
  title: { absolute: "تواصل | عرض سعر لموقعك في المغرب | WEVTEX" },
  description:
    "حدّثنا عن مشروع موقعك أو تطبيقك في المغرب. رؤية أولى وميزانية وأجل خلال ساعات عمل قليلة. عرض السعر مجاني.",
  alternates: { canonical: "/ar/contact", languages: languageAlternates("/contact") },
  openGraph: {
    title: "تواصل | عرض سعر لموقعك في المغرب | WEVTEX",
    description: "وكالة ويب وتطبيقات مقرّها الدار البيضاء. مواقع، متاجر إلكترونية، سيو وأتمتة.",
    url: "/ar/contact",
    locale: "ar_MA",
  },
};

export default function ArabicContactPage() {
  return (
    <>
      <JsonLd data={faqSchema(CONTACT_FAQS_EN, "ar")} />
      <ContactView faqs={CONTACT_FAQS_EN} />
    </>
  );
}
