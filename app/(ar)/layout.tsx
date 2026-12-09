import type { Metadata, Viewport } from "next";
import { serializeJsonLd } from "@/components/seo/JsonLd";
import { fontVarsAr } from "@/lib/fonts";
import { LocaleProvider } from "@/components/wevtex/locale";
import { CurrencyProvider } from "@/components/wevtex/currency";
import { AnalyticsConsent } from "@/components/wevtex/AnalyticsConsent";
import { SmoothScroll } from "@/components/wevtex/SmoothScroll";
import { SITE_URL, abs } from "@/lib/seo";
import { PRICE_RANGE } from "@/lib/pricing";
import { EMAIL, servicePath } from "@/lib/site-links";
import { localize } from "@/lib/i18n-paths";
import { SERVICES_AR } from "@/components/wevtex/homeContent.ar";

/**
 * Root layout of the Arabic site (/ar/...). A root layout of its own, like the
 * English one, so every Arabic page is served with <html lang="ar" dir="rtl">.
 * Same fonts (plus the Arabic face), same consent gate and same organisation
 * entity (@id) as the other two; the words and inLanguage are Arabic.
 *
 * TODO(ar): the visible strings here are placeholders in French/English until
 * the translator supplies the Arabic (title, description, OG, skip link).
 */

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // TODO(ar): Arabic title
    default: "Wevtex | وكالة تصميم المواقع والتطبيقات — الدار البيضاء، المغرب",
    template: "%s | Wevtex",
  },
  // TODO(ar): Arabic description
  description:
    "Wevtex، وكالة ويب في الدار البيضاء: مواقع الشركات، المتاجر الإلكترونية، التطبيقات، تحسين محركات البحث والأتمتة للشركات في المغرب وخارجه.",
  openGraph: {
    title: "Wevtex | وكالة تصميم المواقع والتطبيقات — الدار البيضاء، المغرب",
    description:
      "وكالة مقرها الدار البيضاء: مواقع سريعة، متاجر إلكترونية، تطبيقات، SEO وأتمتة للشركات المغربية والدولية.",
    url: `${SITE_URL}/ar`,
    siteName: "Wevtex",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Wevtex" }],
    locale: "ar_MA",
    alternateLocale: ["fr_MA", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wevtex | وكالة تصميم المواقع والتطبيقات — الدار البيضاء، المغرب",
    description:
      "وكالة مقرها الدار البيضاء: مواقع سريعة، متاجر إلكترونية، تطبيقات، SEO وأتمتة للشركات المغربية والدولية.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "ZHmabHHYvz9mL-jRnCS5rbLZRwUBid0YoNBHQyckBP8",
  },
  icons: {
    icon: [
      { url: "/images/logo/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/logo/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/images/logo/icon-32.png",
    apple: { url: "/images/logo/apple-icon.png", sizes: "180x180" },
  },
  manifest: "/manifest.json",
};

export default function ArabicRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  /* The same organisation as the other layouts (same @id), described in
     Arabic. Every fact here is stated somewhere on the site. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}#organization`,
    name: "Wevtex",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: abs("/images/logo/wevtex-mark.png"), caption: "Wevtex" },
    image: abs("/images/og-image.jpg"),
    description:
      "وكالة ويب وتسويق رقمي مقرها الدار البيضاء: مواقع الشركات، المتاجر الإلكترونية، التطبيقات، تحسين محركات البحث والأتمتة للشركات في المغرب وخارجه.",
    telephone: "+212783180806",
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Casablanca",
      addressRegion: "Casablanca-Settat",
      addressCountry: "MA",
    },
    sameAs: ["https://www.instagram.com/wevtex.agency/"],
    areaServed: [
      { "@type": "Country", name: "Morocco" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "Belgium" },
      { "@type": "Country", name: "Canada" },
    ],
    knowsLanguage: ["fr", "ar", "en"],
    inLanguage: "ar",
    priceRange: PRICE_RANGE,
    currenciesAccepted: "MAD",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "14:00" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Wevtex services",
      itemListElement: SERVICES_AR.map((sv) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: sv.name,
          description: sv.desc,
          url: abs(localize(servicePath(sv.slug), "ar")),
          provider: { "@id": `${SITE_URL}#organization` },
          areaServed: { "@type": "Country", name: "Morocco" },
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+212783180806",
      contactType: "sales",
      availableLanguage: ["Arabic", "French", "English"],
      areaServed: "MA",
    },
  };

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/ar#website`,
    url: `${SITE_URL}/ar`,
    name: "Wevtex",
    inLanguage: "ar",
    publisher: { "@id": `${SITE_URL}#organization` },
  };

  return (
    <html lang="ar" dir="rtl" className={fontVarsAr}>
      <body id="scrool" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd) }} />
        <a href="#main" className="skip-link">الانتقال إلى المحتوى</a>
        <LocaleProvider locale="ar">
          <CurrencyProvider>
            <SmoothScroll>{children}</SmoothScroll>
            <AnalyticsConsent gaId={GA_ID} />
          </CurrencyProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
