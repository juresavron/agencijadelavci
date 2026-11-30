import { createFileRoute } from "@tanstack/react-router";
import { resolveTenant, isPreviewHost } from "@/tenants";
import { buildRobotsTxt } from "@/lib/seo-machine";

export const Route = createFileRoute("/robots.txt")({
  server: { handlers: { GET: ({ request }) => {
    const url = new URL(request.url), tenant = resolveTenant(url.hostname, url.pathname);
    if (!tenant) return new Response("Not Found", { status: 404 });
    const context = { requestUrl: request.url, ...(isPreviewHost(url.hostname) ? { previewOrigin: url.origin } : {}) };
    return new Response(buildRobotsTxt(tenant.key, context), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  } } },
});
