import { useMemo } from "react";
import { SEO } from "@/components/SEO";
import { LandingBody, LandingHero, LandingLayout, LandingLinks, ProjectCTA } from "@/components/landing/LandingLayout";
import { usePagesCopy } from "@/i18n/pages";
import { AREAS, SERVICES, SITE, type AreaKey } from "@/site/pages";
import { ORG_ID, breadcrumb } from "@/site/jsonld";
import { useLinkLang, useLocalePath } from "@/site/locale";

const AreaPage = ({ areaKey }: { areaKey: string }) => {
  const copy = usePagesCopy();
  const lang = useLinkLang();
  const lp = useLocalePath();
  const key = areaKey as AreaKey;
  const c = copy.areas[key];
  const path = lp(`area:${key}`);

  const jsonLd = useMemo(
    () => [
      breadcrumb([
        { name: copy.ui.home, path: lp("home") },
        { name: copy.ui.areas, path: lp("home", "area") },
        { name: c.name, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}${path}#service`,
        url: `${SITE}${path}`,
        name: c.h1,
        serviceType: "Construction project management",
        description: c.metaDescription,
        provider: { "@id": ORG_ID },
        areaServed: c.communes.map((name) => ({ "@type": "Place", name })),
        inLanguage: lang,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, lang]
  );

  return (
    <LandingLayout>
      <SEO title={c.metaTitle} description={c.metaDescription} jsonLd={jsonLd} />
      <LandingHero
        crumbs={[{ name: copy.ui.home, to: lp("home") }, { name: copy.ui.areas, to: lp("home", "area") }, { name: c.name }]}
        eyebrow={copy.ui.areaEyebrow}
        title={c.h1}
        lead={c.lead}
        ctaLabel={copy.ui.cta}
      />
      <LandingBody
        sections={[...c.sections, { h: copy.ui.communesTitle, p: [c.communes.join(" · ")] }]}
      />
      <ProjectCTA />
      <LandingLinks
        title={copy.ui.servicesInArea.replace("{{area}}", c.name)}
        links={SERVICES.map((s) => ({
          to: lp(`service:${s.key}`),
          name: copy.services[s.key].name,
          text: copy.services[s.key].teaser,
        }))}
      />
      <LandingLinks
        title={copy.ui.otherAreas}
        links={AREAS.filter((a) => a !== key).map((a) => ({ to: lp(`area:${a}`), name: copy.areas[a].name }))}
      />
    </LandingLayout>
  );
};

export default AreaPage;
