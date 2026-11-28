// Generates public/sitemap.xml. Runs via predev / prebuild hooks.
import { execFileSync } from "child_process";
import { existsSync, writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://www.planb-concept.com";
// Single-page app with client-side i18n: only distinct URLs are listed; no hreflang.
// `sources` are the files whose content ends up on that page. lastmod is the date of the
// last commit touching any of them, so it only moves when the page really changes —
// a build-date lastmod changes on every deploy and search engines learn to ignore it.
type Route = { path: string; changefreq: string; priority: string; sources: string[] };
const ROUTES: Route[] = [
  {
    path: "/",
    changefreq: "monthly",
    priority: "1.0",
    sources: ["index.html", "src/pages/Index.tsx", "src/components/sections", "src/i18n/locales/en.ts"],
  },
  {
    path: "/questionnaire",
    changefreq: "monthly",
    priority: "0.8",
    sources: ["src/pages/QuestionnairePage.tsx", "src/components/sections/Questionnaire.tsx", "src/i18n/locales/en.ts"],
  },
  { path: "/mentions-legales", changefreq: "yearly", priority: "0.3", sources: ["src/pages/MentionsLegales.tsx"] },
  { path: "/politique-de-confidentialite", changefreq: "yearly", priority: "0.3", sources: ["src/pages/PolitiqueConfidentialite.tsx"] },
  { path: "/cgu", changefreq: "yearly", priority: "0.3", sources: ["src/pages/CGU.tsx"] },
];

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

// No git at all → today.
const fallback = git(["log", "-1", "--format=%cs"]) || new Date().toISOString().split("T")[0];
const lastmodFor = (sources: string[]) => git(["log", "-1", "--format=%cs", "--", ...sources]) || fallback;

const urls = ROUTES.map(({ path, changefreq, priority, sources }) => {
  const loc = `${BASE_URL}${path}`;
  return [
    `  <url>`,
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmodFor(sources)}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    `  </url>`,
  ].join("\n");
}).join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

writeFileSync(OUT, xml);
console.log(`sitemap.xml written (${ROUTES.length} routes)`);
