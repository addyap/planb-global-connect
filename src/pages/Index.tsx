import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhyPlanB } from "@/components/sections/WhyPlanB";
import { Services } from "@/components/sections/Services";
import { ProjectCTA } from "@/components/sections/ProjectCTA";
import { Process } from "@/components/sections/Process";
import { MobileCTA } from "@/components/MobileCTA";
import { FAQ } from "@/components/sections/FAQ";
import { Area } from "@/components/sections/Area";
import { Contact } from "@/components/sections/Contact";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { SERVICES, SITE } from "@/site/pages";
import { AREA_SERVED, ORG_ID, faqPage } from "@/site/jsonld";
import { useLocalePath, useLinkLang } from "@/site/locale";

const Index = () => {
  const { t } = useTranslation();
  const lp = useLocalePath();
  const lang = useLinkLang();

  // Service + FAQ structured data in the page's own language, linking each service to its page.
  const jsonLd = useMemo(() => {
    const items = t("services.items", { returnObjects: true }) as { t: string; d: string }[];
    const faq = t("faq.items", { returnObjects: true }) as { q: string; a: string }[];
    const serviceNodes = SERVICES.map((s, i) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}${lp(`service:${s.key}`)}#service`,
      url: `${SITE}${lp(`service:${s.key}`)}`,
      name: items[i]?.t,
      serviceType: items[i]?.t,
      provider: { "@id": ORG_ID },
      areaServed: AREA_SERVED,
      description: items[i]?.d,
    }));
    return [...serviceNodes, faqPage(faq, lang)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, lang]);

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <SEO title={t("seo.home.title")} description={t("seo.home.description")} jsonLd={jsonLd} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        {/* Story order: who → what → how → act → why him → where → objections → contact. */}
        <Hero />
        <About />
        <Services />
        <Process />
        <ProjectCTA />
        <WhyPlanB />
        <Area />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
};

export default Index;
