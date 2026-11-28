import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { findPage, isBilingual, pathFor, urlLang, type Lang } from "./pages";

/**
 * Which language version internal links should point to: the URL's own language, or on
 * pages whose URL doesn't decide (legal pages, 404) the visitor's UI language.
 */
export const useLinkLang = (): Lang => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  return urlLang(pathname) ?? (i18n.resolvedLanguage === "fr" ? "fr" : "en");
};

/** `lp("service:villa-renovation")`, `lp("home", "contact")` → the right URL for this page's language. */
export const useLocalePath = () => {
  const lang = useLinkLang();
  return (id: string, hash?: string) => pathFor(id, lang) + (hash ? `#${hash}` : "");
};

/**
 * Keeps the UI language in line with the URL during client-side navigation:
 * /fr pages switch the UI to French; a French-speaking visitor who lands on the English URL
 * of a bilingual page is moved to its /fr twin. (First load is settled in main.tsx before
 * React renders, so this only acts on later navigations.)
 */
export const LanguageRouteSync = () => {
  const { pathname, hash, search } = useLocation();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  // Runs on URL changes only. The language switcher changes the language and then the URL;
  // reacting to the language change in between would see "French URL, English UI" and
  // switch straight back.
  useEffect(() => {
    const ul = urlLang(pathname);
    if (ul === "fr" && i18n.resolvedLanguage !== "fr") {
      i18n.changeLanguage("fr");
    } else if (ul === "en" && i18n.resolvedLanguage === "fr") {
      const hit = findPage(pathname);
      if (hit && isBilingual(hit.page)) navigate(pathFor(hit.page.id, "fr") + search + hash, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
};
