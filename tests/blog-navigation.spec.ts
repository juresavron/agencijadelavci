import { expect, test } from "@playwright/test";
import { blogCopy, blogPostPath, getBlogPosts } from "../src/lib/blog";
import { getBlogSources } from "../src/lib/blog-sources";
import { marketKeys } from "../src/lib/markets";
import { waitForPublicEnhancementsReady } from "./support/hydration";

for (const market of marketKeys) {
  test(`${market} blog stories have one keyboard stop named by their visible title`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${market}/blog`);
    await waitForPublicEnhancementsReady(page);
    const posts = getBlogPosts(market);
    const links = posts.map((post) => page.locator(`main a[href="${blogPostPath(market, post.key)}"]`));
    for (const [index, link] of links.entries()) {
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAccessibleName(posts[index].title);
      const titleId = await link.getAttribute("aria-labelledby");
      expect(titleId).toBeTruthy();
      await expect(link.locator(`#${titleId}`)).toHaveText(posts[index].title);
      await expect(link.locator("a, button, input, select, textarea, [tabindex]")).toHaveCount(0);
    }
    await links[0].focus();
    for (const link of links.slice(1)) {
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();
    }
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { level: 1, name: posts.at(-1)!.title, exact: true })).toBeVisible();
  });

  test(`${market} official sources explain their language and new-tab behavior`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    const post = getBlogPosts(market).find((post) => post.sourceIds.length === 3)!;
    expect(post).toBeDefined();
    await page.goto(blogPostPath(market, post.key));
    const section = page.getByRole("region", { name: blogCopy[market].sources, exact: true });
    const sources = getBlogSources(post.sourceIds, market);
    await expect(section.getByRole("link")).toHaveCount(sources.length);
    for (const source of sources) {
      const link = section.getByRole("link", { name: source.label, exact: true });
      await expect(link).toHaveAttribute("href", source.url);
      await expect(link).toHaveAttribute("hreflang", source.language);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toHaveAccessibleDescription(`${source.languageLabel} · ${source.newTabHint}`);
      const context = section.locator(`#source-${source.id}-context`);
      await expect(context).toBeVisible();
      expect(await context.evaluate((element) => element.getBoundingClientRect().right <= innerWidth)).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("blog story links and source hints remain usable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  try {
    const post = getBlogPosts("ba")[0];
    await page.goto("http://127.0.0.1:3100/ba/blog");
    const story = page.getByRole("link", { name: post.title, exact: true });
    await expect(story).toHaveCount(1);
    await story.click();
    await expect(page.getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
    const section = page.getByRole("region", { name: blogCopy.ba.sources, exact: true });
    const source = getBlogSources(post.sourceIds, "ba")[0];
    await expect(section.getByRole("link", { name: source.label, exact: true })).toHaveAccessibleDescription(`${source.languageLabel} · ${source.newTabHint}`);
  } finally {
    await context.close();
  }
});
