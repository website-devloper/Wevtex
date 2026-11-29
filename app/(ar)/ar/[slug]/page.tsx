import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES_AR, CITY_SLUGS_AR, getCityAr } from "@/lib/ar/cities-data";
import { getService } from "@/lib/content";
import type { Service } from "@/lib/services-data";
import { SERVICE_URLS_EN, languageAlternates } from "@/lib/i18n-paths";
import { servicePath } from "@/lib/site-links";
import { CityView } from "@/components/wevtex/CityView";
import { ServiceDetailView } from "@/components/wevtex/service/ServiceDetailView";
import { JsonLd, breadcrumb, faqSchema, localBusinessSchema, serviceSchema } from "@/components/seo/JsonLd";

/**
 * Arabic keyword pages at /ar/<term>, the twin of app/(en)/en/[slug]. Arabic
 * reuses the English slugs and (for now) the English page data; the chrome is
 * Arabic through the (ar) layout's LocaleProvider.
 * TODO(ar): swap lib/en/cities-data + getService("en") for Arabic data.
 */

export const dynamicParams = false;

const clash = CITY_SLUGS_AR.filter((c) => Object.values(SERVICE_URLS_EN).includes(c));
if (clash.length) throw new Error(`Arabic city and service pages share a URL: ${clash.join(", ")}`);

export function generateStaticParams() {
  return [...CITY_SLUGS_AR.map((slug) => ({ slug })), ...Object.values(SERVICE_URLS_EN).map((slug) => ({ slug }))];
}

async function resolve(slug: string) {
  const city = getCityAr(slug);
  if (city) return { kind: "city" as const, city };
  // Prefer the Arabic service body; fall back to English for any not yet translated.
  const service = (await getService(slug, "ar")) ?? (await getService(slug, "en"));
  if (service) return { kind: "service" as const, service };
  return null;
}

function startingPrice(service: Service) {
  const raw = service.pricing?.tiers[0]?.price;
  const n = raw ? Number(raw.replace(/\D/g, "")) : NaN;
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await resolve(slug);
  if (!page) return {};
  const url = `/ar/${slug}`;

  if (page.kind === "city") {
    const { city } = page;
    return {
      title: { absolute: city.title },
      description: city.metaDescription,
      alternates: { canonical: url, languages: languageAlternates(`/${city.fr}`) },
      openGraph: { title: city.title, description: city.metaDescription, url, type: "website", locale: "ar_MA" },
    };
  }

  const { service } = page;
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    keywords: [service.keyword, ...(service.seoKeywords ?? [])],
    alternates: { canonical: url, languages: languageAlternates(servicePath(service.slug)) },
    openGraph: { title: service.metaTitle, description: service.metaDescription, url, type: "website", locale: "ar_MA" },
  };
}

export default async function ArabicKeywordPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await resolve(slug);
  if (!page) notFound();
  const path = `/ar/${slug}`;

  if (page.kind === "city") {
    const { city } = page;
    return (
      <>
        <JsonLd data={localBusinessSchema({ city: city.name, path, description: city.metaDescription, locale: "ar" })} />
        <JsonLd data={faqSchema(city.faqs, "ar")} />
        <JsonLd data={breadcrumb([{ name: `وكالة ويب في ${city.name}`, path }], "ar")} />
        <CityView city={city} />
      </>
    );
  }

  const { service } = page;
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.name,
          description: service.metaDescription,
          path,
          startingPrice: startingPrice(service),
          locale: "ar",
        })}
      />
      {service.faqs.length > 0 && <JsonLd data={faqSchema(service.faqs, "ar")} />}
      <JsonLd
        data={breadcrumb(
          [
            { name: "الخدمات", path: "/ar/services" },
            { name: service.name, path },
          ],
          "ar",
        )}
      />
      <ServiceDetailView service={service} />
    </>
  );
}

export type { CityAr } from "@/lib/ar/cities-data";
void CITIES_AR;
