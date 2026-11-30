import { expect, test } from "@playwright/test";
import { marketKeys } from "../src/lib/markets";
import { blogPostPath, getBlogPosts } from "../src/lib/blog";
import { waitForPublicEnhancementsReady } from "./support/hydration";

for (const market of marketKeys) {
  test(`${market} public pages fit phone, menu-breakpoint, tablet and desktop widths`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    const paths = [`/${market}`, `/${market}/blog`, blogPostPath(market, getBlogPosts(market)[0].key), `/${market}/upit`];
    for (const width of [320, 390, 640, 760, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of paths) {
        const response = await page.goto(path);
        expect(response?.status(), `${width}px ${path}`).toBe(200);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        if (path.endsWith("/upit")) await expect(page.locator('input[name="name"]')).toBeEnabled();
        else await waitForPublicEnhancementsReady(page);
        const geometry = await page.evaluate(() => ({
          content: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
          heading: document.querySelector("h1")?.getBoundingClientRect().toJSON(),
          brokenImages: Array.from(document.images).filter(image => image.complete && image.naturalWidth === 0).map(image => image.getAttribute("src")),
        }));
        expect(geometry.content, `${width}px ${path} horizontal overflow`).toBeLessThanOrEqual(geometry.viewport);
        expect(geometry.heading?.left, `${width}px ${path} heading left edge`).toBeGreaterThanOrEqual(0);
        expect(geometry.heading?.right, `${width}px ${path} heading right edge`).toBeLessThanOrEqual(width);
        expect(geometry.brokenImages, `${width}px ${path} images`).toEqual([]);
      }
    }
    expect(errors).toEqual([]);
  });
}
