"use client";

import { tr } from "@/lib/i18n";
/**
 * Wevtex — Contact. Three sections: hero, contact, FAQ.
 *
 * Built in the homepage's design language, not the ported template's:
 * `eyebrow line-eyebrow` → `h-section` with `hl-line` (the lime underline
 * highlight) → `ic-sub`. Grounds alternate cream → ink → paper, the same
 * rhythm the homepage uses to mark the points where a visitor decides
 * something. No `page-hero`, no breadcrumb, no coloured serif accents —
 * those belong to the older pages and are what made this one look foreign.
 *
 * Shared by /contact and /en/contact; the FAQ arrives as a prop in the
 * page's language.
 */

import "../../app/wevtex-home.css";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ProjectBriefForm } from "./ProjectBriefForm";
import { useReveal } from "./useReveal";
import { useLocale } from "./locale";
import { EMAIL, EMAIL_URL, WHATSAPP_URL, auditWhatsAppUrl } from "@/lib/site-links";
import type { ContactFaq } from "@/lib/contact-content";

const WHATSAPP = (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
    <path d="M17.5 14.4c-.3-.15-1.74-.86-2-.96-.27-.1-.46-.15-.65.15-.2.29-.75.95-.92 1.15-.17.2-.34.22-.63.07-1.7-.85-2.82-1.52-3.94-3.44-.3-.51.3-.48.85-1.58.1-.2.05-.36-.02-.5-.08-.15-.65-1.58-.9-2.16-.23-.56-.47-.48-.65-.49h-.55c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.4 0 1.41 1.03 2.78 1.17 2.97.15.2 2.03 3.1 4.92 4.35 2.88 1.24 2.88.83 3.4.78.52-.05 1.69-.69 1.93-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34zM12 2.1A9.9 9.9 0 0 0 3.5 17l-1.32 4.82 4.94-1.3A9.9 9.9 0 1 0 12 2.1z" />
  </svg>
);

const T = {
  fr: {
    h1a: "Dites-nous ce que vous",
    h1b: "construisez. ",
    h1Em: "On le chiffre.",
    lede: "Votre demande de devis de site internet, d'application ou de campagne, en trois étapes et deux minutes. Vous recevez un premier avis, une idée claire du budget et un délai réaliste, sans engagement : le devis de création de site web est gratuit, partout au Maroc.",
    reachEyebrow: "Nous joindre",
    reachA: "Trois façons de",
    reachB: "nous ",
    reachEm: "joindre.",
    reachSub: "Le formulaire est le plus rapide : il nous donne tout ce qu'il faut pour vous répondre utilement dès le premier message.",
    hours: "Lun – Ven 09h00–18h00 · Sam 10h00–14h00",
    audit: "Audit téléphonique gratuit de 15 min",
    auditAfter: "si vous n'êtes pas encore prêt pour un devis.",
    faqA: "Avant de nous écrire, ",
    faqEm: "les réponses",
    faqSub: "Les réponses courtes aux questions qu'on nous pose avant le premier échange.",
    waH3: "Pas le temps du formulaire ?",
    waEm: "Écrivez-nous sur WhatsApp",
    waP: "Une vraie personne vous répond, en français ou en darija, pendant les horaires de bureau.",
    waBtn: "Écrire sur WhatsApp",
    privacy: "Vos informations restent confidentielles. Nous ne les partageons avec personne.",
  },
  en: {
    h1a: "Tell us what you're",
    h1b: "building. ",
    h1Em: "We'll price it.",
    lede: "Request a quote for a website, an app or a campaign in three steps and two minutes. You get a first opinion, a clear idea of the budget and a realistic timeline, with no commitment: the website quote is free, wherever you are in Morocco or abroad.",
    reachEyebrow: "Reach us",
    reachA: "Three ways to",
    reachB: "reach ",
    reachEm: "us.",
    reachSub: "The form is the fastest: it gives us everything we need to answer usefully from the very first message.",
    hours: "Mon – Fri 9am–6pm · Sat 10am–2pm (Morocco time)",
    audit: "Free 15-minute phone audit",
    auditAfter: "if you're not ready for a quote yet.",
    faqA: "Before you write, ",
    faqEm: "the answers",
    faqSub: "Short answers to the questions people ask us before the first conversation.",
    waH3: "No time for the form?",
    waEm: "Message us on WhatsApp",
    waP: "A real person answers, in English, French or Darija, during office hours.",
    waBtn: "Message us on WhatsApp",
    privacy: "Your details stay confidential. We never share them with anyone.",
  },
  ar: {
    h1a: "أخبرنا بما",
    h1b: "تريد بناءه. ",
    h1Em: "نحن نُسعّره.",
    lede: "اطلب عرض سعر لموقع أو تطبيق أو حملة إعلانية في ثلاث خطوات ودقيقتين. تصلك رؤية أولى، وفكرة واضحة عن الميزانية، وأجل واقعي، دون أيّ التزام: عرض سعر الموقع مجاني في كلّ المغرب.",
    reachEyebrow: "وسائل التواصل",
    reachA: "ثلاث طرق",
    reachB: "للتواصل ",
    reachEm: "معنا.",
    reachSub: "النموذج أسرعها: يمنحنا كلّ ما يلزم للردّ عليك بشكل مفيد منذ أوّل رسالة.",
    hours: "الإثنين – الجمعة 9:00–18:00 · السبت 10:00–14:00 (توقيت المغرب)",
    audit: "تدقيق هاتفي مجاني 15 دقيقة",
    auditAfter: "إن لم تكن مستعدّاً بعد لعرض سعر.",
    faqA: "قبل أن تكتب لنا، ",
    faqEm: "الإجابات",
    faqSub: "إجابات قصيرة عن الأسئلة المطروحة قبل أوّل محادثة.",
    waH3: "لا وقت للنموذج؟",
    waEm: "راسلنا على WhatsApp",
    waP: "يردّ عليك شخص حقيقي، بالعربية أو الفرنسية أو الدارجة، خلال ساعات العمل.",
    waBtn: "راسلنا على WhatsApp",
    privacy: "معلوماتك تبقى سرّية. لا نشاركها مع أحد.",
  },
};

export function ContactView({ faqs }: { faqs: ContactFaq[] }) {
  useReveal();
  const locale = useLocale();
  const t = tr(T, locale);

  return (
    <div className="wevtex mode-light">
      <SiteHeader current="contact" />

      <main id="main">

      {/* ===================== HERO ===================== */}
      <section className="theme-cream sec-first" style={{ paddingBottom: "clamp(60px, 9vh, 100px)" }}>
        <div className="container">
          <div className="reveal">
            <span className="eyebrow line-eyebrow">Contact</span>
            <h1 className="h-section" style={{ marginTop: 14 }}>
              {t.h1a}<br />
              {t.h1b}<em className="hl-line">{t.h1Em}</em>
            </h1>
            <p className="ic-sub wk-lede">
              {t.lede}
            </p>
          </div>
        </div>
      </section>

      {/* ===================== CONTACT =====================
          Ink ground with one white slab, the same pairing the homepage uses at
          pricing — the point on the page where a visitor decides something. */}
      <section className="contact-split" id="contact">
        <span className="cs-motif" aria-hidden></span>
        <div className="container">
          <div className="cs-grid">

            <div className="cs-left reveal">
              <span className="eyebrow line-eyebrow">{t.reachEyebrow}</span>
              <h2 className="h-section" style={{ marginTop: 18 }}>
                {t.reachA}<br />{t.reachB}<em className="hl-em">{t.reachEm}</em>
              </h2>
              <p className="cs-sub">
                {t.reachSub}
              </p>

              <div className="cs-channels">
                <a className="cs-chan" href={WHATSAPP_URL} target="_blank" rel="noopener">
                  <span className="cs-chan-ic">{WHATSAPP}</span>
                  <span className="cs-chan-tx"><b>WhatsApp</b></span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a className="cs-chan" href={EMAIL_URL}>
                  <span className="cs-chan-ic">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                  </span>
                  <span className="cs-chan-tx"><b>{EMAIL}</b></span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a className="cs-chan" href="tel:+212783180806">
                  <span className="cs-chan-ic">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1.1 1A16 16 0 014 5.1 1 1 0 015 4z" /></svg>
                  </span>
                  <span className="cs-chan-tx"><b>+212 783 180 806</b></span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>

              <p className="cs-hours">
                <span className="cs-dot" aria-hidden></span>
                {t.hours}
              </p>
            </div>

            <div className="cs-right reveal">
              <div className="cs-form-card">
                <ProjectBriefForm />
              </div>
              <p className="cs-audit">
                <a href={auditWhatsAppUrl(locale)} target="_blank" rel="noopener">
                  {t.audit}
                </a>{" "}
                {t.auditAfter}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="theme-paper faq-split" id="faq">
        <div className="container">
          <div className="faq-grid">
            <div className="faq-left reveal">
              <span className="eyebrow line-eyebrow">FAQ</span>
              <h2 className="h-section" style={{ marginTop: 14 }}>
                {t.faqA}<em className="hl-line">{t.faqEm}</em>
              </h2>
              <p className="ic-sub" style={{ marginTop: 14, textAlign: "left" }}>
                {t.faqSub}
              </p>
              <div className="faq-list-v2">
                {faqs.map((f, i) => (
                  <details className="faq-item-v2" key={i}>
                    <summary>
                      <span className="faq-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                      <span className="faq-q">{f.q}</span>
                      <span className="faq-plus" aria-hidden></span>
                    </summary>
                    <div className="faq-body">
                      <p>{f.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div className="faq-right reveal">
              <div className="wa-card">
                <span className="wa-card-motif" aria-hidden></span>
                <span className="wa-icon">{WHATSAPP}</span>
                <h3>{t.waH3}<br /><em>{t.waEm}</em></h3>
                <span className="wa-rule"></span>
                <p>{t.waP}</p>
                <a href={WHATSAPP_URL} className="wa-btn" target="_blank" rel="noopener">
                  {WHATSAPP}
                  {t.waBtn}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
              <div className="wa-privacy">
                <span className="wa-lock">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="9" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
                </span>
                {t.privacy}
              </div>
            </div>
          </div>
        </div>
      </section>
      </main>


      <SiteFooter />
    </div>
  );
}
