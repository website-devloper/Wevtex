"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useHomeContent } from "./useHomeContent";
import { useLocale, useLp } from "./locale";
import { localeLinks } from "@/lib/i18n-paths";
import { tr, LOCALE_LABEL, LOCALES } from "@/lib/i18n";
import { useCurrency } from "./currency";
import { CURRENCIES, CURRENCY_ORDER, type Currency } from "@/lib/currency";
import { WHATSAPP_URL, TEL_URL, PHONE_DISPLAY, EMAIL, EMAIL_URL, CONTACT_URL, servicePath, industryPath, socialUrl, HOME_URL, PORTFOLIO_URL, PRICING_URL } from "@/lib/site-links";

type Current = "services" | "work" | "reviews" | "pricing" | "contact";

type NavItem = { href: string; title: string; sub: string; icon: ReactNode };

const ic = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

/* Services — links to the real service detail pages (servicePath) */

/* Mega-menu icons, keyed to the shared SERVICES list by slug. */
const SERVICE_ICONS: Record<string, ReactNode> = {
  "website-creation": ic(<><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M2 9h20M8 21h8M12 17v4" /></>),
  "seo": ic(<><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.6-3.6" /><path d="M8 12.5l2.2-2.4 1.9 1.7 2.4-2.8" /></>),
  "local-seo": ic(<><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  "ads": ic(<><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" /><path d="M16 9.2a4 4 0 0 1 0 5.6" /><path d="M18.8 6.4a8 8 0 0 1 0 11.2" /></>),
  "mobile-apps": ic(<><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10.5 18.5h3" /></>),
  "desktop-apps": ic(<><rect x="2" y="4" width="20" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>),
  "custom-solutions": ic(<><rect x="7" y="7" width="10" height="10" rx="2.5" /><path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" /></>),
  "whatsapp-bots": ic(<><path d="M20.5 11.5a8 8 0 0 1-11.9 7L4 20l1.6-4.4A8 8 0 1 1 20.5 11.5z" /><path d="M9.5 11.5v.8M14.5 11.5v.8" /><path d="M9.8 15c1.4 1 3 1 4.4 0" /></>),
};

/* Industries — links to the real /industries/[slug] detail pages. Icons are
   shared; the labels come from the page's language below. */
const INDUSTRY_ICONS: Record<string, ReactNode> = {
  "ecommerce-retail": ic(<><path d="M3 9l1-4h16l1 4" /><path d="M3 9v11a1 1 0 001 1h16a1 1 0 001-1V9" /><path d="M9 21V13h6v8" /></>),
  "tourism-hospitality": ic(<><path d="M2 4v16" /><path d="M2 8h18a2 2 0 012 2v10" /><path d="M2 17h20" /><path d="M6 8v3" /></>),
  "professional-services": ic(<><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" /></>),
  "healthcare-wellness": ic(<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7z" />),
  "industry-logistics": ic(<path d="M2 20a2 2 0 002 2h16a2 2 0 002-2V8l-7 5V8l-7 5V4a2 2 0 00-2-2H4a2 2 0 00-2 2z" />),
  "education-elearning": ic(<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></>),
  "creative-media-tech": ic(<><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" /></>),
  "public-sector-ngos": ic(<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />),
};

const T = {
  fr: {
    based: "Basés à Casablanca, actifs dans tout le Maroc",
    available: "Disponibles pour de nouveaux projets",
    homeAria: "Wevtex — accueil",
    services: "Services",
    buildHead: "CONSTRUIRE",
    attractHead: "ATTIRER & CONVERTIR",
    sectors: "Secteurs",
    sectorsHead: "CHOISISSEZ VOTRE SECTEUR",
    work: "Réalisations",
    pricing: "Tarifs",
    contact: "Contact",
    quote: "Mon devis",
    closeMenu: "Fermer le menu",
    openMenu: "Ouvrir le menu",
    mainMenu: "Menu principal",
    build: "Construire",
    attract: "Attirer & convertir",
    allServices: "Tous les services",
    allSectors: "Tous les secteurs",
    /* Read out in the target language: the link carries lang="en". */
    switchLabel: "English version",
    industries: [
      ["ecommerce-retail", "E-commerce & commerce de détail", "Mode, beauté, maison, alimentaire"],
      ["tourism-hospitality", "Tourisme & hôtellerie", "Hôtels, agences de voyage, restaurants"],
      ["professional-services", "Services professionnels", "Droit, finance, immobilier, conseil"],
      ["healthcare-wellness", "Santé & bien-être", "Cliniques, salles de sport, thérapeutes"],
      ["industry-logistics", "Industrie & logistique", "BTP, production, transport"],
      ["education-elearning", "Éducation & e-learning", "Écoles, EdTech, centres de formation"],
      ["creative-media-tech", "Création, médias & tech", "SaaS, marketing, médias, artisans"],
      ["public-sector-ngos", "Secteur public & associations", "ONG, administrations, fondations"],
    ],
  },
  en: {
    based: "Based in Casablanca, working across Morocco",
    available: "Available for new projects",
    homeAria: "Wevtex — home",
    services: "Services",
    buildHead: "BUILD",
    attractHead: "ATTRACT & CONVERT",
    sectors: "Industries",
    sectorsHead: "CHOOSE YOUR INDUSTRY",
    work: "Portfolio",
    pricing: "Pricing",
    contact: "Contact",
    quote: "Get a quote",
    closeMenu: "Close menu",
    openMenu: "Open menu",
    mainMenu: "Main menu",
    build: "Build",
    attract: "Attract & convert",
    allServices: "All services",
    allSectors: "All industries",
    switchLabel: "Version française",
    industries: [
      ["ecommerce-retail", "E-commerce & retail", "Fashion, beauty, home, food"],
      ["tourism-hospitality", "Tourism & hospitality", "Hotels, riads, travel agencies, restaurants"],
      ["professional-services", "Professional services", "Law, finance, real estate, consulting"],
      ["healthcare-wellness", "Health & wellness", "Clinics, gyms, therapists"],
      ["industry-logistics", "Industry & logistics", "Construction, manufacturing, transport"],
      ["education-elearning", "Education & e-learning", "Schools, EdTech, training centers"],
      ["creative-media-tech", "Creative, media & tech", "SaaS, marketing, media, makers"],
      ["public-sector-ngos", "Public sector & NGOs", "NGOs, public bodies, foundations"],
    ],
  },
  ar: {
    based: "مقرنا الدار البيضاء، نعمل في كل المغرب",
    available: "متاحون لمشاريع جديدة",
    homeAria: "Wevtex — الرئيسية",
    services: "الخدمات",
    buildHead: "البناء",
    attractHead: "الجذب والتحويل",
    sectors: "القطاعات",
    sectorsHead: "اختر قطاعك",
    work: "أعمالنا",
    pricing: "الأسعار",
    contact: "اتصل بنا",
    quote: "طلب عرض سعر",
    closeMenu: "إغلاق القائمة",
    openMenu: "فتح القائمة",
    mainMenu: "القائمة الرئيسية",
    build: "البناء",
    attract: "الجذب والتحويل",
    allServices: "جميع الخدمات",
    allSectors: "جميع القطاعات",
    switchLabel: "اللغة",
    industries: [
      ["ecommerce-retail", "التجارة الإلكترونية والتجزئة", "الموضة، الجمال، المنزل، الأغذية"],
      ["tourism-hospitality", "السياحة والضيافة", "الفنادق، وكالات السفر، المطاعم"],
      ["professional-services", "الخدمات المهنية", "القانون، المالية، العقارات، الاستشارات"],
      ["healthcare-wellness", "الصحة والعافية", "العيادات، النوادي الرياضية، المعالجون"],
      ["industry-logistics", "الصناعة واللوجستيك", "البناء، التصنيع، النقل"],
      ["education-elearning", "التعليم والتعلم الإلكتروني", "المدارس، التقنية التعليمية، مراكز التدريب"],
      ["creative-media-tech", "الإبداع والإعلام والتقنية", "SaaS، التسويق، الإعلام، الحرفيون"],
      ["public-sector-ngos", "القطاع العام والجمعيات", "المنظمات غير الحكومية، الإدارات، المؤسسات"],
    ],
  },
} as const;

/** How each language names itself, for the switcher's labels. */
const ENDONYM: Record<string, string> = { fr: "Français", en: "English", ar: "العربية" };

/** Labels for the language-and-currency panel, per UI language. */
const LC_LABELS: Record<string, { title: string; lang: string; cur: string }> = {
  fr: { title: "Langue et devise", lang: "Langue", cur: "Devise" },
  en: { title: "Language and currency", lang: "Language", cur: "Currency" },
  ar: { title: "اللغة والعملة", lang: "اللغة", cur: "العملة" },
};

const lcCaret = (
  <svg className="lc-caret" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

function MegaItem({ item }: { item: NavItem }) {
  return (
    <a href={item.href} className="mega-item">
      <div className="mega-icon">{item.icon}</div>
      <div><strong>{item.title}</strong><span>{item.sub}</span></div>
    </a>
  );
}

function DrawerItem({ item, onPick }: { item: NavItem; onPick: () => void }) {
  return (
    <a href={item.href} className="mnav-item" onClick={onPick}>
      <div className="mnav-icon" aria-hidden>{item.icon}</div>
      <div className="mnav-text"><strong>{item.title}</strong><span>{item.sub}</span></div>
    </a>
  );
}

const chevron = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
);
const arrowRight = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const globe = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export function SiteHeader({ current }: { current?: Current }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<"services" | "secteurs" | null>(null);
  const [lcOpen, setLcOpen] = useState(false);
  const lcRef = useRef<HTMLDivElement>(null);
  const { currency, setCurrency } = useCurrency();
  const barRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const locale = useLocale();
  const t = tr(T, locale);
  const lp = useLp();
  const pathname = usePathname();
  const { SERVICES } = useHomeContent();
  const closeMenu = () => setMenuOpen(false);
  const togglePanel = (id: "services" | "secteurs") => setPanel((p) => (p === id ? null : id));

  /* Two columns, grouped by what the service does rather than by list order. */
  const toNav = (slugs: string[]): NavItem[] =>
    slugs.map((slug) => {
      const sv = SERVICES.find((x) => x.slug === slug)!;
      return { href: lp(servicePath(sv.slug)), title: sv.name, sub: sv.short, icon: SERVICE_ICONS[slug] };
    });
  const SERVICES_DEV = toNav(["website-creation", "mobile-apps", "desktop-apps", "custom-solutions"]);
  const SERVICES_SOL = toNav(["seo", "local-seo", "ads", "whatsapp-bots"]);
  const INDUSTRIES: NavItem[] = t.industries.map(([slug, title, sub]) => ({
    href: lp(industryPath(slug)),
    title,
    sub,
    icon: INDUSTRY_ICONS[slug],
  }));

  /* The same page in each other language, for the switcher. */
  const otherLangs = localeLinks(pathname || "/", locale);
  const lc = LC_LABELS[locale] ?? LC_LABELS.en;

  /* Close the language/currency panel on outside click or Escape. */
  useEffect(() => {
    if (!lcOpen) return;
    const onDown = (e: MouseEvent) => {
      if (lcRef.current && !lcRef.current.contains(e.target as Node)) setLcOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLcOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [lcOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const html = document.documentElement;
    // hang the drawer from the bar's bottom edge, wherever the utility bar left it
    const place = () => {
      const bottom = barRef.current?.getBoundingClientRect().bottom ?? 74;
      html.style.setProperty("--mnav-top", `${Math.round(bottom)}px`);
    };
    place();
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    html.classList.add("menu-open");
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); burgerRef.current?.focus(); }
    };
    const wide = window.matchMedia("(min-width: 1101px)");
    const onWide = () => { if (wide.matches) setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", place);
    wide.addEventListener("change", onWide);
    return () => {
      html.style.overflow = prevOverflow;
      html.classList.remove("menu-open");
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", place);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen, lenis]);

  return (
    <header className={scrolled ? "site-header scrolled" : "site-header"} id="siteHeader">
      {/* Tier 1 — utility bar: contact channels and availability. Collapses on scroll. */}
      <div className="header-topbar">
        <div className="header-topbar-inner">
          <div className="ht-group">
            <a href={EMAIL_URL} className="ht-link">
              {ic(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" /></>)}
              {EMAIL}
            </a>
            <span className="ht-divider" aria-hidden></span>
            <a href={TEL_URL} className="ht-link">
              {ic(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />)}
              {PHONE_DISPLAY}
            </a>
            <span className="ht-divider" aria-hidden></span>
            <span className="ht-link ht-static">
              {ic(<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>)}
              {t.based}
            </span>
          </div>
          <div className="ht-group">
            <span className="ht-status"><span className="ht-pulse" aria-hidden></span>{t.available}</span>
            <span className="ht-divider" aria-hidden></span>
            <a href={WHATSAPP_URL} className="ht-social" target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden><path d="M17.5 14.4c-.3-.15-1.74-.86-2-.96-.27-.1-.46-.15-.65.15-.2.29-.75.95-.92 1.15-.17.2-.34.22-.63.07-1.7-.85-2.82-1.52-3.94-3.44-.3-.51.3-.48.85-1.58.1-.2.05-.36-.02-.5-.08-.15-.65-1.58-.9-2.16-.23-.56-.47-.48-.65-.49h-.55c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.4 0 1.41 1.03 2.78 1.17 2.97.15.2 2.03 3.1 4.92 4.35 2.88 1.24 2.88.83 3.4.78.52-.05 1.69-.69 1.93-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34zM12 2.1A9.9 9.9 0 0 0 3.5 17l-1.32 4.82 4.94-1.3A9.9 9.9 0 1 0 12 2.1z" /></svg>
            </a>
            {socialUrl("LinkedIn") && (
            <a href={socialUrl("LinkedIn")} className="ht-social" target="_blank" rel="noopener" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.75-1.95C20.3 8.75 21 11 21 14.1V21h-4v-6c0-1.5-.03-3.4-2.1-3.4-2.1 0-2.4 1.6-2.4 3.3V21H9z" /></svg>
            </a>
            )}
            {socialUrl("Instagram") && (
            <a href={socialUrl("Instagram")} className="ht-social" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg>
            </a>
            )}
          </div>
        </div>
      </div>

      {/* Tier 2 — main navigation bar */}
      <div className="site-header-inner" ref={barRef}>
        <a href={lp(HOME_URL)} className="brand" aria-label={t.homeAria}>
          <Image
            className="brand-mark"
            src="/images/logo/wevtex-mark-light.png"
            alt=""
            width={512}
            height={512}
            priority
          />
        </a>

        <nav>
          <ul className="nav-links">
            <li className="has-mega">
              <button type="button" className={current === "services" ? "nav-label nav-label-btn current" : "nav-label nav-label-btn"} aria-haspopup="true">
                {t.services}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chevron"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="mega-dropdown">
                <div className="mega-cols">
                  <div className="mega-col">
                    <div className="mega-head">{t.buildHead}</div>
                    {SERVICES_DEV.map((s) => <MegaItem key={s.href} item={s} />)}
                  </div>
                  <div className="mega-col">
                    <div className="mega-head">{t.attractHead}</div>
                    {SERVICES_SOL.map((s) => <MegaItem key={s.href} item={s} />)}
                  </div>
                </div>
              </div>
            </li>
            <li className="has-mega">
              <a href={`${lp(HOME_URL)}#industries`} className="nav-label">
                {t.sectors}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chevron"><path d="M6 9l6 6 6-6" /></svg>
              </a>
              <div className="mega-dropdown secteurs-dropdown">
                <div className="mega-head">{t.sectorsHead}</div>
                <div className="mega-grid">
                  {INDUSTRIES.map((s) => <MegaItem key={s.href} item={s} />)}
                </div>
              </div>
            </li>
            <li>
              <a href={lp(PORTFOLIO_URL)} className={current === "work" ? "nav-label current" : "nav-label"}>{t.work}</a>
            </li>
            <li>
              <a href={lp(PRICING_URL)} className={current === "pricing" ? "nav-label current" : "nav-label"}>{t.pricing}</a>
            </li>
            <li>
              <a href={lp(CONTACT_URL)} className={current === "contact" ? "nav-label current" : "nav-label"}>{t.contact}</a>
            </li>
          </ul>
        </nav>

        <div className="nav-cta">
          {/* Language and currency: a globe trigger opens a panel with a
              language picker (navigates) and a currency picker (live). */}
          <div className="lang-switch-group has-lc" ref={lcRef}>
            <button
              type="button"
              className="lang-switch lang-trigger"
              aria-haspopup="dialog"
              aria-expanded={lcOpen}
              aria-label={lc.title}
              title={lc.title}
              onClick={() => setLcOpen((o) => !o)}
            >
              {globe}
              <span>{LOCALE_LABEL[locale]}</span>
              <svg className={lcOpen ? "lang-chevron is-open" : "lang-chevron"} viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {lcOpen && (
              <div className="lc-panel" role="dialog" aria-label={lc.title}>
                <div className="lc-title">{lc.title}</div>

                <div className="lc-field">
                  <label className="lc-label" htmlFor="lc-lang">{lc.lang}</label>
                  <div className="lc-select-wrap">
                    <select
                      id="lc-lang"
                      className="lc-select"
                      value={locale}
                      onChange={(e) => {
                        const l = e.target.value;
                        if (l === locale) return;
                        const href = otherLangs.find((o) => o.locale === l)?.href;
                        if (href) window.location.assign(href);
                      }}
                    >
                      {LOCALES.map((l) => (
                        <option key={l} value={l} lang={l}>{ENDONYM[l]}</option>
                      ))}
                    </select>
                    {lcCaret}
                  </div>
                </div>

                <div className="lc-field">
                  <label className="lc-label" htmlFor="lc-cur">{lc.cur}</label>
                  <div className="lc-select-wrap">
                    <select
                      id="lc-cur"
                      className="lc-select"
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value as Currency)}
                    >
                      {CURRENCY_ORDER.map((c) => (
                        <option key={c} value={c}>{CURRENCIES[c].name[locale]}</option>
                      ))}
                    </select>
                    {lcCaret}
                  </div>
                </div>
              </div>
            )}
          </div>
          <a href={lp(CONTACT_URL)} className="btn btn-primary">
            {t.quote}
            <svg className="arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 9L9 3M9 3H4M9 3V8" />
            </svg>
          </a>
        </div>

        <button
          ref={burgerRef}
          type="button"
          className="nav-burger"
          aria-expanded={menuOpen}
          aria-controls="mnav"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="nav-burger-bars" aria-hidden><i /><i /><i /></span>
        </button>
      </div>

      {/* Drawer — the whole nav, for widths where the hover mega menus can't work */}
      <div id="mnav" className={menuOpen ? "mnav open" : "mnav"} data-lenis-prevent>
        <div className="mnav-inner">
          <nav aria-label={t.mainMenu}>
            <button
              type="button"
              className={current === "services" ? "mnav-row current" : "mnav-row"}
              aria-expanded={panel === "services"}
              aria-controls="mnav-services"
              onClick={() => togglePanel("services")}
            >
              {t.services}
              {chevron}
            </button>
            <div id="mnav-services" className={panel === "services" ? "mnav-panel open" : "mnav-panel"}>
              <div>
                <div className="mnav-panel-body">
                  <div className="mnav-head">{t.build}</div>
                  <div className="mnav-grid">
                    {SERVICES_DEV.map((s) => <DrawerItem key={s.href} item={s} onPick={closeMenu} />)}
                  </div>
                  <div className="mnav-head">{t.attract}</div>
                  <div className="mnav-grid">
                    {SERVICES_SOL.map((s) => <DrawerItem key={s.href} item={s} onPick={closeMenu} />)}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="mnav-row"
              aria-expanded={panel === "secteurs"}
              aria-controls="mnav-secteurs"
              onClick={() => togglePanel("secteurs")}
            >
              {t.sectors}
              {chevron}
            </button>
            <div id="mnav-secteurs" className={panel === "secteurs" ? "mnav-panel open" : "mnav-panel"}>
              <div>
                <div className="mnav-panel-body">
                  <div className="mnav-grid">
                    {INDUSTRIES.map((s) => <DrawerItem key={s.href} item={s} onPick={closeMenu} />)}
                  </div>
                  <a href={`${lp(HOME_URL)}#industries`} className="mnav-all" onClick={closeMenu}>{t.allSectors} {arrowRight}</a>
                </div>
              </div>
            </div>

            <a href={lp(PORTFOLIO_URL)} className={current === "work" ? "mnav-row current" : "mnav-row"} onClick={closeMenu}>{t.work}</a>
            <a href={lp(PRICING_URL)} className={current === "pricing" ? "mnav-row current" : "mnav-row"} onClick={closeMenu}>{t.pricing}</a>
            <a href={lp(CONTACT_URL)} className={current === "contact" ? "mnav-row current" : "mnav-row"} onClick={closeMenu}>{t.contact}</a>
          </nav>

          <div className="mnav-foot">
            <a href={lp(CONTACT_URL)} className="btn btn-primary" onClick={closeMenu}>
              {t.quote}
              <svg className="arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 9L9 3M9 3H4M9 3V8" />
              </svg>
            </a>
            <div className="mnav-contact">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.5 14.4c-.3-.15-1.74-.86-2-.96-.27-.1-.46-.15-.65.15-.2.29-.75.95-.92 1.15-.17.2-.34.22-.63.07-1.7-.85-2.82-1.52-3.94-3.44-.3-.51.3-.48.85-1.58.1-.2.05-.36-.02-.5-.08-.15-.65-1.58-.9-2.16-.23-.56-.47-.48-.65-.49h-.55c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.4 0 1.41 1.03 2.78 1.17 2.97.15.2 2.03 3.1 4.92 4.35 2.88 1.24 2.88.83 3.4.78.52-.05 1.69-.69 1.93-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34zM12 2.1A9.9 9.9 0 0 0 3.5 17l-1.32 4.82 4.94-1.3A9.9 9.9 0 1 0 12 2.1z" /></svg>
                WhatsApp
              </a>
              <a href={TEL_URL}>
                {ic(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />)}
                {PHONE_DISPLAY}
              </a>
              <a href={EMAIL_URL}>
                {ic(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" /></>)}
                {EMAIL}
              </a>
            </div>
            <span className="mnav-status"><span className="ht-pulse" aria-hidden></span>{t.available}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
