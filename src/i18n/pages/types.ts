// Copy for the service and area pages. Kept out of the main locale files so it only ships
// with those pages' chunks, not with the homepage. EN and FR only: visitors browsing in the
// other UI languages see the English version of these pages.
import type { AreaKey, ServiceKey } from "@/site/pages";

export type ContentSection = { h: string; p?: string[]; list?: string[] };

export type ServiceContent = {
  /** Short name for links and breadcrumbs. */
  name: string;
  /** One line for link cards on other pages. */
  teaser: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: ContentSection[];
  faq: { q: string; a: string }[];
};

export type AreaContent = {
  name: string;
  teaser: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: ContentSection[];
  /** Communes covered from this page, shown as a list. */
  communes: string[];
};

export type PagesCopy = {
  ui: {
    home: string;
    services: string;
    areas: string;
    serviceEyebrow: string;
    areaEyebrow: string;
    cta: string;
    faqTitle: string;
    otherServices: string;
    servicesInArea: string;
    areasTitle: string;
    otherAreas: string;
    communesTitle: string;
    learnMore: string;
    /** Link card to the guides index, shown on service pages. */
    guidesTitle: string;
    guidesName: string;
    guidesTeaser: string;
  };
  services: Record<ServiceKey, ServiceContent>;
  areas: Record<AreaKey, AreaContent>;
};
