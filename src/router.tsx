import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  Link,
  useRouterState,
} from "@tanstack/react-router";
import { Library } from "./pages/Library";
import { DeckPage, PresenterPage } from "./pages/Presenter";
import { AudiencePage } from "./pages/Audience";
import { ProjectionPage } from "./pages/Projection";
import { StaticSlidesPage } from "./pages/StaticSlides";
import { RafflePage } from "./pages/Raffle";
import { findDeck } from "./decks";
import { LiveProvider } from "./live/LiveProvider";
import { useDeckShortcuts } from "./components/useDeckShortcuts";

function RootLayout() {
  useDeckShortcuts();
  const isStaticReader = useRouterState({
    select: (state) =>
      state.matches.some((match) => match.routeId === "/slides/$deckSlug" || match.routeId === "/rifa"),
  });
  const deckSlug = useRouterState({
    select: (state) => {
      for (const match of state.matches) {
        if ("deckSlug" in match.params) return match.params.deckSlug;
      }
      return undefined;
    },
  });
  const standalone =
    typeof deckSlug === "string" &&
    findDeck(deckSlug)?.presentationMode === "standalone";
  if (isStaticReader) return <Outlet />;
  return (
    <LiveProvider localOnly={standalone}>
      <Outlet />
    </LiveProvider>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => (
    <main className="empty-page">
      <h1>Por aquí no hay slides.</h1>
      <p>Este enlace no existe o cambió de dirección.</p>
      <Link to="/" className="button primary">
        Volver a los decks
      </Link>
    </main>
  ),
  errorComponent: ({ error, reset }) => (
    <main className="empty-page">
      <h1>No pudimos abrir esta vista.</h1>
      <p>
        {error instanceof Error
          ? error.message
          : "Ocurrió un error inesperado."}
      </p>
      <button className="button primary" onClick={reset}>
        Reintentar
      </button>
      <a href="/">Volver a los decks</a>
    </main>
  ),
});
const libraryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Library,
});
export const deckRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/deck/$deckSlug",
  validateSearch: (search: Record<string, unknown>) => ({
    slide: typeof search.slide === "string" ? search.slide : undefined,
  }),
  component: DeckPage,
});
export const presenterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/present/$deckSlug/$sessionId",
  component: PresenterPage,
});
export const staticSlidesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/slides/$deckSlug",
  validateSearch: (search: Record<string, unknown>) => ({
    slide: typeof search.slide === "string" ? search.slide : undefined,
  }),
  component: StaticSlidesPage,
});
// The raffle runs in the tab only: no live session, so it skips the LiveProvider like /slides.
export const raffleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/rifa",
  component: RafflePage,
});
export const audienceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/join/$sessionId",
  component: AudiencePage,
});
export const projectionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/screen/$deckSlug/$sessionId",
  component: ProjectionPage,
});
export const router = createRouter({
  routeTree: rootRoute.addChildren([
    libraryRoute,
    deckRoute,
    staticSlidesRoute,
    raffleRoute,
    presenterRoute,
    audienceRoute,
    projectionRoute,
  ]),
  defaultPreload: "intent",
  scrollRestoration: true,
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
