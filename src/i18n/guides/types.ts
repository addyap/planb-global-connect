// Copy for the guides (src/pages/GuidePage.tsx and GuidesPage.tsx). Kept out of the main
// locale files so it only ships with the guide pages' chunks.
import type { ContentSection } from "@/i18n/pages/types";
import type { GuideKey, ServiceKey } from "@/site/pages";

/** Bump when the guides' substance changes (shown on the page and in Article structured data). */
export const GUIDES_UPDATED = "2026-11-28";

export type GuideContent = {
  /** Short title for cards and breadcrumbs. */
  name: string;
  teaser: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: ContentSection[];
  faq: { q: string; a: string }[];
  /** Services to suggest at the end of the guide. */
  related: ServiceKey[];
};

export type GuidesCopy = {
  ui: {
    home: string;
    guides: string;
    eyebrow: string;
    hubTitle: string;
    hubLead: string;
    hubMetaTitle: string;
    hubMetaDescription: string;
    /** "Last updated 28 November 2026" — keep in step with GUIDES_UPDATED. */
    updated: string;
    disclaimer: string;
    faqTitle: string;
    relatedServices: string;
    otherGuides: string;
    cta: string;
  };
  guides: Record<GuideKey, GuideContent>;
};
