import { TENANTS, isTenantProductionHost, localizedPath } from "@/tenants";
import { marketKeys, type MarketKey } from "@/lib/markets";

export interface SeoContext {
  requestUrl?: string;
  /** Explicitly opt into shared-host /ba, /rs and /si preview URLs. */
  previewOrigin?: string;
}

function safeOrigin(value?: string): string | null {
  try {
    const url = new URL(value ?? "");
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.origin : null;
  } catch { return null; }
}

/** A configured tenant origin; there is deliberately no shared-domain fallback. */
export function siteOrigin(market: MarketKey = "ba"): string | null {
  return TENANTS[market].siteUrl;
}

export function isSiteIndexable(market: MarketKey, context: SeoContext = {}): boolean {
  const tenant = TENANTS[market];
  if (!tenant.live || !tenant.siteUrl || context.previewOrigin) return false;
  if (!context.requestUrl) return true;
  if (!safeOrigin(context.requestUrl)) return false;
  return isTenantProductionHost(new URL(context.requestUrl).host, tenant);
}

/** Translate a route to its public tenant path without retaining query/hash data. */
export function publicSitePath(market: MarketKey, path: string, prefixed = false): string {
  const pathname = path.split(/[?#]/, 1)[0] || "/";
  return localizedPath(TENANTS[market], pathname, { prefixed });
}

export function publicSiteUrl(market: MarketKey, path: string, context: SeoContext = {}): string | null {
  const previewOrigin = safeOrigin(context.previewOrigin);
  if (previewOrigin) return previewOrigin + publicSitePath(market, path, true);
  const origin = siteOrigin(market);
  return origin ? origin + publicSitePath(market, path) : null;
}

/** Only equivalent, live configured tenants enter the production language cluster. */
export function equivalentLanguageUrls(pathForMarket: (market: MarketKey) => string, context: SeoContext = {}): Record<string, string> {
  const previewOrigin = safeOrigin(context.previewOrigin);
  const entries = marketKeys.flatMap((market) => {
    const tenant = TENANTS[market];
    const url = previewOrigin
      ? previewOrigin + publicSitePath(market, pathForMarket(market), true)
      : tenant.live && tenant.siteUrl ? tenant.siteUrl + publicSitePath(market, pathForMarket(market)) : null;
    return url ? [[tenant.locale.hreflang, url] as const] : [];
  });
  const bosnianUrl = entries.find(([language]) => language === TENANTS.ba.locale.hreflang)?.[1];
  return Object.fromEntries([...entries, ...(bosnianUrl ? [["x-default", bosnianUrl] as const] : [])]);
}
