import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { blogPostPath, getBlogPosts } from "../../src/lib/blog";
import { marketKeys, markets, type MarketKey } from "../../src/lib/markets";
import { audiencePath } from "../../src/lib/audiences";

function pathWithoutMarket(path: string) { return path.replace(/^\/(?:ba|rs|si)(?=\/|$)/, "") || "/"; }
function domain(market: MarketKey) { return `https://${market}.example.test`; }

beforeEach(() => {
  vi.resetModules();
  for (const market of marketKeys) {
    vi.stubEnv(`VITE_MARKET_${market.toUpperCase()}_DOMAIN`, `${market}.example.test`);
    vi.stubEnv(`VITE_MARKET_${market.toUpperCase()}_LIVE`, "true");
  }
});
afterEach(() => vi.unstubAllEnvs());

describe("tenant production SEO", () => {
  it("publishes equivalent article URLs and factual structured data on each live HTTPS tenant", async () => {
    const { buildBlogMetadata } = await import("../../src/lib/blog-metadata");
    for (const market of marketKeys) {
      const index = buildBlogMetadata(market, undefined, { requestUrl: `${domain(market)}/blog?utm_source=check` });
      expect(index.links.find((link) => link.rel === "canonical")?.href).toBe(`${domain(market)}/blog`);
      for (const post of getBlogPosts(market)) {
        const canonical = domain(market) + pathWithoutMarket(blogPostPath(market, post.key));
        const head = buildBlogMetadata(market, post.key, { requestUrl: `${canonical}?utm_source=check#heading` });
        expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(canonical);
        expect(Object.fromEntries(head.links.filter((link) => link.rel === "alternate").map((link) => [link.hrefLang, link.href]))).toEqual(Object.fromEntries([
          ...marketKeys.map((key) => [markets[key].locale, domain(key) + pathWithoutMarket(blogPostPath(key, post.key))]),
          ["x-default", domain("ba") + pathWithoutMarket(blogPostPath("ba", post.key))],
        ]));
        const robots = head.meta.find((meta) => "name" in meta && meta.name === "robots");
        expect(robots && "content" in robots ? robots.content : "").toMatch(/^index,/);
        expect(head.scripts).toHaveLength(1);
        const schema = JSON.parse(head.scripts![0].children);
        expect(schema).toMatchObject({
          "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title,
          mainEntityOfPage: canonical, inLanguage: markets[market].locale, datePublished: post.date,
          publisher: { "@type": "Organization", name: markets[market].brand },
        });
        expect(schema.author).toBeUndefined();
      }
    }
  });

  it("splits the eighteen indexable pages into six tenant-local sitemap entries each", async () => {
    const { getSitemapEntries, buildSitemapXml, buildRobotsTxt } = await import("../../src/lib/seo-machine");
    const allUrls = new Set<string>();
    for (const market of marketKeys) {
      const context = { requestUrl: domain(market) };
      const entries = getSitemapEntries(market, context);
      const expected = ["/", pathWithoutMarket(audiencePath(market, "employer")), "/blog", ...getBlogPosts(market).map((post) => pathWithoutMarket(blogPostPath(market, post.key)))].map((path) => domain(market) + path);
      expect(entries.map((entry) => entry.url).sort()).toEqual(expected.sort());
      for (const entry of entries) {
        allUrls.add(entry.url);
        const url = new URL(entry.url);
        expect(url.origin).toBe(domain(market));
        expect(url.search + url.hash).toBe("");
        expect(Object.keys(entry.alternates).sort()).toEqual([...marketKeys.map((key) => markets[key].locale), "x-default"].sort());
      }
      expect(buildSitemapXml(market, context).match(/<url>/g)).toHaveLength(6);
      expect(buildRobotsTxt(market, context)).toContain(`Sitemap: ${domain(market)}/sitemap.xml`);
      expect(buildRobotsTxt(market, context)).toContain("Disallow: /admin");
    }
    expect(allUrls.size).toBe(18);
  });

  it("keeps previews, pre-live tenants and missing domains out of indexing and language clusters", async () => {
    vi.stubEnv("VITE_MARKET_SI_LIVE", "false");
    const { buildBlogMetadata } = await import("../../src/lib/blog-metadata");
    const { getSitemapEntries, buildRobotsTxt } = await import("../../src/lib/seo-machine");
    const preview = { requestUrl: "http://127.0.0.1:3100/si/blog", previewOrigin: "http://127.0.0.1:3100" };
    const head = buildBlogMetadata("si", "first-steps", preview);
    expect(head.links.find((link) => link.rel === "canonical")?.href).toBe("http://127.0.0.1:3100" + blogPostPath("si", "first-steps"));
    expect(head.scripts).toBeUndefined();
    expect(getSitemapEntries("si", preview)).toEqual([]);
    expect(getSitemapEntries("si", { requestUrl: domain("si") })).toEqual([]);
    expect(buildRobotsTxt("si", { requestUrl: domain("si") })).toBe("User-agent: *\nDisallow: /\n");
    const live = buildBlogMetadata("ba", "first-steps", { requestUrl: domain("ba") });
    expect(live.links.filter((link) => link.rel === "alternate").map((link) => link.hrefLang)).not.toContain(markets.si.locale);
    vi.stubEnv("VITE_MARKET_BA_DOMAIN", "");
    vi.resetModules();
    const { buildBlogMetadata: missingDomainMetadata } = await import("../../src/lib/blog-metadata");
    const missing = missingDomainMetadata("ba", "first-steps");
    expect(missing.links.some((link) => link.rel === "canonical")).toBe(false);
    expect(missing.scripts).toBeUndefined();
  });
});
