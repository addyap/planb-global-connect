import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { HardHat, Users2, Compass, Eye, Lightbulb, Languages, ArrowRight } from "lucide-react";
import { SERVICES } from "@/site/pages";
import { useLocalePath } from "@/site/locale";

export const Services = () => {
  const { t } = useTranslation();
  const lp = useLocalePath();
  const items = t("services.items", { returnObjects: true }) as { t: string; d: string; b: string }[];
  const icons = [Users2, HardHat, Compass, Lightbulb, Eye, Languages];
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary mb-4 leading-tight">
            {t("services.title")}
          </h2>
          <p className="text-lg text-muted-foreground">{t("services.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {items.map((s, i) => {
            const Icon = icons[i] ?? icons[0];
            return (
              <article
                key={i}
                className={`group relative min-w-0 p-5 sm:p-7 md:p-8 rounded-2xl border border-border bg-card hover:border-accent/60 hover:shadow-elegant transition-all`}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-semibold text-primary mb-2">{s.t}</h3>
                    <p className="text-foreground/75 leading-relaxed mb-3">{s.d}</p>
                    <p className="text-sm font-medium text-secondary mb-4">→ {s.b}</p>
                    {SERVICES[i] && (
                      <Link
                        to={lp(`service:${SERVICES[i].key}`)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:text-secondary hover:underline after:absolute after:inset-0 after:content-['']"
                      >
                        {t("services.learnMore")}<span className="sr-only">: {s.t}</span> <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
