import type { Metadata } from "next";
import { BlogIndexView } from "@/components/wevtex/BlogIndexView";
import { getPosts } from "@/lib/content";
import { postPath, toCard } from "@/lib/blog-utils";
import { JsonLd, breadcrumb } from "@/components/seo/JsonLd";
import { abs, SITE_URL } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n-paths";

/** /ar/blog — reuses English posts for now; chrome is Arabic.
 *  TODO(ar): Arabic post collection. */

export const metadata: Metadata = {
  title: { absolute: "المدوّنة | نصائح حول المواقع والسيو والذكاء الاصطناعي في المغرب | WEVTEX" },
  description:
    "أسعار المواقع في المغرب، اختيار الوكالة، السيو، روبوتات WhatsApp: إجابات واضحة بأرقام حقيقية، من استوديو في الدار البيضاء.",
  alternates: { canonical: "/ar/blog", languages: languageAlternates("/blog") },
  openGraph: {
    title: "المدوّنة | WEVTEX",
    description: "الأسعار، الآجال، السيو، الأتمتة: إجابات واضحة بأرقام حقيقية للشركات في المغرب.",
    url: "/ar/blog",
    type: "website",
    locale: "ar_MA",
  },
};

export default async function ArabicBlogPage() {
  const posts = await getPosts("en");
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${abs("/ar/blog")}#blog`,
    name: "Wevtex blog",
    url: abs("/ar/blog"),
    inLanguage: "ar",
    publisher: { "@id": `${SITE_URL}#organization` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: abs(postPath(p.slug, "en")),
      datePublished: p.publishedAt,
    })),
  };

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumb([{ name: "المدوّنة", path: "/ar/blog" }], "ar")} />
      <BlogIndexView posts={posts.map(toCard)} />
    </>
  );
}
