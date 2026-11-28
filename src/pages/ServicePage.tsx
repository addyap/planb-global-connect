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
import { usePagesCopy } from "@/i18n/pages";
import { AREAS, SERVICES, SITE, type ServiceKey } from "@/site/pages";
import { AREA_SERVED, ORG_ID, breadcrumb, faqPage } from "@/site/jsonld";
import { useLinkLang, useLocalePath } from "@/site/locale";

const ServicePage = ({ serviceKey }: { serviceKey: string }) => {
  const copy = usePagesCopy();
  const lang = useLinkLang();
  const lp = useLocalePath();
  const key = serviceKey as ServiceKey;
  const c = copy.services[key];
  const path = lp(`service:${key}`);

  const jsonLd = useMemo(
    () => [
      breadcrumb([
        { name: copy.ui.home, path: lp("home") },
        { name: copy.ui.services, path: lp("home", "services") },
        { name: c.name, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE}${path}#service`,
        url: `${SITE}${path}`,
        name: c.name,
        serviceType: c.name,
        description: c.metaDescription,
        provider: { "@id": ORG_ID },
        areaServed: AREA_SERVED,
        inLanguage: lang,
      },
      faqPage(c.faq, lang),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, lang]
  );

  return (
    <LandingLayout>
      <SEO title={c.metaTitle} description={c.metaDescription} jsonLd={jsonLd} />
      <LandingHero
        crumbs={[{ name: copy.ui.home, to: lp("home") }, { name: copy.ui.services, to: lp("home", "services") }, { name: c.name }]}
        eyebrow={copy.ui.serviceEyebrow}
        title={c.h1}
        lead={c.lead}
        ctaLabel={copy.ui.cta}
      />
      <LandingBody sections={c.sections} />
      <LandingFAQ title={copy.ui.faqTitle} items={c.faq} />
      <ProjectCTA />
      <LandingLinks
        title={copy.ui.otherServices}
        links={SERVICES.filter((s) => s.key !== key).map((s) => ({
          to: lp(`service:${s.key}`),
          name: copy.services[s.key].name,
          text: copy.services[s.key].teaser,
        }))}
      />
      <LandingLinks
        title={copy.ui.guidesTitle}
        links={[{ to: lp("guides"), name: copy.ui.guidesName, text: copy.ui.guidesTeaser }]}
      />
      <LandingLinks
        title={copy.ui.areasTitle}
        links={AREAS.map((a) => ({ to: lp(`area:${a}`), name: copy.areas[a].name }))}
      />
    </LandingLayout>
  );
};

export default ServicePage;
