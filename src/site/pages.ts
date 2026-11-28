// The single list of the site's pages. The router (App.tsx), the build-time prerender,
// the sitemap, the 404 middleware and the hreflang tags are all generated from it, so a
// page added here exists everywhere at once. Keep this file free of React and browser
// code: the Edge middleware and the Node build scripts import it too.

/** Languages with their own indexed URLs. English is unprefixed; the others live under /<lang>. */
export type Lang = "en" | "fr" | "de" | "nl";
export const PREFIXED_LANGS = ["fr", "de", "nl"] as const satisfies readonly Lang[];
export const INDEXED_LANGS: Lang[] = ["en", ...PREFIXED_LANGS];
export const isPrefixedLang = (l: string | undefined): l is Exclude<Lang, "en"> =>
  (PREFIXED_LANGS as readonly string[]).includes(l ?? "");

export const SITE = "https://www.planb-concept.com";

type Slugs = Record<Lang, string>;

// Order matches `services.items` in the locale files (the homepage cards).
export const SERVICES = [
  { key: "owners-representative", slugs: { en: "owners-representative", fr: "representant-maitre-ouvrage", de: "bauherrenvertretung", nl: "vertegenwoordiging-opdrachtgever" } },
  { key: "villa-renovation", slugs: { en: "villa-renovation", fr: "renovation-villa", de: "villa-renovierung", nl: "villa-renovatie" } },
  { key: "new-build", slugs: { en: "new-build", fr: "construction-neuve", de: "neubau", nl: "nieuwbouw" } },
  { key: "construction-advisory", slugs: { en: "construction-advisory", fr: "conseil-construction", de: "bauberatung", nl: "bouwadvies" } },
  { key: "site-monitoring", slugs: { en: "site-monitoring", fr: "suivi-de-chantier", de: "bauueberwachung", nl: "bouwtoezicht" } },
  { key: "bilingual-liaison", slugs: { en: "bilingual-liaison", fr: "interface-bilingue", de: "sprachliche-vermittlung", nl: "taalbemiddeling" } },
] as const satisfies readonly { key: string; slugs: Slugs }[];
export type ServiceKey = (typeof SERVICES)[number]["key"];

// Town (or cluster) pages. Same slug in every language: these are place names.
export const AREAS = ["saint-tropez", "cannes", "antibes", "nice", "mougins", "monaco"] as const;
export type AreaKey = (typeof AREAS)[number];

export const GUIDES = [
  {
    key: "renovating-in-france",
    slugs: {
      en: "renovating-property-in-france-foreign-owner",
      fr: "renover-un-bien-en-france-proprietaire-etranger",
      de: "renovierung-in-frankreich-auslaendische-eigentuemer",
      nl: "renoveren-in-frankrijk-buitenlandse-eigenaar",
    },
  },
  {
    key: "planning-permission",
    slugs: {
      en: "french-planning-permission-explained",
      fr: "permis-de-construire-ou-declaration-prealable",
      de: "baugenehmigung-in-frankreich",
      nl: "bouwvergunning-in-frankrijk",
    },
  },
  {
    key: "checking-a-builder",
    slugs: {
      en: "how-to-check-a-french-builder",
      fr: "comment-verifier-une-entreprise-du-batiment",
      de: "franzoesische-handwerker-pruefen",
      nl: "franse-aannemer-controleren",
    },
  },
  {
    key: "who-does-what",
    slugs: {
      en: "architect-maitre-doeuvre-owners-representative",
      fr: "architecte-maitre-doeuvre-maitre-douvrage-delegue",
      de: "architekt-maitre-doeuvre-bauherrenvertreter",
      nl: "architect-maitre-doeuvre-bouwbegeleider",
    },
  },
] as const satisfies readonly { key: string; slugs: Slugs }[];
export type GuideKey = (typeof GUIDES)[number]["key"];

/** Localized folder names. */
const SEG = {
  services: { en: "services", fr: "services", de: "leistungen", nl: "diensten" },
  areas: { en: "areas", fr: "secteurs", de: "regionen", nl: "regios" },
  guides: { en: "guides", fr: "guides", de: "ratgeber", nl: "gidsen" },
  questionnaire: { en: "questionnaire", fr: "questionnaire", de: "fragebogen", nl: "vragenlijst" },
} satisfies Record<string, Slugs>;

const prefix = (lang: Lang) => (lang === "en" ? "" : `/${lang}`);
const inAllLangs = (rest: (lang: Lang) => string): Record<Lang, string> =>
  Object.fromEntries(INDEXED_LANGS.map((l) => [l, `${prefix(l)}${rest(l)}` || "/"])) as Record<Lang, string>;

export type PageKind = "home" | "questionnaire" | "service" | "area" | "guides" | "guide" | "legal";

export type PageDef = {
  id: string;
  kind: PageKind;
  /** Service, area or guide key, for the templates. */
  key?: string;
  /** URL per language. Legal pages are French-only and keep their unprefixed URL. */
  paths: Partial<Record<Lang, string>>;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
  /** Files whose content ends up on the page: the sitemap's lastmod is their last commit. */
  sources: string[];
};

const LOCALES = ["src/i18n/locales"];

export const PAGES: PageDef[] = [
  {
    id: "home",
    kind: "home",
    paths: inAllLangs(() => ""),
    changefreq: "monthly",
    priority: "1.0",
    sources: ["index.html", "src/pages/Index.tsx", "src/components/sections", ...LOCALES],
  },
  {
    id: "questionnaire",
    kind: "questionnaire",
    paths: inAllLangs((l) => `/${SEG.questionnaire[l]}`),
    changefreq: "monthly",
    priority: "0.6",
    sources: ["src/pages/QuestionnairePage.tsx", "src/components/sections/Questionnaire.tsx", ...LOCALES],
  },
  ...SERVICES.map(
    (s): PageDef => ({
      id: `service:${s.key}`,
      kind: "service",
      key: s.key,
      paths: inAllLangs((l) => `/${SEG.services[l]}/${s.slugs[l]}`),
      changefreq: "monthly",
      priority: "0.9",
      sources: ["src/pages/ServicePage.tsx", "src/components/landing", "src/i18n/pages", ...LOCALES],
    })
  ),
  ...AREAS.map(
    (a): PageDef => ({
      id: `area:${a}`,
      kind: "area",
      key: a,
      paths: inAllLangs((l) => `/${SEG.areas[l]}/${a}`),
      changefreq: "monthly",
      priority: "0.8",
      sources: ["src/pages/AreaPage.tsx", "src/components/landing", "src/i18n/pages", ...LOCALES],
    })
  ),
  {
    id: "guides",
    kind: "guides",
    paths: inAllLangs((l) => `/${SEG.guides[l]}`),
    changefreq: "monthly",
    priority: "0.7",
    sources: ["src/pages/GuidesPage.tsx", "src/i18n/guides", ...LOCALES],
  },
  ...GUIDES.map(
    (g): PageDef => ({
      id: `guide:${g.key}`,
      kind: "guide",
      key: g.key,
      paths: inAllLangs((l) => `/${SEG.guides[l]}/${g.slugs[l]}`),
      changefreq: "monthly",
      priority: "0.7",
      sources: ["src/pages/GuidePage.tsx", "src/components/landing", "src/i18n/guides", ...LOCALES],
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

/** A page exists in every indexed language (legal pages don't). */
export const isMultilingual = (page: PageDef) => INDEXED_LANGS.every((l) => Boolean(page.paths[l]));

/** URL of a page in a language, falling back to the version that exists. */
export const pathFor = (id: string, lang: Lang): string => {
  const page = PAGES.find((p) => p.id === id);
  if (!page) throw new Error(`Unknown page id: ${id}`);
  return page.paths[lang] ?? page.paths.en ?? page.paths.fr!;
};

/**
 * Which language version a URL is: "fr" / "de" / "nl" under their prefix (always shown in
 * that language), "en" on the unprefixed URL of a multilingual page (English for search
 * engines; visitors whose browser is in sv, da, no or ru still get the UI in theirs, and
 * fr/de/nl visitors are sent to their language's URL), null where the URL doesn't decide
 * (legal pages, unknown URLs).
 */
export const urlLang = (pathname: string): Lang | null => {
  const p = normalizePath(pathname);
  const first = p.split("/")[1];
  if (isPrefixedLang(first)) return first;
  const hit = findPage(p);
  return hit && isMultilingual(hit.page) ? "en" : null;
};

/** Every URL that serves a real page (for the middleware's 404 check and the prerender). */
export const ALL_PATHS: string[] = PAGES.flatMap((p) => Object.values(p.paths) as string[]);
