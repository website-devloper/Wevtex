"use client";

import { tr } from "@/lib/i18n";
/**
 * Hero review badge — the Google Business profile, with the brand mark
 * recreated as inline SVG (no asset file needed).
 *
 * Only Google is shown: Wevtex has no Trustpilot profile, and a badge linking
 * to a page that does not exist costs more trust than it buys.
 */
import { GOOGLE_REVIEWS_URL } from "@/lib/site-links";
import { useLocale } from "./locale";

/* The score and the count come from the published reviews, not from this
   file: written by hand they drift the moment a review is added, and a badge
   that disagrees with the section below it costs more trust than it buys. */
const T = {
  fr: {
    aria: "Lire nos avis Google",
    count: (n: number) => (n > 1 ? `${n} avis Google` : "1 avis Google"),
  },
  en: {
    aria: "Read our Google reviews",
    count: (n: number) => (n > 1 ? `${n} Google reviews` : "1 Google review"),
  },
  ar: {
    aria: "اقرأ تقييماتنا على Google",
    count: (n: number) => (n > 1 ? `${n} تقييمات على Google` : "تقييم واحد على Google"),
  },
};

export function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <svg className="rv-mark" viewBox="0 0 48 48" width={size} height={size} aria-hidden>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function Stars({ tone }: { tone: "gold" | "green" }) {
  return <span className={`rv-stars rv-stars-${tone}`}>★★★★★</span>;
}

export function HeroReviews({ count, rating }: { count: number; rating: number }) {
  const locale = useLocale();
  const t = tr(T, locale);
  /* No reviews, no badge: five stars over nothing is the kind of claim this
     whole section exists to avoid. */
  if (count < 1) return null;
  const score = rating.toFixed(1).replace(".", locale === "fr" ? "," : ".");
  return (
    <div className="hero-reviews">
      <a
        className="review-badge"
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener nofollow"
        aria-label={t.aria}
      >
        <span className="rv-brand">
          <GoogleMark />
          Google
        </span>
        <span className="rv-row">
          <Stars tone="gold" />
          <strong>{score}</strong>
        </span>
        <span className="rv-count">{t.count(count)}</span>
      </a>

    </div>
  );
}
