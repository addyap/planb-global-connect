import { SITE } from "./pages";

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqPage = (items: { q: string; a: string }[], lang: string) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: lang,
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

export const ORG_ID = `${SITE}/#organization`;

export const AREA_SERVED = [
  { "@type": "AdministrativeArea", name: "Var (83), France" },
  { "@type": "AdministrativeArea", name: "Alpes-Maritimes (06), France" },
  { "@type": "Country", name: "Monaco" },
];
