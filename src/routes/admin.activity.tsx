import { createFileRoute } from "@tanstack/react-router";
import { ActivityView } from "@/components/admin/admin-pages";
import { getAdminActivityFn } from "@/lib/admin/functions";

export const Route = createFileRoute("/admin/activity")({ loader: () => getAdminActivityFn(), component: Activity });
function Activity() { return <ActivityView entries={Route.useLoaderData()} />; }
