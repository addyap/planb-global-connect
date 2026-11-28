// Vercel Edge Middleware.
// The SPA rewrite in vercel.json serves index.html (HTTP 200) for every
// unmatched path so client-side routing can take over. This middleware answers unknown
// URLs with an honest 404 status and the prerendered NotFound page instead.

import { ALL_PATHS, normalizePath } from "./src/site/pages";

const KNOWN_ROUTES = new Set(ALL_PATHS);

const HAS_FILE_EXTENSION = /\.[a-zA-Z0-9]+$/;

export const config = {
  matcher: "/:path*",
};

export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const pathname = normalizePath(url.pathname);

  // /_vercel/* is Vercel's own endpoints (e.g. Web Analytics beacons) and /api/* is our
  // own Vercel Functions (form submission) — never 404 them.
  if (
    KNOWN_ROUTES.has(pathname) ||
    HAS_FILE_EXTENSION.test(pathname) ||
    pathname.startsWith("/_vercel/") ||
    pathname.startsWith("/api/")
  ) {
    return;
  }

  // dist/404.html is the prerendered NotFound page (noindex), built by scripts/prerender-routes.ts.
  const notFound = await fetch(new URL("/404.html", request.url));
  return new Response(notFound.body, {
    status: 404,
    headers: notFound.headers,
  });
}
