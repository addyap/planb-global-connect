// Generates public/sitemap.xml from src/site/pages.ts. Runs via predev / prebuild hooks.
// Each language version is its own <url>; multilingual pages list all their language twins as
// xhtml:link alternates (the sitemap form of hreflang), matching the <link> tags in the HTML.
import { execFileSync } from "child_process";
import { existsSync, writeFileSync } from "fs";
import { resolve } from "path";
import { INDEXED_LANGS, PAGES, SITE, isMultilingual } from "../src/site/pages";

const git = (args: string[]) => {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

// Vercel builds from a shallow clone, where every file older than the cut-off looks like it
// was last changed in the boundary commit. The committed sitemap was generated locally with
// full history (predev/prebuild), so keep it rather than overwrite it with wrong dates.
const OUT = resolve("public/sitemap.xml");
if (git(["rev-parse", "--is-shallow-repository"]) === "true" && existsSync(OUT)) {
  console.log("sitemap.xml kept as committed (shallow git clone, history incomplete)");
  process.exit(0);
}

// lastmod = last commit touching the page's sources, so it only moves when the page really
// changes. Sources with uncommitted edits (or no git at all) → today.
const today = new Date().toISOString().split("T")[0];
const lastmodFor = (sources: string[]) => {
  if (git(["status", "--porcelain", "--", ...sources])) return today;
  return git(["log", "-1", "--format=%cs", "--", ...sources]) || today;
};

const urls = PAGES.flatMap((page) => {
  const lastmod = lastmodFor(page.sources);
  const alternates = isMultilingual(page)
    ? [
        ...INDEXED_LANGS.map(
          (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${page.paths[l]}"/>`
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${page.paths.en}"/>`,
      ]
    : [];
  return (Object.values(page.paths) as string[]).map((path) =>
    [
      `  <url>`,
      `    <loc>${SITE}${path}</loc>`,
      ...alternates,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
      `  </url>`,
    ].join("\n")
  );
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

writeFileSync(OUT, xml);
console.log(`sitemap.xml written (${urls.length} URLs)`);
