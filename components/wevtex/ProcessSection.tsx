"use client";

import { tr, type Locale } from "@/lib/i18n";
import { useEffect, useRef } from "react";
import { ScrollRevealText } from "./ScrollRevealText";
import { useLocale } from "./locale";

/**
 * The method section: a numbered list of steps, the current one marked as you
 * scroll. The sticky preview panel that used to sit beside it is gone — it
 * repeated the step you were already reading, in a box that rendered as an
 * empty gradient on the ink ground.
 *
 * Steps and headings are props so the service detail pages can pass their own
 * process rather than duplicating this layout. Service steps carry `checks`
 * (deliverables) instead of prose, so the panel falls back to those.
 */

export type ProcessStep = {
  n: string;
  h: string;
  /** Prose for the active-step panel. */
  p?: string;
  /** Deliverables, as the service pages store them. Used when `p` is absent. */
  checks?: string[];
  d: string;
};

const DEFAULTS: Record<Locale, { eyebrow: string; title: string; titleEm: string[]; steps: ProcessStep[] }> = {
  fr: {
    eyebrow: "Notre méthode",
    title: "Du premier appel\nà la mise en ligne.",
    titleEm: ["mise", "en", "ligne."],
    steps: [
      { n: "01", h: "Cadrage", p: "Un appel pour comprendre votre activité, vos clients et vos objectifs. Vous repartez avec un plan clair avant que quoi que ce soit ne commence.", d: "1–2 jours" },
      { n: "02", h: "Design", p: "Nous concevons votre site et l'affinons avec vous — ce que vous validez est exactement ce qui sera construit.", d: "3–5 jours" },
      { n: "03", h: "Développement", p: "Un site rapide, sécurisé et pensé pour le mobile, avec un point chaque semaine pour que vous sachiez toujours où en est le projet.", d: "1–3 semaines" },
      { n: "04", h: "Mise en ligne", p: "Nous publions le site, testons tout, connectons les statistiques et vous le remettons — avec un accompagnement qui continue après le lancement.", d: "1–2 jours" },
    ],
  },
  en: {
    eyebrow: "Our process",
    title: "From the first call\nto launch day.",
    titleEm: ["launch", "day."],
    steps: [
      { n: "01", h: "Discovery", p: "A call to understand your business, your customers and your goals. You leave with a clear plan before anything starts.", d: "1–2 days" },
      { n: "02", h: "Design", p: "We design your website and refine it with you: what you approve is exactly what gets built.", d: "3–5 days" },
      { n: "03", h: "Development", p: "A fast, secure, mobile-first website, with a check-in every week so you always know where the project stands.", d: "1–3 weeks" },
      { n: "04", h: "Launch", p: "We publish the site, test everything, connect analytics and hand it over, with support that continues after launch.", d: "1–2 days" },
    ],
  },
  ar: {
    eyebrow: "طريقتنا",
    title: "من أول اتصال\nإلى الإطلاق.",
    titleEm: ["الإطلاق."],
    steps: [
      { n: "01", h: "التحديد", p: "مكالمة لفهم نشاطك وعملائك وأهدافك. تخرج بخطة واضحة قبل أن يبدأ أي شيء.", d: "1–2 يوم" },
      { n: "02", h: "التصميم", p: "نصمّم موقعك ونحسّنه معك — ما تعتمده هو تماماً ما يُبنى.", d: "3–5 أيام" },
      { n: "03", h: "التطوير", p: "موقع سريع وآمن ومصمّم للهاتف أولاً، مع نقطة أسبوعية لتعرف دائماً أين وصل المشروع.", d: "1–3 أسابيع" },
      { n: "04", h: "الإطلاق", p: "ننشر الموقع، نختبر كل شيء، نربط الإحصاءات ونسلّمه لك، مع دعم يستمرّ بعد الإطلاق.", d: "1–2 يوم" },
    ],
  },
};

type Props = {
  eyebrow?: string;
  title?: string;
  titleEm?: string[];
  subtitle?: string;
  steps?: ProcessStep[];
  /** `ink` gives the section a dark ground, for pages that need a dark anchor. */
  tone?: "cream" | "ink";
};

/** The panel shows prose when a step has it, otherwise its deliverables. */
function proseFor(st: ProcessStep): string {
  if (st.p) return st.p;
  if (st.checks && st.checks.length) return st.checks.join(" · ");
  return "";
}

export function ProcessSection({ eyebrow, title, titleEm, subtitle, steps, tone = "cream" }: Props) {
  const d = tr(DEFAULTS, useLocale());
  eyebrow = eyebrow ?? d.eyebrow;
  title = title ?? d.title;
  titleEm = titleEm ?? d.titleEm;
  const list = steps ?? d.steps;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const nodes = root.querySelectorAll<HTMLElement>(".process-step");
    const processProgress = root.querySelector<HTMLElement>("#processProgress");

    const setActive = (i: number) => {
      nodes.forEach((s) => s.classList.remove("active"));
      if (nodes[i]) nodes[i].classList.add("active");
      if (processProgress && nodes[i]) {
        const cur = nodes[i];
        processProgress.style.height = cur.offsetTop + cur.offsetHeight + "px";
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(parseInt((e.target as HTMLElement).dataset.i || "0", 10));
        });
      },
      { threshold: 0.55 }
    );

    const cleanups: Array<() => void> = [];
    nodes.forEach((s) => {
      io.observe(s);
      const onEnter = () => setActive(parseInt(s.dataset.i || "0", 10));
      s.addEventListener("mouseenter", onEnter);
      cleanups.push(() => s.removeEventListener("mouseenter", onEnter));
    });

    return () => {
      io.disconnect();
      cleanups.forEach((c) => c());
    };
  }, [list]);

  return (
    <section ref={ref} id="process" className={tone === "ink" ? "process process-ink" : "theme-cream process"}>
      <div className="container">
        <div className="process-head reveal">
          <div>
            <span className="eyebrow line-eyebrow">{eyebrow}</span>
            <ScrollRevealText
              as="h2"
              className="h-section"
              style={{ marginTop: 14 }}
              text={title}
              em={titleEm}
              emClassName="hl-line"
            />
            {subtitle && (
              <p className="ic-sub" style={{ maxWidth: "52ch" }}>{subtitle}</p>
            )}
          </div>
        </div>

        <div className="process-wrap">
          <div className="process-steps">
            <div className="process-progress"><div className="process-progress-fill" id="processProgress"></div></div>
            {list.map((s, i) => (
              <div className={i === 0 ? "process-step active reveal" : "process-step reveal"} data-i={i} data-delay={i || undefined} key={s.n}>
                <div className="num">{s.n}</div>
                <div>
                  <h3>{s.h}</h3>
                  <p>{proseFor(s)}</p>
                </div>
                <div className="duration">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
