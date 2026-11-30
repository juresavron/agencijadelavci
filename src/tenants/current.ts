import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { isTenantProductionHost, resolveTenant, type SiteConfig } from "./index";
import type { MarketKey } from "@/lib/markets";

export interface TenantRequestContext {
  tenant: SiteConfig | null;
  market: MarketKey;
  preview: boolean;
  requestUrl: string;
  previewOrigin: string | null;
}

function requestContext(baseUrl: string, publicHref?: string): TenantRequestContext {
  const base = new URL(baseUrl);
  const target = publicHref ? new URL(publicHref, base) : base;
  const url = target.origin === base.origin ? target : base;
  const tenant = resolveTenant(url.hostname, url.pathname);
  const preview = !tenant || !isTenantProductionHost(url.hostname, tenant);
  return { tenant, market: tenant?.key ?? "ba", preview, requestUrl: url.href, previewOrigin: preview ? url.origin : null };
}

export const resolveCurrentRequest = createIsomorphicFn()
  .server((publicHref?: string) => requestContext(getRequest().url, publicHref))
  .client((publicHref?: string) => requestContext(window.location.href, publicHref));

export const resolveCurrentTenant = createIsomorphicFn()
  .server(() => requestContext(getRequest().url).tenant)
  .client(() => requestContext(window.location.href).tenant);
