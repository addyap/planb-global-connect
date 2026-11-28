// Per-page <head> tags, built once from the props a page passes to <SEO>.
// Two renderers consume the same list, so they can't drift apart:
//   - scripts/prerender-routes.ts writes them as HTML into dist/<route>/index.html
//     (what crawlers and social previews read on first byte);
//   - src/components/SEO.tsx applies them to document.head on client-side navigation.
// Every generated tag carries data-seo so the client can swap the whole set at once.
import { INDEXED_LANGS, SITE, findPage, isMultilingual } from "./pages";

export const DEFAULT_OG_IMAGE = `${SITE}/og-image.png`;

export type HeadData = {
  title: string;
  description: string;
  /** Path of the page, e.g. "/fr/services/renovation-villa". */
  path: string;
  /** <html lang> and og:locale. */
  lang: string;
  noindex?: boolean;
  type?: "website" | "article";
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

type Tag =
  | { tag: "meta"; attrs: Record<string, string> }
  | { tag: "link"; attrs: Record<string, string> }
  | { tag: "script"; attrs: Record<string, string>; text: string };

const OG_LOCALE: Record<string, string> = { en: "en_GB", fr: "fr_FR", de: "de_DE", nl: "nl_NL" };

/** hreflang alternates for a multilingual page; empty for single-language pages. */
export const alternatesFor = (path: string): { hreflang: string; href: string }[] => {
  const hit = findPage(path);
  if (!hit || !isMultilingual(hit.page)) return [];
  const paths = hit.page.paths;
  return [
    ...INDEXED_LANGS.map((l) => ({ hreflang: l, href: `${SITE}${paths[l]}` })),
    { hreflang: "x-default", href: `${SITE}${paths.en}` },
  ];
};

export const headTags = (d: HeadData): Tag[] => {
  const url = `${SITE}${d.path}`;
  const image = d.image ?? DEFAULT_OG_IMAGE;
  const alternates = alternatesFor(d.path);
  const ogLocale = OG_LOCALE[d.lang] ?? OG_LOCALE.en;
  const tags: Tag[] = [
    { tag: "meta", attrs: { name: "description", content: d.description } },
    {
      tag: "meta",
      attrs: {
        name: "robots",
        content: d.noindex
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
    },
    // A noindex page (404) has no canonical URL of its own to declare.
    ...(d.noindex ? [] : [{ tag: "link", attrs: { rel: "canonical", href: url } } as Tag]),
    ...(d.noindex ? [] : alternates).map((a): Tag => ({ tag: "link", attrs: { rel: "alternate", hreflang: a.hreflang, href: a.href } })),
    { tag: "meta", attrs: { property: "og:site_name", content: "Plan B Concept" } },
    { tag: "meta", attrs: { property: "og:title", content: d.title } },
    { tag: "meta", attrs: { property: "og:description", content: d.description } },
    { tag: "meta", attrs: { property: "og:url", content: url } },
    { tag: "meta", attrs: { property: "og:type", content: d.type ?? "website" } },
    { tag: "meta", attrs: { property: "og:locale", content: ogLocale } },
    ...alternates
      .filter((a) => OG_LOCALE[a.hreflang] && OG_LOCALE[a.hreflang] !== ogLocale)
      .map((a): Tag => ({ tag: "meta", attrs: { property: "og:locale:alternate", content: OG_LOCALE[a.hreflang] } })),
    { tag: "meta", attrs: { property: "og:image", content: image } },
    { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
    { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", attrs: { name: "twitter:title", content: d.title } },
    { tag: "meta", attrs: { name: "twitter:description", content: d.description } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
  ];
  if (d.jsonLd) {
    tags.push({ tag: "script", attrs: { type: "application/ld+json" }, text: JSON.stringify(d.jsonLd) });
  }
  return tags;
};

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** HTML for the prerendered files: <title> plus every tag above. */
export const renderHeadHtml = (d: HeadData): string => {
  const lines = [`<title>${escapeText(d.title)}</title>`];
  for (const t of headTags(d)) {
    const attrs = Object.entries({ ...t.attrs, "data-seo": "" })
      .map(([k, v]) => (v === "" ? k : `${k}="${escapeAttr(v)}"`))
      .join(" ");
    if (t.tag === "script") {
      // JSON can't contain a raw "</script>"; escape "<" so it never closes the tag early.
      lines.push(`<script ${attrs}>${t.text.replace(/</g, "\\u003c")}</script>`);
    } else {
      lines.push(`<${t.tag} ${attrs} />`);
    }
  }
  return lines.join("\n    ");
};

/** Client side: replace every data-seo tag in document.head with the current page's set. */
export const applyHead = (d: HeadData) => {
  document.title = d.title;
  document.documentElement.lang = d.lang;
  document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
  for (const t of headTags(d)) {
    const el = document.createElement(t.tag);
    for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v);
    el.setAttribute("data-seo", "");
    if (t.tag === "script") el.textContent = t.text;
    document.head.appendChild(el);
  }
};
