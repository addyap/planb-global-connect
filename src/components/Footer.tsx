import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo-plan-b.webp";
import { CONTACT } from "@/lib/contact";
import { useLocalePath, useSwitchLanguage } from "@/site/locale";
import { INDEXED_LANGS, findPage, isMultilingual, pathFor, type Lang } from "@/site/pages";

const LANG_NAMES: Record<Lang, string> = { en: "English", fr: "Français", de: "Deutsch", nl: "Nederlands" };

// Designer credit, in the page's language (English for the others).
const CREDIT: Record<string, string> = {
  fr: "Site réalisé par",
  en: "Website by",
  de: "Website von",
  nl: "Website door",
  da: "Hjemmeside af",
  sv: "Webbplats av",
  no: "Nettside av",
  ru: "Сайт создан",
};

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const lp = useLocalePath();
  const { pathname } = useLocation();
  const switchLanguage = useSwitchLanguage();
  const hit = findPage(pathname);
  const pageId = hit && isMultilingual(hit.page) ? hit.page.id : "home";
  const lang = (i18n.resolvedLanguage || i18n.language || "fr").slice(0, 2);
  return (
    <footer className="bg-primary text-primary-foreground py-8 border-t border-accent/20">
      <div className="container grid md:grid-cols-3 gap-10 items-start">
        <div>
          <img
            src={logo}
            alt="Plan B Concept"
            width={400}
            height={400}
            loading="lazy"
            className="h-12 md:h-14 w-auto mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          />
          {/* /85 measured ≥4.5:1 against --primary (dark navy) — meets WCAG AA. */}
          <p className="text-sm text-primary-foreground/85 max-w-xs leading-relaxed">{t("footer.tagline")}</p>
        </div>
        <div className="text-sm space-y-2 text-primary-foreground/90">
          <div className="font-display text-accent text-xs tracking-[0.25em] uppercase mb-3">{CONTACT.name}</div>
          <a href={`tel:${CONTACT.phoneIntl}`} className="block py-1 hover:text-accent transition-colors">
            {CONTACT.phoneDisplay}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="block py-1 break-all hover:text-accent transition-colors">
            {CONTACT.email}
          </a>
        </div>
        <div className="text-sm text-primary-foreground/85 md:text-right">
          {/* The year is baked in at build time; suppress the warning if the visitor's clock is in a later year. */}
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Plan B Concept. {t("footer.rights")}
        </div>
      </div>
      {/* Real links between the language versions: the header's menu is script-only, so without
          these crawlers find /fr, /de and /nl through the sitemap and hreflang alone. */}
      <nav aria-label={t("cta.changeLanguage")} className="container mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-primary-foreground/85 justify-center">
        {INDEXED_LANGS.map((l) => (
          <a
            key={l}
            href={pathFor(pageId, l)}
            hrefLang={l}
            lang={l}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              switchLanguage(l, { fallbackHome: true });
            }}
            className="inline-block py-1.5 hover:text-accent transition-colors"
          >
            {LANG_NAMES[l]}
          </a>
        ))}
      </nav>
      <div className="container mt-3 pt-3 border-t border-accent/10 flex flex-wrap gap-x-5 gap-y-2 text-xs text-primary-foreground/85 justify-center">
        <Link to={lp("guides")} className="inline-block py-1.5 hover:text-accent transition-colors">{t("footer.guides")}</Link>
        <span className="text-primary-foreground/40" aria-hidden="true">|</span>
        <Link to="/mentions-legales" className="inline-block py-1.5 hover:text-accent transition-colors">Mentions légales</Link>
        <span className="text-primary-foreground/40" aria-hidden="true">|</span>
        <Link to="/politique-de-confidentialite" className="inline-block py-1.5 hover:text-accent transition-colors">Politique de confidentialité</Link>
        <span className="text-primary-foreground/40" aria-hidden="true">|</span>
        <Link to="/cgu" className="inline-block py-1.5 hover:text-accent transition-colors">CGU</Link>
        <span className="text-primary-foreground/40" aria-hidden="true">|</span>
        <span className="inline-block py-1.5">
          {CREDIT[lang] ?? CREDIT.en}{" "}
          <a
            href={lang === "fr" ? "https://thevitrine.fr/" : "https://thevitrine.fr/en/"}
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2 hover:text-accent transition-colors"
          >
            The Vitrine
          </a>
        </span>
      </div>
    </footer>
  );
};
