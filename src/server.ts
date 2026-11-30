import startServerEntry from "@tanstack/react-start/server-entry";
import { isPreviewHost, isSharedPath, isTenantProductionHost, localizedPath, marketFromPath, resolveTenant } from "@/tenants";

type ExecutionContext = { waitUntil(promise: Promise<unknown>): void };

function privateResponse(response: Response, noindex: boolean): Response {
  const result = new Response(response.body, response);
  result.headers.set("X-Content-Type-Options", "nosniff");
  result.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  if (noindex) result.headers.set("X-Robots-Tag", "noindex, nofollow");
  return result;
}

export default {
  async fetch(request: Request, _env?: unknown, context?: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const tenant = resolveTenant(url.hostname, url.pathname);
    if (!tenant) return new Response("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } });
    const production = isTenantProductionHost(url.hostname, tenant);
    const admin = url.pathname === "/admin" || url.pathname.startsWith("/admin/");
    const shared = isSharedPath(url.pathname);
    const market = marketFromPath(url.pathname);
    if (production && market && market !== tenant.key) return new Response("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } });

    if (production && !tenant.live && !shared) {
      const title = tenant.key === "si" ? "Stran je v pripravi." : "Stranica je u pripremi.";
      return new Response(`<!doctype html><html lang="${tenant.locale.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${tenant.name}</title></head><body><main><h1>${tenant.name}</h1><p>${title}</p></main></body></html>`, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } });
    }

    if ((request.method === "GET" || request.method === "HEAD") && !shared) {
      const canonical = new URL(url);
      canonical.pathname = localizedPath(tenant, url.pathname, { prefixed: !production });
      if (production && tenant.domain && url.hostname === `www.${tenant.domain}`) { canonical.hostname = tenant.domain; canonical.protocol = "https:"; }
      if (canonical.href !== url.href) return new Response(null, { status: 308, headers: { Location: canonical.href, "Cache-Control": "no-store", ...(!production ? { "X-Robots-Tag": "noindex, nofollow" } : {}) } });
    }

    const canCache = production && tenant.live && request.method === "GET" && !shared && !request.headers.has("cookie") && !request.headers.has("authorization");
    const edgeCache = (globalThis.caches as (CacheStorage & { default?: Cache }) | undefined)?.default;
    const cacheKey = new Request(url.href, { method: "GET" });
    if (canCache && edgeCache) {
      try { const cached = await edgeCache.match(cacheKey); if (cached) return cached; } catch { /* Cache availability must not prevent rendering. */ }
    }

    const response = await startServerEntry.fetch(request);
    const result = privateResponse(response, admin || !production || !tenant.live || isPreviewHost(url.hostname));
    if (!canCache || result.status !== 200 || result.headers.has("set-cookie") || !result.headers.get("content-type")?.includes("text/html")) {
      if (!production || !tenant.live || admin || shared || request.method !== "GET" || request.headers.has("cookie")) result.headers.set("Cache-Control", "private, no-store");
      return result;
    }
    result.headers.set("Cache-Control", "public, max-age=0, s-maxage=300, stale-while-revalidate=300");
    if (edgeCache) {
      const save = edgeCache.put(cacheKey, result.clone()).catch(() => undefined);
      if (context) context.waitUntil(save); else await save;
    }
    return result;
  },
};
