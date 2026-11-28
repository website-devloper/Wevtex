import type { Metadata } from "next";
import { IaView } from "@/components/wevtex/IaView";
import {
  IA_META_EN,
  IA_FAQS_EN,
  IA_REALITY_EN,
  IA_CAPABILITIES_EN,
  IA_STEPS_EN,
  IA_SECTORS_EN,
} from "@/lib/en/ia-page-data";
import { languageAlternates } from "@/lib/i18n-paths";
import { JsonLd, breadcrumb, faqSchema, serviceSchema } from "@/components/seo/JsonLd";

/** /ar/ai-automation-agency-morocco — reuses English AI-page data for now;
 *  chrome is Arabic. TODO(ar): lib/ar/ia-page-data. */

const AR_PATH = "/ar/ai-automation-agency-morocco";

export const metadata: Metadata = {
  title: { absolute: "وكالة تطوير الذكاء الاصطناعي في المغرب | WEVTEX" },
  description:
    "نبني وكلاء ذكاء اصطناعي وأتمتة للشركات المغربية: مساعد WhatsApp يجيب بالدارجة، وكيل يأخذ الطلبات، وروبوت للمهام المتكرّرة. أول وكيل خلال 1 إلى 4 أسابيع.",
  alternates: { canonical: AR_PATH, languages: languageAlternates("/agence-developpement-ia-maroc") },
  openGraph: {
    title: "وكالة تطوير الذكاء الاصطناعي في المغرب | WEVTEX",
    description: "وكلاء ذكاء اصطناعي وأتمتة للشركات المغربية، بالدارجة والفرنسية والإنجليزية.",
    url: AR_PATH,
    type: "website",
    locale: "ar_MA",
  },
};

export default function ArabicAiPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "AI agent development and automation",
          description: IA_META_EN.description,
          path: AR_PATH,
          serviceType: "Artificial intelligence development",
          areaServed: ["Morocco", "Casablanca", "Rabat", "Marrakech"],
          locale: "ar",
        })}
      />
      <JsonLd data={faqSchema(IA_FAQS_EN, "ar")} />
      <JsonLd data={breadcrumb([{ name: "وكالة الذكاء الاصطناعي في المغرب", path: AR_PATH }], "ar")} />
      <IaView
        data={{
          meta: IA_META_EN,
          reality: IA_REALITY_EN,
          capabilities: IA_CAPABILITIES_EN,
          steps: IA_STEPS_EN,
          sectors: IA_SECTORS_EN,
          faqs: IA_FAQS_EN,
        }}
      />
    </>
  );
}
