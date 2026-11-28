import { createContext, useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { applyHead, type HeadData } from "@/site/head";
import { normalizePath, urlLang } from "@/site/pages";

/**
 * Build-time prerender hook: src/entry-server.tsx provides an object here, <SEO> fills it
 * during the server render, and scripts/prerender-routes.ts turns it into the static <head>.
 * In the browser there is no provider and <SEO> updates document.head in an effect instead.
 */
export const SeoCollectorContext = createContext<{ head?: HeadData } | null>(null);

type Props = {
  title: string;
  description: string;
  /** Defaults to the current URL. */
  path?: string;
  type?: "website" | "article";
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Optional override for <html lang>. Defaults to the URL's language, else the UI language. */
  htmlLang?: string;
};

export const SEO = ({ title, description, path, type, image, noindex, jsonLd, htmlLang }: Props) => {
  const location = useLocation();
  const { i18n } = useTranslation();
  const collector = useContext(SeoCollectorContext);
  const pagePath = normalizePath(path ?? location.pathname);
  const ul = urlLang(pagePath);
  const lang = htmlLang ?? (ul && ul !== "en" ? ul : (i18n.resolvedLanguage ?? "en"));
  const head: HeadData = { title, description, path: pagePath, lang, noindex, type, image, jsonLd };

  if (collector) collector.head = head;

  // jsonLd objects are rebuilt per render by some callers; compare by content.
  const jsonKey = jsonLd ? JSON.stringify(jsonLd) : "";
  useEffect(() => {
    applyHead(head);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, pagePath, lang, noindex, type, image, jsonKey]);

  return null;
};
