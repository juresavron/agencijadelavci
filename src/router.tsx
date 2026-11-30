import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routerWithQueryClient } from "@tanstack/react-router-with-query";
import { routeTree } from "./routeTree.gen";
import { tenantRewrite } from "@/tenants/routing";

export { tenantRewrite } from "@/tenants/routing";

export function getRouter() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } });
  const router = createRouter({ routeTree, context: { queryClient }, scrollRestoration: true, defaultPreloadStaleTime: 0, rewrite: tenantRewrite });
  return routerWithQueryClient(router, queryClient);
}

declare module "@tanstack/react-router" { interface Register { router: ReturnType<typeof getRouter> } }
