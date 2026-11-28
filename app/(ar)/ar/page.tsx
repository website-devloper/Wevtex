import type { Metadata } from "next";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";
import { HomeClient } from "@/components/wevtex/HomeClient";
import { FAQS_AR } from "@/components/wevtex/homeContent.ar";
import { getProjects, getReviews, getClients } from "@/lib/content";
import { languageAlternates } from "@/lib/i18n-paths";

/**
 * /ar — the Arabic (RTL) homepage.
 *
 * TODO(ar): title/description/keywords are placeholders until the translator
 * supplies the Arabic. The body copy comes from homeContent.ar (still English
 * placeholder) and the shared views; this page renders the layout in RTL so the
 * direction and font can be reviewed before the copy lands.
 */

export const metadata: Metadata = {
  title: { absolute: "وكالة تصميم المواقع والتسويق الرقمي في المغرب | WEVTEX" },
  description:
    "وكالة تصميم مواقع وتسويق رقمي في المغرب: مواقع، متاجر إلكترونية، SEO وإعلانات Google و Meta. أسعار واضحة بالدرهم، التسليم في 2 إلى 4 أسابيع.",
  alternates: { canonical: "/ar", languages: languageAlternates("/") },
  openGraph: {
    title: "وكالة تصميم المواقع والتسويق الرقمي في المغرب | WEVTEX",
    description:
      "مواقع ومتاجر إلكترونية وتطبيقات تحوّل زوّارك إلى عملاء. مقرنا الدار البيضاء، نعمل في كل المغرب وخارجه.",
    url: "/ar",
    type: "website",
    locale: "ar_MA",
  },
};

export default async function ArabicHomePage() {
  const [projects, reviews, clients] = await Promise.all([getProjects("ar"), getReviews(), getClients()]);
  return (
    <>
      <JsonLd data={faqSchema(FAQS_AR, "ar")} />
      <HomeClient projects={projects.slice(0, 6)} projectCount={projects.length} reviews={reviews} clients={clients} />
    </>
  );
}
