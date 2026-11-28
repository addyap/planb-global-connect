// Build-time only: renders one URL to HTML for scripts/prerender-routes.ts.
// Built with `vite build --ssr` into dist-ssr/ (never deployed).
import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import i18n, { i18nReady } from "./i18n";
import { AppRoutes, AppShell } from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { SeoCollectorContext } from "./components/SEO";
import type { HeadData } from "./site/head";
import type { Lang } from "./site/pages";

export { ALL_PATHS, findPage } from "./site/pages";
export { renderHeadHtml } from "./site/head";

export async function render(url: string, lang: Lang): Promise<{ html: string; head: HeadData }> {
  await i18nReady;
  await i18n.changeLanguage(lang);
  const collector: { head?: HeadData } = {};

  // Same tree as main.tsx, with StaticRouter in place of BrowserRouter. Streaming render
  // waits for the lazy route chunks (onAllReady), which renderToString can't do.
  const html = await new Promise<string>((resolve, reject) => {
    let failed: unknown;
    const { pipe } = renderToPipeableStream(
      <ErrorBoundary>
        <SeoCollectorContext.Provider value={collector}>
          <AppShell>
            <StaticRouter location={url}>
              <AppRoutes />
            </StaticRouter>
          </AppShell>
        </SeoCollectorContext.Provider>
      </ErrorBoundary>,
      {
        onAllReady() {
          const sink = new PassThrough();
          let out = "";
          sink.on("data", (chunk) => (out += chunk));
          sink.on("end", () => (failed ? reject(failed) : resolve(out)));
          pipe(sink);
        },
        onShellError: reject,
        onError(err) {
          failed = err;
        },
      }
    );
  });

  if (!collector.head) throw new Error(`No <SEO> rendered for ${url}`);
  return { html, head: collector.head };
}
