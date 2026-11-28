/**
 * Postbuild sanity check — fails the build (so Vercel doesn't deploy) when a prerendered
 * page is missing or wrong. For every URL in src/site/pages.ts it checks that
 * dist/<route>/index.html exists and has:
 *   - exactly one <title>, unique across the site, and a meta description;
 *   - a canonical pointing at its own URL, and hreflang for every language + x-default;
 *   - the right <html lang> (the URL's language; fr on the French-only legal pages);
 *   - the rendered page body (data-ssr-path on #root and exactly one <h1>).
 * Plus dist/404.html (noindex) and vercel.json at the repo root (Vercel reads it from
 * there, not from dist/).
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { INDEXED_LANGS, PAGES, SITE, isMultilingual, type Lang } from "../src/site/pages";

const root = process.cwd();
let failed = false;
let pageFailed = false;
const fail = (msg: string) => {
  console.error(`✗ ${msg}`);
  failed = pageFailed = true;
};

if (!existsSync(resolve(root, "vercel.json"))) fail("vercel.json missing at repo root");

const fileFor = (path: string) => resolve(root, "dist", path === "/" ? "" : path.slice(1), "index.html");
const titles = new Map<string, string>();

for (const page of PAGES) {
  for (const [lang, path] of Object.entries(page.paths) as [Lang, string][]) {
    pageFailed = false;
    const file = fileFor(path);
    if (!existsSync(file)) {
      fail(`${path}: ${file} missing`);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const titleTags = html.match(/<title>[\s\S]*?<\/title>/g) ?? [];
    const title = titleTags[0]?.replace(/<\/?title>/g, "") ?? "";
    if (titleTags.length !== 1) fail(`${path}: ${titleTags.length} <title> tags`);
    if (titles.has(title)) fail(`${path}: same title as ${titles.get(title)} ("${title}")`);
    titles.set(title, path);
    if (!/<meta name="description" content="[^"]{50,}"/.test(html)) fail(`${path}: meta description missing or too short`);
    if (!html.includes(`<link rel="canonical" href="${SITE}${path}"`)) fail(`${path}: canonical missing or wrong`);
    if (isMultilingual(page)) {
      for (const hl of [...INDEXED_LANGS, "x-default"]) {
        if (!html.includes(`hreflang="${hl}"`)) fail(`${path}: hreflang ${hl} missing`);
      }
    }
    if (!html.includes(`<html lang="${lang}"`)) fail(`${path}: <html lang> should be ${lang}`);
    if (!html.includes(`data-ssr-path="${path}"`)) fail(`${path}: page body not prerendered`);
    const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
    if (h1s !== 1) fail(`${path}: ${h1s} <h1> in the prerendered body`);
    if (!pageFailed) console.log(`✓ ${path} — ${title}`);
  }
}

const notFound = resolve(root, "dist/404.html");
if (!existsSync(notFound)) fail("dist/404.html missing");
else if (!readFileSync(notFound, "utf8").includes('content="noindex')) fail("dist/404.html is not noindex");
else console.log("✓ 404.html (noindex)");

if (failed) {
  console.error("\nPostbuild check FAILED.");
  process.exit(1);
}
console.log("\nPostbuild check passed.");
