# Plan B Concept — planb-concept.com

Bilingual EN/FR project management & construction advisory on the French Riviera.

This is a Vite + React + React Router + i18next single-page app, deployed on Vercel.

---

## Pages, languages and SEO — how it fits together

**One list of pages: [`src/site/pages.ts`](src/site/pages.ts).** The router (`src/App.tsx`), the build-time prerender, the sitemap, the 404 middleware and the hreflang tags are all generated from it. To add a page, add it there (plus its component and copy) and everything else follows.

**URLs and languages.**

| Pages | English URL | French URL |
| --- | --- | --- |
| Home, questionnaire | `/`, `/questionnaire` | `/fr`, `/fr/questionnaire` |
| 6 service pages | `/services/<key>` | `/fr/services/<slug-fr>` |
| 6 area pages | `/areas/<town>` | `/fr/secteurs/<town>` |
| Legal (French only) | `/mentions-legales`, `/politique-de-confidentialite`, `/cgu` | — |

- `/fr/…` is always French. The unprefixed URLs are English for search engines; visitors whose browser is in one of the other UI languages (nl, de, sv, da, no, ru) still see the site in theirs, and French-speaking visitors are moved to the `/fr` twin (`src/main.tsx` on first load, `LanguageRouteSync` in `src/site/locale.tsx` afterwards). The language switcher moves between the two URLs.
- Internal links go through `useLocalePath()` so `/fr` pages link to `/fr` pages.
- Service/area copy lives in `src/i18n/pages/{en,fr}.ts` (EN and FR only — the other UI languages show the English text on those pages). Everything else is in `src/i18n/locales`.

**Head tags are written once.** Each page passes its title, description and JSON-LD to `<SEO>`. [`src/site/head.ts`](src/site/head.ts) turns that into the full tag set (description, robots, canonical, hreflang, Open Graph, Twitter, JSON-LD): the prerender writes it into the HTML, and `SEO.tsx` applies the same set in the browser on client-side navigation. Don't add per-page tags to `index.html`; it only holds the sitewide ones (Organization / WebSite / ProfessionalService JSON-LD, icons, hero preload).

**Full-page prerender.** `npm run build` builds the client, then a server bundle (`vite build --ssr src/entry-server.tsx` → `dist-ssr/`, never deployed). `scripts/prerender-routes.ts` renders every URL with it and writes `dist/<route>/index.html` containing the real page body and head, so crawlers that don't run JavaScript (Bing, AI crawlers, social previews) get the same content as visitors. It also writes `dist/404.html`, which `middleware.ts` serves with a 404 status for unknown URLs. `#root` is stamped with `data-ssr-path` / `data-ssr-lang`; `main.tsx` hydrates the prerendered HTML when it matches what it is about to render, and renders fresh otherwise (e.g. a German-speaking visitor on an English URL). Code that runs during render must give the same result on the server and in the browser — read `window`, `matchMedia`, dates etc. in effects.

**Build checks.** `scripts/postbuild-check.ts` fails the build if any page is missing, lacks its body, has a duplicate title, the wrong canonical/hreflang/`<html lang>`, or not exactly one `<h1>`.

**Sitemap.** `scripts/generate-sitemap.ts` lists every language version with its hreflang alternates. `lastmod` is the date of the last commit touching the page's sources. Vercel builds from a shallow clone, so it keeps the committed `public/sitemap.xml` there — run a build locally and commit the sitemap when pages change.

## Build & deploy

- `bun run dev` — local dev (Vite).
- `bun run build` — production build. Runs `prebuild` (sitemap), the client and server builds, then `postbuild` (full-page prerender + checks).
- `dist/` is what Vercel deploys. `vercel.json` at the repo root supplies the SPA fallback rewrite (`(.*) → /index.html`, excluding `/api/`) for unknown paths.

## Notable conventions

- 8 UI languages; English and French are indexed (separate URLs, hreflang), the other 6 are auto-detected on the English URLs.
- All locales except EN are lazy-loaded via `i18next-resources-to-backend` (see `src/i18n/index.ts`).
- Route-level code splitting via `React.lazy()` in `src/App.tsx`; the homepage import stays synchronous.
- Form submissions (contact + questionnaire) `POST` to the `api/submit.ts` Vercel Function — there is no database. It checks the request is JSON, under 32 KB and from the site's own origin, the honeypot, a self-hosted proof-of-work challenge (`api/challenge.ts` + `api/_lib/challenge.ts`; the browser solves it while the visitor types, and its signed timestamp enforces a 3 s minimum fill time), email format and a per-IP rate limit. Link-stuffed messages still reach Anthony but are flagged « [Spam probable] » and get no confirmation email; confirmations are also capped at 2 per address per hour. No CAPTCHA and no third-party anti-spam service, by choice. It then sends two emails via Resend: the full submission to Anthony (always in French, every field listed, blanks marked « Non renseigné », answers translated to French) and a confirmation to the visitor in the language they used. The email is the only record. Templates are in `api/_lib/emails.ts`; field labels and options come from `src/i18n/locales`, so the emails follow any form change automatically. `middleware.ts` and the `vercel.json` rewrite both skip `/api/`.
- Vercel environment variables: `RESEND_API_KEY` (server only — never in client code). Optional: `FORM_SECRET` (signs the form challenges; derived from `RESEND_API_KEY` when unset), `RESEND_FROM` (a sender on a Resend-verified domain; without it Resend's sandbox sender only delivers to the Resend account owner's address) `NOTIFY_TO`, and `ALLOWED_ORIGINS` (extra origins allowed to post, e.g. a preview URL).
- `/api/*` isn't served by `bun run dev` (plain Vite); use `vercel dev` to test the forms locally.
