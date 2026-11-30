import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdminSessionFn } from "@/lib/admin/functions";
import { markets } from "@/lib/markets";
import styles from "@/styles/admin.module.css";

export const Route = createFileRoute("/admin")({
  validateSearch: (search: Record<string, unknown>): { market?: string } => ({
    market: typeof search.market === "string" && ["all", "ba", "rs", "si"].includes(search.market) ? search.market : undefined,
  }),
  beforeLoad: async ({ location }) => {
    if (location.pathname.replace(/\/$/, "") === "/admin/login") return { adminUser: null };
    return { adminUser: await requireAdminSessionFn() };
  },
  head: () => ({ meta: [{ title: "Admin | Dobar korak" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const isLogin = useRouterState({ select: (state) => state.matches.some((match) => match.routeId === "/admin/login") });
  const { adminUser } = Route.useRouteContext();
  return <div className={styles.root}>{isLogin ? <Outlet /> : adminUser ? <AdminShell email={adminUser.email} brand={markets.ba.brand}><Outlet /></AdminShell> : <p role="status">Checking administrator access…</p>}</div>;
}
