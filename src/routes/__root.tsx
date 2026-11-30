import type { ReactNode } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, notFound, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { resolveCurrentRequest, type TenantRequestContext } from "@/tenants/current";
import { PublicNotFound } from "@/components/public-not-found";
import { WhatsAppPlaceholder } from "@/components/whatsapp-placeholder";
import "@/styles/globals.css";
import "@/styles/public-polish.css";
import "@/styles/mobile-layout.css";

export interface AppRouterContext extends Partial<TenantRequestContext> { queryClient: QueryClient }

export const Route = createRootRouteWithContext<AppRouterContext>()({
  beforeLoad: ({ location }) => {
    const request = resolveCurrentRequest(location.publicHref);
    if (!request.tenant) throw notFound();
    return { ...request, tenant: request.tenant };
  },
  head: () => ({
    meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }],
    links: [{ rel: "icon", type: "image/svg+xml", href: "/icon.svg" }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ({ reset }) => <main className="shell section"><h1>Stranica trenutno nije dostupna.</h1><button type="button" className="button button-dark" onClick={reset}>Pokušaj ponovo</button></main>,
});

function RootShell({ children }: { children: ReactNode }) {
  const context = Route.useRouteContext();
  const path = useRouterState({ select: (state) => state.location.pathname });
  return <html lang={path.startsWith("/admin") ? "en" : context.tenant?.locale.lang ?? "bs-BA"} data-scroll-behavior="smooth">
    <head><HeadContent /></head><body className={path.startsWith("/admin") ? undefined : "public-theme"}>{children}<Scripts /></body>
  </html>;
}

function RootComponent() {
  const { queryClient, market } = Route.useRouteContext();
  const showContactStatus = useRouterState({ select: (state) => !state.location.pathname.startsWith("/admin") && !state.matches.some((match) => match.routeId === "/$market/inquiry") });
  return <QueryClientProvider client={queryClient}><Outlet />{showContactStatus && market && <WhatsAppPlaceholder market={market} />}</QueryClientProvider>;
}

function NotFoundPage() {
  const context = Route.useRouteContext();
  return <PublicNotFound market={context.market} />;
}
