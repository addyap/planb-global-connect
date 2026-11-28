// Shared building blocks for the service and area pages.
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectCTA } from "@/components/sections/ProjectCTA";
import { CONTACT } from "@/lib/contact";
import { track } from "@/lib/track";
import { useLocalePath } from "@/site/locale";
import type { ContentSection } from "@/i18n/pages/types";

export const LandingLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background font-body text-foreground">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded"
    >
      Skip to main content
    </a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
  </div>
);

/** Dark banner with the Riviera photo (the same file the homepage preloads), breadcrumb, H1 and the two CTAs. */
export const LandingHero = ({
  crumbs,
  eyebrow,
  title,
  lead,
  ctaLabel,
}: {
  crumbs: { name: string; to?: string }[];
  eyebrow: string;
  title: string;
  lead: string;
  ctaLabel: string;
}) => {
  const { t } = useTranslation();
  const lp = useLocalePath();
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t("contact.whatsappPrefill"))}`;
  return (
    <section className="relative overflow-hidden text-primary-foreground pt-28 md:pt-36 pb-14 md:pb-20">
      <img
        src="/hero-riviera.webp"
        srcSet="/hero-riviera-800.webp 800w, /hero-riviera.webp 1600w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1600}
        height={900}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-primary/30" />
      <div className="container relative max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-primary-foreground/70">
            {crumbs.map((c, i) => (
              <li key={i} className="inline-flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
                {c.to ? (
                  <Link to={c.to} className="hover:text-accent transition-colors">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-primary-foreground/90">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="font-display text-xs md:text-sm tracking-[0.3em] text-accent uppercase mb-4">{eyebrow}</p>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] mb-5 text-balance">{title}</h1>
        <p className="text-base md:text-lg text-primary-foreground/90 max-w-3xl leading-relaxed mb-8">{lead}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-gold">
            <Link to={lp("questionnaire")}>
              {ctaLabel} <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-accent/70 bg-background/10 backdrop-blur-sm text-accent hover:bg-accent hover:text-accent-foreground"
          >
            <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { from: "landing_hero" })}>
              <MessageCircle className="mr-1 h-4 w-4" /> {t("cta.whatsapp")}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

/** The article: H2 sections with paragraphs and optional bullet lists. */
export const LandingBody = ({ sections, note }: { sections: ContentSection[]; note?: string }) => (
  <section className="py-16 md:py-24 bg-background">
    <div className="container max-w-3xl space-y-12">
      {sections.map((s, i) => (
        <div key={i}>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-5 leading-tight">{s.h}</h2>
          {s.p?.map((para, j) => (
            <p key={j} className="text-foreground/80 leading-relaxed text-base md:text-lg mb-4">
              {para}
            </p>
          ))}
          {s.list && (
            <ul className="mt-2 space-y-3">
              {s.list.map((li, j) => (
                <li key={j} className="flex gap-3 text-foreground/80 leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{li}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      {note && <p className="border-t border-border pt-6 text-sm text-muted-foreground leading-relaxed">{note}</p>}
    </div>
  </section>
);

export const LandingFAQ = ({ title, items }: { title: string; items: { q: string; a: string }[] }) => (
  <section className="pb-16 md:pb-24 bg-background">
    <div className="container max-w-3xl">
      <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-6 leading-tight">{title}</h2>
      <Accordion type="single" collapsible className="w-full">
        {items.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-border">
            <AccordionTrigger className="text-left font-display text-base md:text-lg font-semibold text-primary hover:no-underline py-5">
              {item.q}
            </AccordionTrigger>
            {/* forceMount keeps closed answers in the prerendered HTML for crawlers; the class
                (on the wrapper's inner div) hides them while their item is closed. */}
            <AccordionContent forceMount className="text-foreground/75 leading-relaxed text-base pb-5 [[data-state=closed]>&]:hidden">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

/** Card grid of links to sibling pages (other services, other areas). */
export const LandingLinks = ({ title, links }: { title: string; links: { to: string; name: string; text?: string }[] }) => (
  <section className="py-16 md:py-20 bg-muted/40">
    <div className="container">
      <h2 className="font-display text-2xl md:text-3xl font-bold text-primary mb-8 leading-tight">{title}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group rounded-2xl border border-border bg-card p-5 hover:border-accent/60 hover:shadow-elegant transition-all"
          >
            <span className="font-display text-lg font-semibold text-primary group-hover:text-secondary transition-colors">
              {l.name} <ArrowRight className="inline h-4 w-4 -mt-0.5" />
            </span>
            {l.text && <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{l.text}</p>}
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export { ProjectCTA };
