import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { findPage, isMultilingual, isPrefixedLang, pathFor, urlLang, type Lang } from "./pages";

/**
 * Which language version internal links should point to: the URL's own language, or on
 * pages whose URL doesn't decide (legal pages, 404) the visitor's UI language.
 */
export const useLinkLang = (): Lang => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const ui = i18n.resolvedLanguage;
  return urlLang(pathname) ?? (isPrefixedLang(ui) ? ui : "en");
};

/** `lp("service:villa-renovation")`, `lp("home", "contact")` → the right URL for this page's language. */
export const useLocalePath = () => {
  const lang = useLinkLang();
  return (id: string, hash?: string) => pathFor(id, lang) + (hash ? `#${hash}` : "");
};

/**
 * Switches the UI language and moves to the matching URL. `fallbackHome` sends visitors on
 * single-language pages (legal, 404) to the homepage in the chosen language.
 */
export const useSwitchLanguage = () => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  return async (code: string, { fallbackHome = false } = {}) => {
    const hit = findPage(location.pathname);
    // Language first, then URL: LanguageRouteSync would otherwise send the visitor back.
    await i18n.changeLanguage(code);
    const target = isPrefixedLang(code) ? code : "en";
    if (!hit || !isMultilingual(hit.page)) {
      if (fallbackHome) navigate(pathFor("home", target));
      return;
    }
    if (urlLang(location.pathname) !== target) navigate(pathFor(hit.page.id, target) + location.hash);
  };
};

/**
 * Keeps the UI language in line with the URL during client-side navigation:
 * /fr, /de and /nl pages switch the UI to their language; a visitor whose UI is one of those
 * who lands on an English URL is moved to their language's twin. (First load is settled in main.tsx before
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
    const ui = i18n.resolvedLanguage;
    if (ul && ul !== "en" && ui !== ul) {
      i18n.changeLanguage(ul);
    } else if (ul === "en" && isPrefixedLang(ui)) {
      const hit = findPage(pathname);
      if (hit && isMultilingual(hit.page)) navigate(pathFor(hit.page.id, ui) + search + hash, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
};
