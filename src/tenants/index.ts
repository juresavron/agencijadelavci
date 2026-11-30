import type { MarketKey } from "@/lib/markets";
import type { SiteConfig } from "./types";

export type { SiteConfig, InternalRouteKey } from "./types";

const marketKeys = ["ba", "rs", "si"] as const;

function configuredDomain(raw: string | undefined): string | null {
  const domain = raw?.trim().toLowerCase();
  if (!domain) return null;
  if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(domain)) {
    throw new Error("Market domains must be bare DNS hostnames without a scheme, port or path.");
  }
  return domain;
}

function site(key: MarketKey, domainValue: string | undefined, liveValue: string | undefined, locale: string): SiteConfig {
  const domain = configuredDomain(domainValue);
  return {
    key, domain, siteUrl: domain ? `https://${domain}` : null,
    name: "Dobar korak", live: Boolean(domain) && liveValue === "true",
    locale: { lang: locale, hreflang: locale, ogLocale: locale.replace("-", "_"), intl: locale },
    routeSlugs: { "/": "/", "/inquiry": "/upit", "/privacy": "/privatnost", "/employers": key === "si" ? "/delodajalci" : "/poslodavci", "/blog": "/blog" },
  };
}

export const TENANTS: Record<MarketKey, SiteConfig> = {
  ba: site("ba", import.meta.env.VITE_MARKET_BA_DOMAIN, import.meta.env.VITE_MARKET_BA_LIVE, "bs-BA"),
  rs: site("rs", import.meta.env.VITE_MARKET_RS_DOMAIN, import.meta.env.VITE_MARKET_RS_LIVE, "sr-RS"),
  si: site("si", import.meta.env.VITE_MARKET_SI_DOMAIN, import.meta.env.VITE_MARKET_SI_LIVE, "sl-SI"),
};

export const DEV_TENANT = TENANTS.ba;

function hostname(value: string | null | undefined): string | null {
  if (!value || /[\s/@?#\\]/.test(value)) return null;
  try { return new URL(`http://${value}`).hostname.toLowerCase(); } catch { return null; }
}

const byHost = new Map<string, SiteConfig>();
for (const tenant of Object.values(TENANTS)) {
  if (!tenant.domain) continue;
  const aliases = [tenant.domain, `www.${tenant.domain}`];
  for (const host of aliases) {
    if (byHost.has(host)) throw new Error("Each market must have its own distinct domain.");
    byHost.set(host, tenant);
  }
}

const configuredPreviewHosts: string = import.meta.env.VITE_PREVIEW_HOSTS ?? "";
const previewHosts = new Set([
  "localhost", "127.0.0.1",
  ...configuredPreviewHosts.split(",").map((value) => hostname(value.trim())).filter((value): value is string => Boolean(value)),
]);

export function marketFromPath(pathname: string): MarketKey | null {
  const segment = pathname.split(/[/?#]/)[1];
  return marketKeys.includes(segment as MarketKey) ? segment as MarketKey : null;
}

export function isPreviewHost(host: string | null | undefined): boolean {
  const normalized = hostname(host);
  return Boolean(normalized && previewHosts.has(normalized));
}

export function isTenantProductionHost(host: string | null | undefined, tenant: SiteConfig): boolean {
  const normalized = hostname(host);
  return Boolean(normalized && tenant.domain && (normalized === tenant.domain || normalized === `www.${tenant.domain}`));
}

/** Resolve each request independently; unknown production hosts never fall back. */
export function resolveTenant(host: string | null | undefined, pathname = "/"): SiteConfig | null {
  const normalized = hostname(host);
  if (!normalized) return null;
  const configured = byHost.get(normalized);
  if (configured) return configured;
  return isPreviewHost(normalized) ? TENANTS[marketFromPath(pathname) ?? "ba"] : null;
}

export function isSharedPath(pathname: string): boolean {
  return /^\/(?:admin(?:\/|$)|api(?:\/|$)|_|assets(?:\/|$)|images(?:\/|$)|fonts(?:\/|$)|icons(?:\/|$)|src(?:\/|$)|@|node_modules(?:\/|$))/.test(pathname)
    || ["/robots.txt", "/sitemap.xml", "/icon.svg", "/favicon.ico", "/site.webmanifest"].includes(pathname);
}

function splitPath(path: string) {
  const match = path.match(/^([^?#]*)(.*)$/);
  return { pathname: match?.[1] || "/", suffix: match?.[2] || "" };
}

function withoutMarket(tenant: SiteConfig, pathname: string): string {
  const prefix = `/${tenant.key}`;
  return pathname === prefix || pathname === `${prefix}/` ? "/" : pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : pathname;
}

/** Translate localized public URLs into the shared English route tree. */
export function internalPath(tenant: SiteConfig, publicPath: string): string {
  const { pathname, suffix } = splitPath(publicPath);
  if (isSharedPath(pathname)) return publicPath;
  let path = withoutMarket(tenant, pathname);
  for (const [internal, localized] of Object.entries(tenant.routeSlugs)) {
    if (internal === "/") continue;
    if (path === localized || path.startsWith(`${localized}/`)) { path = internal + path.slice(localized.length); break; }
  }
  return `/${tenant.key}${path === "/" ? "" : path}${suffix}`;
}

/** Canonical public URL path; previews keep their explicit market prefix. */
export function localizedPath(tenant: SiteConfig, internal: string, { prefixed = !tenant.domain }: { prefixed?: boolean } = {}): string {
  const { pathname, suffix } = splitPath(internal);
  if (isSharedPath(pathname)) return internal;
  let path = withoutMarket(tenant, pathname);
  for (const [route, localized] of Object.entries(tenant.routeSlugs)) {
    if (route === "/") continue;
    if (path === route || path.startsWith(`${route}/`)) { path = localized + path.slice(route.length); break; }
  }
  path = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return `${prefixed ? `/${tenant.key}` : ""}${path === "/" ? prefixed ? "" : "/" : path}${suffix}`;
}
