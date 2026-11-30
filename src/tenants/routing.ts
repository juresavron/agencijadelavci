import { internalPath, isSharedPath, isTenantProductionHost, localizedPath, marketFromPath, resolveTenant, TENANTS } from "./index";

/** Host-aware URL translation shared by SSR and browser navigation. */
export const tenantRewrite = {
  input: ({ url }: { url: URL }): URL | undefined => {
    if (isSharedPath(url.pathname)) return;
    const tenant = resolveTenant(url.hostname, url.pathname);
    if (!tenant) return;
    const path = internalPath(tenant, url.pathname);
    if (path === url.pathname) return;
    const rewritten = new URL(url.href);
    rewritten.pathname = path;
    return rewritten;
  },
  output: ({ url }: { url: URL }): URL | undefined => {
    if (isSharedPath(url.pathname)) return;
    const current = resolveTenant(url.hostname, url.pathname);
    if (!current) return;
    const requested = marketFromPath(url.pathname);
    const tenant = requested ? TENANTS[requested] : current;
    const production = isTenantProductionHost(url.hostname, current);
    const rewritten = new URL(url.href);
    if (production && tenant.key !== current.key) {
      if (!tenant.domain) return;
      rewritten.protocol = "https:";
      rewritten.host = tenant.domain;
    }
    rewritten.pathname = localizedPath(tenant, url.pathname, { prefixed: !production });
    return rewritten.href === url.href ? undefined : rewritten;
  },
};
