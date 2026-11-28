import { useMemo } from "react";
import { SEO } from "@/components/SEO";
import {
  LandingBody,
  LandingFAQ,
  LandingHero,
  LandingLayout,
  LandingLinks,
  ProjectCTA,
} from "@/components/landing/LandingLayout";
import { useGuidesCopy } from "@/i18n/guides";
import { GUIDES_UPDATED } from "@/i18n/guides/types";
import { usePagesCopy } from "@/i18n/pages";
import { GUIDES, SITE, type GuideKey } from "@/site/pages";
import { ORG_ID, breadcrumb, faqPage } from "@/site/jsonld";
import { useLinkLang, useLocalePath } from "@/site/locale";

const GuidePage = ({ guideKey }: { guideKey: string }) => {
  const copy = useGuidesCopy();
  const pages = usePagesCopy();
  const lang = useLinkLang();
  const lp = useLocalePath();
  const key = guideKey as GuideKey;
  const g = copy.guides[key];
  const path = lp(`guide:${key}`);

  const jsonLd = useMemo(
    () => [
      breadcrumb([
        { name: copy.ui.home, path: lp("home") },
        { name: copy.ui.guides, path: lp("guides") },
        { name: g.name, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${SITE}${path}#article`,
        mainEntityOfPage: `${SITE}${path}`,
        headline: g.h1,
        description: g.metaDescription,
        inLanguage: lang,
        dateModified: GUIDES_UPDATED,
        author: { "@id": `${SITE}/#anthony-gratton` },
        publisher: { "@id": ORG_ID },
        image: `${SITE}/og-image.png`,
      },
      faqPage(g.faq, lang),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, lang]
  );

  return (
    <LandingLayout>
      <SEO title={g.metaTitle} description={g.metaDescription} type="article" jsonLd={jsonLd} />
      <LandingHero
        crumbs={[{ name: copy.ui.home, to: lp("home") }, { name: copy.ui.guides, to: lp("guides") }, { name: g.name }]}
        eyebrow={copy.ui.eyebrow}
        title={g.h1}
        lead={g.lead}
        ctaLabel={copy.ui.cta}
      />
      <LandingBody
        sections={g.sections}
        note={`${copy.ui.updated}. ${copy.ui.disclaimer}`}
      />
      <LandingFAQ title={copy.ui.faqTitle} items={g.faq} />
      <ProjectCTA />
      <LandingLinks
        title={copy.ui.relatedServices}
        links={g.related.map((s) => ({
          to: lp(`service:${s}`),
          name: pages.services[s].name,
          text: pages.services[s].teaser,
        }))}
      />
      <LandingLinks
        title={copy.ui.otherGuides}
        links={GUIDES.filter((x) => x.key !== key).map((x) => ({
          to: lp(`guide:${x.key}`),
          name: copy.guides[x.key].name,
          text: copy.guides[x.key].teaser,
        }))}
      />
    </LandingLayout>
  );
};

export default GuidePage;
