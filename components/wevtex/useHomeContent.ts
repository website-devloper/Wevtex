"use client";

import { FAQS, SERVICES } from "./homeContent";
import { FAQS_EN, SERVICES_EN } from "./homeContent.en";
import { FAQS_AR, SERVICES_AR } from "./homeContent.ar";
import { useLocale } from "./locale";

/** The eight services and the home FAQ, in the page's language. */
export function useHomeContent() {
  const locale = useLocale();
  if (locale === "ar") return { SERVICES: SERVICES_AR, FAQS: FAQS_AR };
  if (locale === "en") return { SERVICES: SERVICES_EN, FAQS: FAQS_EN };
  return { SERVICES, FAQS };
}
