import { useMemo } from "react";
import { SEO } from "@/components/SEO";
import { LandingHero, LandingLayout, LandingLinks, ProjectCTA } from "@/components/landing/LandingLayout";
import { useGuidesCopy } from "@/i18n/guides";
import { GUIDES, SITE } from "@/site/pages";
import { breadcrumb } from "@/site/jsonld";
import { useLocalePath } from "@/site/locale";

/** Index of the guides. */
const GuidesPage = () => {
  const copy = useGuidesCopy();
  const lp = useLocalePath();

  const jsonLd = useMemo(
    () => [
      breadcrumb([
        { name: copy.ui.home, path: lp("home") },
        { name: copy.ui.guides, path: lp("guides") },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: GUIDES.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE}${lp(`guide:${g.key}`)}`,
          name: copy.guides[g.key].h1,
        })),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [copy]
  );

  return (
    <LandingLayout>
      <SEO title={copy.ui.hubMetaTitle} description={copy.ui.hubMetaDescription} jsonLd={jsonLd} />
      <LandingHero
        crumbs={[{ name: copy.ui.home, to: lp("home") }, { name: copy.ui.guides }]}
        eyebrow={copy.ui.eyebrow}
        title={copy.ui.hubTitle}
        lead={copy.ui.hubLead}
        ctaLabel={copy.ui.cta}
      />
      <LandingLinks
        title={copy.ui.guides}
        links={GUIDES.map((g) => ({
          to: lp(`guide:${g.key}`),
          name: copy.guides[g.key].h1,
          text: copy.guides[g.key].teaser,
        }))}
      />
      <ProjectCTA />
    </LandingLayout>
  );
};

export default GuidesPage;
