import { createFileRoute } from "@tanstack/react-router";
import { resolveTenant, isPreviewHost } from "@/tenants";
import { buildSitemapXml } from "@/lib/seo-machine";

export const Route = createFileRoute("/sitemap.xml")({
  server: { handlers: { GET: ({ request }) => {
    const url = new URL(request.url), tenant = resolveTenant(url.hostname, url.pathname);
    if (!tenant) return new Response("Not Found", { status: 404 });
    const context = { requestUrl: request.url, ...(isPreviewHost(url.hostname) ? { previewOrigin: url.origin } : {}) };
    return new Response(buildSitemapXml(tenant.key, context), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" } });
  } } },
});
