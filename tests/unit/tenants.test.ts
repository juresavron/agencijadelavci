import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("VITE_MARKET_BA_DOMAIN", "ba.example.test");
  vi.stubEnv("VITE_MARKET_RS_DOMAIN", "rs.example.test");
  vi.stubEnv("VITE_MARKET_SI_DOMAIN", "si.example.test");
  vi.stubEnv("VITE_MARKET_BA_LIVE", "true");
  vi.stubEnv("VITE_MARKET_RS_LIVE", "true");
  vi.stubEnv("VITE_MARKET_SI_LIVE", "false");
  vi.stubEnv("VITE_PREVIEW_HOSTS", "preview.example.test");
});

afterEach(() => vi.unstubAllEnvs());

describe("market isolation and public URL translation", () => {
  it("resolves configured domains before any competing market path", async () => {
    const { resolveTenant, isTenantProductionHost, TENANTS } = await import("@/tenants");
    expect(resolveTenant("ba.example.test", "/rs/blog")?.key).toBe("ba");
    expect(resolveTenant("www.rs.example.test:443", "/")?.key).toBe("rs");
    expect(isTenantProductionHost("www.rs.example.test", TENANTS.rs)).toBe(true);
    expect(resolveTenant("si.example.test")?.live).toBe(false);
  });

  it("never assigns unknown production hosts a default market", async () => {
    const { resolveTenant } = await import("@/tenants");
    for (const host of ["unknown.example.test", "ba.example.test.attacker.invalid", "preview.example.test.attacker.invalid", "ba.example.test/path", "user@ba.example.test", null]) {
      expect(resolveTenant(host, "/ba")).toBeNull();
    }
  });

  it("allows only explicit preview hosts and preserves all three preview markets", async () => {
    const { resolveTenant, isPreviewHost } = await import("@/tenants");
    for (const host of ["localhost:3000", "127.0.0.1:3100", "preview.example.test"]) {
      expect(isPreviewHost(host)).toBe(true);
      expect(resolveTenant(host, "/si/blog")?.key).toBe("si");
      expect(resolveTenant(host, "/rs/upit")?.key).toBe("rs");
      expect(resolveTenant(host, "/ba")?.key).toBe("ba");
    }
    expect(isPreviewHost("unlisted.workers.dev")).toBe(false);
  });

  it("converts existing localized paths to the shared English route tree", async () => {
    const { TENANTS, internalPath } = await import("@/tenants");
    expect(internalPath(TENANTS.ba, "/ba/upit?tema=permit#sadrzaj")).toBe("/ba/inquiry?tema=permit#sadrzaj");
    expect(internalPath(TENANTS.si, "/delodajalci")).toBe("/si/employers");
    expect(internalPath(TENANTS.rs, "/rs/privatnost")).toBe("/rs/privacy");
    expect(internalPath(TENANTS.ba, "/")).toBe("/ba");
  });

  it("emits unprefixed production URLs and prefixed preview URLs", async () => {
    const { TENANTS, localizedPath } = await import("@/tenants");
    expect(localizedPath(TENANTS.si, "/si/employers")).toBe("/delodajalci");
    expect(localizedPath(TENANTS.ba, "/ba/inquiry?tema=work#sadrzaj", { prefixed: true })).toBe("/ba/upit?tema=work#sadrzaj");
    expect(localizedPath(TENANTS.ba, "/ba/upit", { prefixed: true })).toBe("/ba/upit");
    expect(localizedPath(TENANTS.rs, "/rs")).toBe("/");
  });

  it("preserves URL queries and fragments through the SSR/browser rewrite pair", async () => {
    const { tenantRewrite } = await import("@/tenants/routing");
    const publicUrl = new URL("https://ba.example.test/upit?tema=permit&za=employer#sadrzaj");
    const internal = tenantRewrite.input({ url: publicUrl });
    expect(internal?.href).toBe("https://ba.example.test/ba/inquiry?tema=permit&za=employer#sadrzaj");
    expect(tenantRewrite.output({ url: internal! })?.href).toBe(publicUrl.href);
    expect(publicUrl.pathname).toBe("/upit");
    const preview = new URL("http://127.0.0.1:3000/si/employers?from=footer#top");
    expect(tenantRewrite.output({ url: preview })?.href).toBe("http://127.0.0.1:3000/si/delodajalci?from=footer#top");
  });

  it("keeps a cross-market link on the selected market's own configured domain", async () => {
    const { tenantRewrite } = await import("@/tenants/routing");
    expect(tenantRewrite.output({ url: new URL("https://ba.example.test/rs/inquiry") })?.href).toBe("https://rs.example.test/upit");
  });

  it("does not rewrite admin, RPC, assets or machine endpoints", async () => {
    const { tenantRewrite } = await import("@/tenants/routing");
    for (const path of ["/admin/login", "/_serverFn/action", "/assets/app.js", "/images/slovenia-share.jpg", "/robots.txt", "/sitemap.xml"]) {
      const url = new URL(path, "https://si.example.test");
      expect(tenantRewrite.input({ url })).toBeUndefined();
      expect(tenantRewrite.output({ url })).toBeUndefined();
    }
  });

  it("keeps domains unset and markets unpublished when configuration is absent", async () => {
    for (const market of ["BA", "RS", "SI"]) { vi.stubEnv(`VITE_MARKET_${market}_DOMAIN`, ""); vi.stubEnv(`VITE_MARKET_${market}_LIVE`, "true"); }
    const { TENANTS, localizedPath } = await import("@/tenants");
    for (const tenant of Object.values(TENANTS)) {
      expect(tenant.domain).toBeNull(); expect(tenant.siteUrl).toBeNull(); expect(tenant.live).toBe(false);
    }
    expect(localizedPath(TENANTS.ba, "/inquiry")).toBe("/ba/upit");
  });

  it("rejects overlapping or malformed configured domains", async () => {
    vi.stubEnv("VITE_MARKET_RS_DOMAIN", "ba.example.test");
    await expect(import("@/tenants")).rejects.toThrow("distinct domain");
    vi.resetModules();
    vi.stubEnv("VITE_MARKET_RS_DOMAIN", "https://rs.example.test/path");
    await expect(import("@/tenants")).rejects.toThrow("bare DNS hostnames");
  });
});
