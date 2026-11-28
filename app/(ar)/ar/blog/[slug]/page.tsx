import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/wevtex/BlogPostView";
import { getPost, getPostSlugs, getPosts } from "@/lib/content";
import { toCard } from "@/lib/blog-utils";
import { POST_SLUGS_EN, languageAlternates } from "@/lib/i18n-paths";
import { JsonLd, articleSchema, breadcrumb, faqSchema } from "@/components/seo/JsonLd";

/** /ar/blog/[slug] — reuses English posts for now; chrome is Arabic.
 *  TODO(ar): Arabic post collection. */

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPostSlugs("en")).map((slug) => ({ slug }));
}

const frSlugOf = (slug: string) => Object.keys(POST_SLUGS_EN).find((fr) => POST_SLUGS_EN[fr] === slug)!;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug, "en");
  if (!post) return {};
  const path = `/ar/blog/${post.slug}`;
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: [post.keyword],
    alternates: { canonical: path, languages: languageAlternates(`/blog/${frSlugOf(post.slug)}`) },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: path,
      type: "article",
      locale: "ar_MA",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: ["Wevtex"],
    },
  };
}

export default async function ArabicBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug, "en");
  if (!post) notFound();
  const path = `/ar/blog/${post.slug}`;
  const all = await getPosts("en");
  const related = post.relatedPosts.flatMap((s) => {
    const r = all.find((p) => p.slug === s);
    return r ? [r] : [];
  });

  return (
    <>
      <JsonLd
        data={articleSchema({
          headline: post.title,
          description: post.metaDescription,
          path,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          keywords: [post.keyword],
          locale: "ar",
        })}
      />
      {post.faqs && post.faqs.length > 0 && <JsonLd data={faqSchema(post.faqs, "ar")} />}
      <JsonLd
        data={breadcrumb(
          [
            { name: "المدوّنة", path: "/ar/blog" },
            { name: post.title, path },
          ],
          "ar",
        )}
      />
      <BlogPostView post={post} related={related.map(toCard)} />
    </>
  );
}
