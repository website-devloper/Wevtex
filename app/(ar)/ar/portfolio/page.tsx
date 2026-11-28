import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PortfolioView } from "@/components/wevtex/PortfolioView";
import { getProjects } from "@/lib/content";
import { languageAlternates } from "@/lib/i18n-paths";
import { SITE_URL, abs } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "أعمالنا | وكالة تصميم مواقع في المغرب | WEVTEX" },
  description:
    "أعمالنا في المغرب: متاجر إلكترونية، منصّات SaaS، أنظمة حجز ومواقع شركات. مواقع حيّة وقابلة للنقر. شاهد الأعمال.",
  alternates: { canonical: "/ar/portfolio", languages: languageAlternates("/portfolio") },
  openGraph: {
    title: "أعمالنا | وكالة تصميم مواقع في المغرب | WEVTEX",
    description: "متاجر إلكترونية، منصّات، أنظمة حجز ومواقع شركات، في المغرب وخارجه.",
    url: "/ar/portfolio",
    locale: "ar_MA",
  },
};

export default async function ArabicPortfolioPage() {
  const projects = await getProjects("ar");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Wevtex portfolio",
    numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.metaDescription,
        url: p.liveUrl,
        image: abs(p.screenshot),
        dateCreated: String(p.year),
        genre: p.category,
        creator: { "@type": "Organization", name: "Wevtex", url: SITE_URL },
        inLanguage: "ar",
      },
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PortfolioView projects={projects} />
    </>
  );
}
