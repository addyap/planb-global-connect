/**
 * Build-time prerender (postbuild).
 *
 * For every URL in src/site/pages.ts (each language version), renders the real React app
 * with the server build (dist-ssr/entry-server.js, from `vite build --ssr`) and writes
 * dist/<route>/index.html with:
 *   - the full page body inside #root, so crawlers that don't run JavaScript (Bing, AI
 *     crawlers, social previews) read the same content as visitors;
 *   - the page's <head> (title, description, canonical, hreflang, Open Graph, JSON-LD),
 *     taken from what the page passed to <SEO> during that same render — there is no
 *     second copy of the meta to keep in sync;
 *   - <html lang> and data-ssr-path / data-ssr-lang on #root, which main.tsx checks before
 *     hydrating.
 * It also writes dist/404.html (the NotFound page), which middleware.ts serves with a 404
 * status for unknown URLs.
 *
 * Vercel serves dist/<route>/index.html when it exists, so /fr/services/renovation-villa
 * gets dist/fr/services/renovation-villa/index.html.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = resolve(process.cwd(), "dist");
const SSR_ENTRY = resolve(process.cwd(), "dist-ssr/entry-server.js");

type Lang = "en" | "fr";
type Entry = {
  render: (url: string, lang: Lang) => Promise<{ html: string; head: { lang: string } & Record<string, unknown> }>;
  renderHeadHtml: (head: unknown) => string;
  findPage: (path: string) => { page: { paths: Partial<Record<Lang, string>> }; lang: Lang } | undefined;
  ALL_PATHS: string[];
};

const ssr = (await import(pathToFileURL(SSR_ENTRY).href)) as Entry;
const template = readFileSync(resolve(DIST, "index.html"), "utf8");

// The template's #root holds a <noscript> fallback for dev; the rendered page replaces it.
const ROOT_RE = /<div id="root">[\s\S]*?<\/noscript>\s*<\/div>/;
if (!ROOT_RE.test(template)) throw new Error("prerender: #root block not found in dist/index.html");

function page(html: string, head: { lang: string }, ssrPath: string, ssrLang: string): string {
  return template
    .replace(/<html\s+lang="[^"]*"/i, `<html lang="${head.lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/i, ssr.renderHeadHtml(head))
    .replace(ROOT_RE, () => `<div id="root" data-ssr-path="${ssrPath}" data-ssr-lang="${ssrLang}">${html}</div>`);
}

const outFileFor = (path: string) =>
  path === "/" ? resolve(DIST, "index.html") : resolve(DIST, path.replace(/^\//, ""), "index.html");

let wrote = 0;
for (const path of ssr.ALL_PATHS) {
  const lang = ssr.findPage(path)!.lang;
  const { html, head } = await ssr.render(path, lang);
  const out = outFileFor(path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(html, head, path, lang), "utf8");
  console.log(`✓ prerendered ${path} (${lang}) -> ${out.replace(DIST + "/", "dist/")}`);
  wrote++;
}

{
  const { html, head } = await ssr.render("/__not-found__", "en");
  writeFileSync(resolve(DIST, "404.html"), page(html, head, "*", "en"), "utf8");
  console.log("✓ prerendered 404 -> dist/404.html");
}

console.log(`\nPrerender complete: ${wrote} pages + 404.`);
