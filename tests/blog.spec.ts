import { expect, test, type Page } from "@playwright/test";
import { blogCopy, blogPostKeys, blogPostPath, getBlogPosts } from "../src/lib/blog";
import { marketKeys, markets, type MarketKey } from "../src/lib/markets";
import { waitForPublicEnhancementsReady } from "./support/hydration";

const siteOrigin = "http://127.0.0.1:3100";

async function expectBlogMetadata(page: Page, market: MarketKey, postKey?: typeof blogPostKeys[number]) {
  const path = postKey ? blogPostPath(market, postKey) : `/${market}/blog`;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${siteOrigin}${path}`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const alternates = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((links) => Object.fromEntries(links.map((link) => [link.getAttribute("hreflang"), link.getAttribute("href")])));
  expect(alternates).toEqual(Object.fromEntries([
    ...marketKeys.map((key) => [markets[key].locale, `${siteOrigin}${postKey ? blogPostPath(key, postKey) : `/${key}/blog`}`]),
    ["x-default", `${siteOrigin}${postKey ? blogPostPath("ba", postKey) : "/ba/blog"}`],
  ]));
}

for (const market of marketKeys) {
  test(`${market} readers can discover an article from home, prepare an inquiry, and return`, async ({ page }) => {
    const copy = blogCopy[market];
    const posts = getBlogPosts(market);
    await page.goto(`/${market}`);
    // Vite can finish cold dependency optimization with a full reload. Wait for
    // actual hydration before testing SPA navigation; no-JS links are separate.
    await waitForPublicEnhancementsReady(page);
    const teaser = page.locator("#blog");
    await expect(teaser.getByRole("heading", { name: copy.homeTitle, exact: true })).toBeVisible();
    for (const post of posts) await expect(teaser.locator(`a[href="${blogPostPath(market, post.key)}"]`)).toHaveCount(1);
    await teaser.getByRole("link", { name: copy.allArticles, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${market}/blog$`));
    await expect(page.locator("html")).toHaveAttribute("lang", markets[market].locale);
    await expect(page.getByRole("heading", { level: 1, name: copy.title, exact: true })).toBeVisible();
    await waitForPublicEnhancementsReady(page);
    const post = posts[0];
    await page.locator(`main a[href="${blogPostPath(market, post.key)}"]`).first().click();
    await expect(page.getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
    await waitForPublicEnhancementsReady(page);
    await expect(page.locator("html")).toHaveAttribute("lang", markets[market].locale);
    const topic = post.key === "first-steps" ? "work" : post.key === "work-permits" ? "permit" : "";
    const cta = page.locator("main").getByRole("link", { name: copy.ctaLabel, exact: true });
    await expect(cta).toHaveAttribute("href", `/${market}/upit${topic ? `?tema=${topic}` : ""}`);
    await cta.click();
    await expect(page).toHaveURL((url) => url.pathname === `/${market}/upit` && url.search === (topic ? `?tema=${topic}` : ""));
    await expect(page.locator('input[name="name"]')).toBeEnabled();
    await expect(page.locator('select[name="situation"]')).toHaveValue(topic);
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
    await waitForPublicEnhancementsReady(page);
    await page.getByRole("link", { name: copy.backToBlog, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: copy.title, exact: true })).toBeVisible();
  });
}

test("the 320px menu exposes the blog and keyboard contents links clear the sticky header", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const market of marketKeys) {
    const copy = blogCopy[market];
    await page.goto(`/${market}`);
    await waitForPublicEnhancementsReady(page);
    const menu = page.locator("details.mobile-navigation");
    await menu.locator("summary").click();
    const blog = menu.getByRole("link", { name: copy.label, exact: true });
    await expect(blog).toBeInViewport();
    await blog.click();
    await expect(page.getByRole("heading", { level: 1, name: copy.title, exact: true })).toBeVisible();
    await waitForPublicEnhancementsReady(page);
    const post = getBlogPosts(market)[0];
    await page.locator(`main a[href="${blogPostPath(market, post.key)}"]`).first().click();
    await expect(page.getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
    await waitForPublicEnhancementsReady(page);
    const toc = page.locator("details.article-toc");
    await expect(toc).not.toHaveAttribute("open", "");
    await toc.locator("summary").focus();
    await page.keyboard.press("Enter");
    const contents = page.getByRole("navigation", { name: copy.contents, exact: true });
    await expect(contents).toBeVisible();
    const links = contents.getByRole("link");
    await expect(links).toHaveCount(post.sections.length);
    expect(await links.count()).toBeGreaterThan(1);
    for (const index of [0, (await links.count()) - 1]) {
      const link = links.nth(index);
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^#[a-z0-9-]+$/);
      await link.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      const destination = page.locator(href!);
      await expect(destination).toBeInViewport();
      await expect.poll(() => destination.evaluate((element) => element.getBoundingClientRect().top >= (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0) - 1)).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("unknown articles and another market's localized slug return 404", async ({ page }) => {
  for (const market of marketKeys) {
    expect((await page.goto(`/${market}/blog/unknown-article`))?.status()).toBe(404);
    const localSlugs = new Set(getBlogPosts(market).map((post) => post.slug));
    const otherMarket = market === "si" ? "ba" : "si";
    const foreign = getBlogPosts(otherMarket).find((post) => !localSlugs.has(post.slug));
    expect(foreign).toBeDefined();
    expect((await page.goto(`/${market}/blog/${foreign!.slug}`))?.status()).toBe(404);
  }
  expect((await page.goto("/unknown-market/blog"))?.status()).toBe(404);
});

test("preview metadata follows equivalent articles without indexing previews or publishing a preview sitemap", async ({ page, request }) => {
  test.setTimeout(90_000);
  for (const market of marketKeys) {
    await page.goto(`/${market}/blog?utm_source=check&preview=1`);
    await expectBlogMetadata(page, market);
    for (const post of getBlogPosts(market)) {
      const path = blogPostPath(market, post.key);
      await page.goto(`${path}?utm_source=check&preview=1`);
      await expect(page.getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("lang", markets[market].locale);
      await expectBlogMetadata(page, market, post.key);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
      const topic = post.key === "first-steps" ? "work" : post.key === "work-permits" ? "permit" : "";
      await expect(page.locator("main").getByRole("link", { name: blogCopy[market].ctaLabel, exact: true })).toHaveAttribute("href", `/${market}/upit${topic ? `?tema=${topic}` : ""}`);
      const sourceSection = page.getByRole("region", { name: blogCopy[market].sources, exact: true });
      const sources = await sourceSection.getByRole("link").evaluateAll((links) => links.map((link) => ({ href: link.getAttribute("href"), target: link.getAttribute("target"), rel: link.getAttribute("rel") })));
      expect(sources.length).toBeGreaterThan(0);
      for (const source of sources) {
        const url = new URL(source.href!);
        expect(url.protocol).toBe("https:");
        expect(["www.gov.si", "www.ess.gov.si"]).toContain(url.hostname);
        if (source.target === "_blank") expect(source.rel).toMatch(/noopener/);
      }
      const related = page.getByRole("region", { name: blogCopy[market].relatedArticles, exact: true });
      for (const relatedKey of post.related) await expect(related.locator(`a[href="${blogPostPath(market, relatedKey)}"]`)).toHaveCount(1);
    }
  }
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const entries = await page.evaluate((xml) => {
    const document = new DOMParser().parseFromString(xml, "application/xml");
    return Array.from(document.getElementsByTagName("url")).map((entry) => ({
      url: entry.getElementsByTagName("loc")[0]?.textContent,
      alternates: Array.from(entry.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "link")).map((link) => link.getAttribute("href")),
    }));
  }, await response.text());
  expect(entries).toHaveLength(0);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
});
