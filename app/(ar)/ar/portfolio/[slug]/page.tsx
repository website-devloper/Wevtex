import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RealisationView } from "@/components/wevtex/RealisationView";
import { getProject, getProjects, getProjectSlugs } from "@/lib/content";
import { languageAlternates } from "@/lib/i18n-paths";
import { JsonLd, breadcrumb, creativeWorkSchema } from "@/components/seo/JsonLd";

/** /ar/portfolio/[slug] — one delivered project. Reuses English project data
 *  for now; chrome is Arabic. TODO(ar): Arabic project collection. */

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjectSlugs("en")).map((slug) => ({ slug }));
}

async function neighbours(slug: string) {
  const all = await getProjects("en");
  const idx = all.findIndex((x) => x.slug === slug);
  return [1, 2, 3].map((n) => all[(idx + n) % all.length]).filter((x) => x.slug !== slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug, "en");
  if (!p) return {};
  const title = `${p.title}: ${p.category} في المغرب | WEVTEX`;
  const path = `/ar/portfolio/${p.slug}`;
  return {
    title: { absolute: title },
    description: p.metaDescription,
    keywords: [p.title, p.category.toLowerCase(), ...p.stack.map((s) => s.toLowerCase())],
    alternates: { canonical: path, languages: languageAlternates(`/realisations/${p.fr}`) },
    openGraph: {
      title,
      description: p.metaDescription,
      url: path,
      type: "article",
      locale: "ar_MA",
      images: [{ url: p.screenshot, alt: `${p.title}, ${p.category}` }],
    },
  };
}

export default async function ArabicProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProject(slug, "en");
  if (!p) notFound();
  const path = `/ar/portfolio/${p.slug}`;

  return (
    <>
      <JsonLd
        data={creativeWorkSchema({
          name: p.title,
          description: p.description,
          path,
          liveUrl: p.liveUrl,
          image: p.screenshot,
          year: p.year,
          keywords: p.stack,
          genre: p.category,
          locale: "ar",
        })}
      />
      <JsonLd
        data={breadcrumb(
          [
            { name: "أعمالنا", path: "/ar/portfolio" },
            { name: p.title, path },
          ],
          "ar",
        )}
      />
      <RealisationView project={p} neighbours={await neighbours(p.slug)} />
    </>
  );
}
