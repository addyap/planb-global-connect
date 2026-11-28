import { lazy, Suspense, type ComponentType, type ReactNode } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PAGES, type PageDef } from "@/site/pages";
import { LanguageRouteSync } from "@/site/locale";
import Index from "./pages/Index.tsx";

// Keep the homepage synchronous so the LCP route has zero extra waterfall.
// All other routes are code-split: react-hook-form + zod ship only with the questionnaire chunk.
const QuestionnairePage = lazy(() => import("./pages/QuestionnairePage.tsx"));
const ServicePage = lazy(() => import("./pages/ServicePage.tsx"));
const AreaPage = lazy(() => import("./pages/AreaPage.tsx"));
const GuidesPage = lazy(() => import("./pages/GuidesPage.tsx"));
const GuidePage = lazy(() => import("./pages/GuidePage.tsx"));
const MentionsLegales = lazy(() => import("./pages/MentionsLegales.tsx"));
const PolitiqueConfidentialite = lazy(() => import("./pages/PolitiqueConfidentialite.tsx"));
const CGU = lazy(() => import("./pages/CGU.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const LEGAL: Record<string, ComponentType> = {
  "mentions-legales": MentionsLegales,
  "politique-de-confidentialite": PolitiqueConfidentialite,
  cgu: CGU,
};

const elementFor = (page: PageDef): ReactNode => {
  switch (page.kind) {
    case "home":
      return <Index />;
    case "questionnaire":
      return <QuestionnairePage />;
    case "service":
      return <ServicePage serviceKey={page.key!} />;
    case "area":
      return <AreaPage areaKey={page.key!} />;
    case "guides":
      return <GuidesPage />;
    case "guide":
      return <GuidePage guideKey={page.key!} />;
    case "legal": {
      const Legal = LEGAL[page.id];
      return <Legal />;
    }
  }
};

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div
      className="h-8 w-8 rounded-full border-2 border-muted border-t-primary animate-spin"
      role="status"
      aria-label="Loading"
    />
  </div>
);

/** Routes only, without a router: the browser wraps them in BrowserRouter, the prerender in StaticRouter. */
export const AppRoutes = () => (
  <>
    <LanguageRouteSync />
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {PAGES.flatMap((page) =>
          Object.values(page.paths).map((path) => (
            <Route key={path} path={path} element={elementFor(page)} />
          ))
        )}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </>
);

export const AppShell = ({ children }: { children: ReactNode }) => (
  <TooltipProvider>
    <Sonner />
    {children}
    <Analytics />
  </TooltipProvider>
);

const App = () => (
  <AppShell>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppShell>
);

export default App;
