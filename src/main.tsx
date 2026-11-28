import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
// Self-hosted fonts (no requests to Google) — weights used: Inter 300/400/500/600/700, Orbitron 500/600/700/800.
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/orbitron/500.css";
import "@fontsource/orbitron/600.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/800.css";
import "./index.css";
import i18n, { i18nReady } from "./i18n";
import { ErrorBoundary } from "./components/ErrorBoundary.tsx";
import { findPage, isMultilingual, isPrefixedLang, normalizePath, pathFor, urlLang } from "./site/pages";

async function start() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;

  // Settle the language before React's first render, so the first paint is already right:
  //   /fr, /de, /nl/...                    → that language;
  //   English URL, fr/de/nl visitor        → move to their language's twin (no reload: React hasn't started);
  //   otherwise                            → the visitor's detected language (en, sv, da, no, ru).
  await i18nReady;
  let path = normalizePath(location.pathname);
  const ul = urlLang(path);
  const detected = i18n.resolvedLanguage;
  if (isPrefixedLang(ul ?? undefined)) {
    await i18n.changeLanguage(ul!);
  } else if (ul === "en" && isPrefixedLang(detected)) {
    const hit = findPage(path)!;
    if (isMultilingual(hit.page)) {
      path = pathFor(hit.page.id, detected);
      history.replaceState(history.state, "", path + location.search + location.hash);
    }
  }
  // Non-English UI languages are lazy chunks: load before rendering instead of suspending.
  await i18n.loadLanguages(i18n.resolvedLanguage ?? i18n.language);

  const app = (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );

  // The build prerenders each page's HTML (scripts/prerender-routes.ts) and stamps the root
  // with the path and language it was rendered for. Reuse it (hydrate) only when it is
  // exactly what React is about to render; otherwise render fresh — React then replaces the
  // prerendered markup on its first commit.
  const ssrPath = rootEl.dataset.ssrPath;
  const ssrLang = rootEl.dataset.ssrLang;
  // "*" is the prerendered 404 page, which the middleware serves for any unknown URL.
  const samePage = ssrPath === path || (ssrPath === "*" && !findPage(path));
  if (samePage && ssrLang === i18n.resolvedLanguage) {
    hydrateRoot(rootEl, app);
  } else {
    createRoot(rootEl).render(app);
  }
}

start();
