// The single list of the site's pages. The router (App.tsx), the build-time prerender,
// the sitemap, the 404 middleware and the hreflang tags are all generated from it, so a
// page added here exists everywhere at once. Keep this file free of React and browser
// code: the Edge middleware and the Node build scripts import it too.

export type Lang = "en" | "fr";
export const SITE = "https://www.planb-concept.com";

// Order matches `services.items` in the locale files (the homepage cards).
export const SERVICES = [
  { key: "owners-representative", fr: "representant-maitre-ouvrage" },
  { key: "villa-renovation", fr: "renovation-villa" },
  { key: "new-build", fr: "construction-neuve" },
  { key: "construction-advisory", fr: "conseil-construction" },
  { key: "site-monitoring", fr: "suivi-de-chantier" },
  { key: "bilingual-liaison", fr: "interface-bilingue" },
] as const;
export type ServiceKey = (typeof SERVICES)[number]["key"];

// Town (or cluster) pages. Same slug in both languages: these are place names.
export const AREAS = ["saint-tropez", "cannes", "antibes", "nice", "mougins", "monaco"] as const;
export type AreaKey = (typeof AREAS)[number];

export type PageKind = "home" | "questionnaire" | "service" | "area" | "legal";

export type PageDef = {
  id: string;
  kind: PageKind;
  /** Service or area key, for the templates. */
  key?: string;
  /** URL per language. Legal pages are French-only and keep their unprefixed URL. */
  paths: Partial<Record<Lang, string>>;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
  /** Files whose content ends up on the page: the sitemap's lastmod is their last commit. */
  sources: string[];
};

const LOCALES = ["src/i18n/locales/en.ts", "src/i18n/locales/fr.ts"];

export const PAGES: PageDef[] = [
  {
    id: "home",
    kind: "home",
    paths: { en: "/", fr: "/fr" },
    changefreq: "monthly",
    priority: "1.0",
    sources: ["index.html", "src/pages/Index.tsx", "src/components/sections", ...LOCALES],
  },
  {
    id: "questionnaire",
    kind: "questionnaire",
    paths: { en: "/questionnaire", fr: "/fr/questionnaire" },
    changefreq: "monthly",
    priority: "0.6",
    sources: ["src/pages/QuestionnairePage.tsx", "src/components/sections/Questionnaire.tsx", ...LOCALES],
  },
  ...SERVICES.map(
    (s): PageDef => ({
      id: `service:${s.key}`,
      kind: "service",
      key: s.key,
      paths: { en: `/services/${s.key}`, fr: `/fr/services/${s.fr}` },
      changefreq: "monthly",
      priority: "0.9",
      sources: ["src/pages/ServicePage.tsx", "src/i18n/pages", ...LOCALES],
    })
  ),
  ...AREAS.map(
    (a): PageDef => ({
      id: `area:${a}`,
      kind: "area",
      key: a,
      paths: { en: `/areas/${a}`, fr: `/fr/secteurs/${a}` },
      changefreq: "monthly",
      priority: "0.8",
      sources: ["src/pages/AreaPage.tsx", "src/i18n/pages", ...LOCALES],
    })
  ),
  {
    id: "mentions-legales",
    kind: "legal",
    paths: { fr: "/mentions-legales" },
    changefreq: "yearly",
    priority: "0.3",
    sources: ["src/pages/MentionsLegales.tsx"],
  },
  {
    id: "politique-de-confidentialite",
    kind: "legal",
    paths: { fr: "/politique-de-confidentialite" },
    changefreq: "yearly",
    priority: "0.3",
    sources: ["src/pages/PolitiqueConfidentialite.tsx"],
  },
  {
    id: "cgu",
    kind: "legal",
    paths: { fr: "/cgu" },
    changefreq: "yearly",
    priority: "0.3",
    sources: ["src/pages/CGU.tsx"],
  },
];

export const normalizePath = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

/** The page a URL belongs to, and which language version it is. */
export const findPage = (pathname: string): { page: PageDef; lang: Lang } | undefined => {
  const p = normalizePath(pathname);
  for (const page of PAGES) {
    for (const lang of Object.keys(page.paths) as Lang[]) {
      if (page.paths[lang] === p) return { page, lang };
    }
  }
  return undefined;
};

/** A page exists in both languages (legal pages don't). */
export const isBilingual = (page: PageDef) => Boolean(page.paths.en && page.paths.fr);

/** URL of a page in a language, falling back to the version that exists. */
export const pathFor = (id: string, lang: Lang): string => {
  const page = PAGES.find((p) => p.id === id);
  if (!page) throw new Error(`Unknown page id: ${id}`);
  return page.paths[lang] ?? page.paths.en ?? page.paths.fr!;
};

/**
 * Which language version a URL is: "fr" under /fr (always shown in French), "en" on the
 * unprefixed URL of a bilingual page (English for search engines; visitors whose browser
 * is in one of the other UI languages — nl, de, sv, da, no, ru — still get theirs, and
 * French visitors are sent to the /fr version), null where the URL doesn't decide (legal
 * pages, unknown URLs).
 */
export const urlLang = (pathname: string): Lang | null => {
  const p = normalizePath(pathname);
  if (p === "/fr" || p.startsWith("/fr/")) return "fr";
  const hit = findPage(p);
  return hit && isBilingual(hit.page) ? "en" : null;
};

/** Every URL that serves a real page (for the middleware's 404 check and the prerender). */
export const ALL_PATHS: string[] = PAGES.flatMap((p) => Object.values(p.paths) as string[]);
