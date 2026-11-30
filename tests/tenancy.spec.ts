import { expect, test, type APIRequestContext } from "@playwright/test";
import { markets } from "../src/lib/markets";
import { designCopy } from "../src/lib/design-copy";
import { blogPostPath, getBlogPosts } from "../src/lib/blog";
import { TEST_EMAIL, TEST_PASSWORD, TEST_SERVICE_KEY } from "./fixtures/admin-test-data";
import { waitForPublicEnhancementsReady } from "./support/hydration";

const origin = "http://127.0.0.1:3100";
function hostRequest(request: APIRequestContext, host: string, path: string, headers: Record<string, string> = {}) {
  return request.get(`${origin}${path}`, { headers: { host, ...headers }, maxRedirects: 0 });
}
function withoutMarket(path: string) { return path.replace(/^\/(?:ba|rs|si)(?=\/|$)/, "") || "/"; }

test("an unconfigured admin is truthful and guarded rather than offering unusable sign-in", async ({ page, request }) => {
  await page.goto("/admin/overview");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByRole("heading", { name: "Administrator setup required", exact: true })).toBeVisible();
  await expect(page.locator('form,input[name="email"],input[name="password"]')).toHaveCount(0);
  expect((await page.context().cookies()).some((cookie) => cookie.name === "dk_admin_session")).toBe(false);
  for (const path of ["/admin/content", "/admin/media", "/admin/settings", "/admin/activity"]) {
    const response = await request.get(path);
    expect(new URL(response.url()).pathname).toBe("/admin/login");
    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(response.headers()["x-robots-tag"]).toContain("noindex");
    const html = await response.text();
    expect(html).not.toContain(TEST_EMAIL);
    expect(html).not.toContain(TEST_PASSWORD);
    expect(html).not.toContain(TEST_SERVICE_KEY);
  }
});

test("tenant domains keep localized URLs, canonical metadata, and cross-market isolation", async ({ page, request }) => {
  for (const market of ["ba", "rs"] as const) {
    const domain = `${market}.example.test`;
    const response = await page.goto(`http://${domain}:3100/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", markets[market].locale);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(designCopy[market].hero.title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://${domain}/`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index,/);
    const contact = page.locator(".site-header .header-cta");
    await expect(contact).toHaveAttribute("href", "/upit");
    await waitForPublicEnhancementsReady(page);
    await contact.click();
    await expect(page).toHaveURL((url) => url.hostname === domain && url.pathname === "/upit");
    await expect(page.locator('input[name="name"]')).toBeEnabled();
    await expect(page.locator("html")).toHaveAttribute("lang", markets[market].locale);
    const post = getBlogPosts(market)[0];
    await page.goto(`http://${domain}:3100${withoutMarket(blogPostPath(market, post.key))}?utm_source=check`);
    await expect(page.getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://${domain}${withoutMarket(blogPostPath(market, post.key))}`);
    const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(schema.inLanguage).toBe(markets[market].locale);
    expect(schema.headline).toBe(post.title);
    const legacy = await hostRequest(request, domain, `/${market}/upit?tema=work`);
    expect(legacy.status()).toBe(308);
    const location = new URL(legacy.headers().location!);
    expect(location.hostname).toBe(domain);
    expect(location.pathname + location.search).toBe("/upit?tema=work");
    const foreign = market === "ba" ? "rs" : "ba";
    expect((await hostRequest(request, domain, `/${foreign}/upit`)).status()).toBe(404);
    const www = await hostRequest(request, `www.${domain}`, "/upit?tema=permit");
    expect(www.status()).toBe(308);
    expect(www.headers().location).toBe(`https://${domain}/upit?tema=permit`);
    const sitemap = await hostRequest(request, domain, "/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect((await sitemap.text()).match(/<url>/g)).toHaveLength(6);
  }
  for (const host of ["unknown.example.test", "ba.example.test.evil.invalid"]) {
    const response = await hostRequest(request, host, "/", { "x-forwarded-host": "ba.example.test", "x-forwarded-proto": "https" });
    expect(response.status()).toBe(404);
    expect(response.headers()["x-robots-tag"]).toContain("noindex");
  }
  const forwarded = await hostRequest(request, "ba.example.test", "/", { "x-forwarded-host": "rs.example.test" });
  expect(forwarded.status()).toBe(200);
  expect(await forwarded.text()).toContain('lang="bs-BA"');
});

test("the pre-live tenant gates public pages while its admin and previews remain non-indexable", async ({ page, request }) => {
  const domain = "si.example.test";
  const article = withoutMarket(blogPostPath("si", getBlogPosts("si")[0].key));
  for (const path of ["/", "/upit?tema=work", "/delodajalci", "/blog", article]) {
    const response = await hostRequest(request, domain, path);
    expect(response.status()).toBe(503);
    expect(response.headers()["x-robots-tag"]).toBe("noindex, nofollow");
    expect(response.headers()["cache-control"]).toBe("no-store");
    expect(await response.text()).toContain('lang="sl-SI"');
  }
  const admin = await hostRequest(request, domain, "/admin/login");
  expect(admin.status()).toBe(200);
  expect(await admin.text()).toContain("Administrator setup required");
  expect(admin.headers()["x-robots-tag"]).toContain("noindex");
  const robots = await hostRequest(request, domain, "/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
  const sitemap = await hostRequest(request, domain, "/sitemap.xml");
  expect((await sitemap.text()).match(/<url>/g)).toBeNull();
  await page.goto("/si/blog");
  await expect(page.locator("html")).toHaveAttribute("lang", markets.si.locale);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${origin}/si/blog`);
});
