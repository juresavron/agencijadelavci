import { expect, test, type Page } from "@playwright/test";
import { marketKeys } from "../src/lib/markets";
import { audiencePath } from "../src/lib/audiences";
import { blogPostPath, getBlogPosts } from "../src/lib/blog";
import { waitForPublicEnhancementsReady } from "./support/hydration";

async function inspectSizing(page: Page, label: string) {
  const geometry = await page.evaluate(() => {
    function visible(element: HTMLElement) {
      if (element.closest("[hidden]")) return false;
      const closed = element.closest("details:not([open])");
      if (closed && !element.closest("summary")) return false;
      const box = element.getBoundingClientRect(), style = getComputedStyle(element);
      return box.width > 0 && box.height > 0 && style.display !== "none" && style.visibility !== "hidden";
    }
    function measure(element: HTMLElement) {
      const box = element.getBoundingClientRect();
      return { name: element.getAttribute("name") || element.getAttribute("aria-label") || element.textContent?.trim().replace(/\s+/g, " ").slice(0,80), kind: element.className || element.tagName, left: box.left, right: box.right, width: box.width, height: box.height, clipped: !element.classList.contains("whatsapp-placeholder") && !["INPUT", "SELECT", "TEXTAREA"].includes(element.tagName) && (element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1) };
    }
    const controls = Array.from(document.querySelectorAll<HTMLElement>(".button, button, .text-link, .header-cta, .brand, .simple-nav > a, summary, .form-grid input, .form-grid select, .form-grid textarea, .consent, .footer-links a, .footer-utility a")).filter(visible).map(measure);
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("h1, h2, h3, .hero-description, .choice-copy, .process-step, .journey-node, .service-visual-panel, .blog-preview-copy, .article-content, .article-toc, .audience-panel, .inquiry-card, .footer-grid, .whatsapp-placeholder-status")).filter(visible).map(measure);
    const heroWidths = Array.from(document.querySelectorAll<HTMLElement>(".hero-actions .button")).filter(visible).map(element => element.getBoundingClientRect().width);
    const fields = Array.from(document.querySelectorAll<HTMLElement>(".form-grid input, .form-grid select")).filter(visible).map(element => ({ height: element.getBoundingClientRect().height, font: parseFloat(getComputedStyle(element).fontSize) }));
    const footerButton = document.querySelector(".footer-support .button");
    const footerLabel = footerButton && Array.from(footerButton.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
    const footerRange = document.createRange();
    if (footerLabel) footerRange.selectNodeContents(footerLabel);
    const footerLines = footerLabel ? footerRange.getClientRects().length : undefined;
    const formWidth = document.querySelector(".form-grid")?.getBoundingClientRect().width;
    const submit = document.querySelector<HTMLElement>(".form-submit");
    return { content: document.documentElement.scrollWidth, viewport: innerWidth, controls, blocks, heroWidths, fields, footerLines, formWidth, submitWidth: submit && visible(submit) ? submit.getBoundingClientRect().width : undefined, brokenImages: Array.from(document.images).filter(image => image.complete && image.naturalWidth === 0).map(image => image.getAttribute("src")) };
  });
  expect(geometry.content, `${label} page overflow`).toBeLessThanOrEqual(geometry.viewport);
  expect(geometry.brokenImages, `${label} images`).toEqual([]);
  for (const control of geometry.controls) {
    const context = `${label}: ${control.kind} / ${control.name}`;
    expect(control.height, `${context} touch height`).toBeGreaterThanOrEqual(43.5);
    expect(control.left, `${context} left edge`).toBeGreaterThanOrEqual(-.5);
    expect(control.right, `${context} right edge`).toBeLessThanOrEqual(geometry.viewport + .5);
    expect(control.clipped, `${context} clipped content`).toBe(false);
  }
  for (const block of geometry.blocks) {
    expect(block.left, `${label}: ${block.kind} left edge`).toBeGreaterThanOrEqual(-.5);
    expect(block.right, `${label}: ${block.kind} right edge`).toBeLessThanOrEqual(geometry.viewport + .5);
  }
  if (geometry.viewport <= 480 && geometry.footerLines !== undefined) expect(geometry.footerLines, `${label} footer CTA line wrapping`).toBe(1);
  if (geometry.heroWidths.length === 2) expect(Math.abs(geometry.heroWidths[0] - geometry.heroWidths[1]), `${label} paired hero widths`).toBeLessThanOrEqual(1);
  for (const field of geometry.fields) {
    expect(field.height, `${label} field height`).toBeGreaterThanOrEqual(51.5);
    expect(field.font, `${label} field readability`).toBeGreaterThanOrEqual(16);
  }
  if (geometry.submitWidth && geometry.formWidth) expect(Math.abs(geometry.submitWidth - geometry.formWidth), `${label} submit/field alignment`).toBeLessThanOrEqual(1);
  return geometry.controls.length;
}

for (const market of marketKeys) {
  test(`${market} components fit phone, menu-breakpoint, tablet and desktop widths`, async ({ page }) => {
    test.setTimeout(240_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    const longestTitle = getBlogPosts(market).reduce((longest, post) => post.title.length > longest.title.length ? post : longest);
    const paths = [`/${market}`, `/${market}/blog`, blogPostPath(market, longestTitle.key), audiencePath(market, "employer"), `/${market}/upit`, `/${market}/upit?za=employer`, `/${market}/privatnost`];
    let controls = 0, reviews = 0;
    for (const width of [320, 360, 390, 640, 760, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of paths) {
        const response = await page.goto(path);
        const label = `${width}px ${path}`;
        expect(response?.status(), label).toBe(200);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        if (path.includes("/upit")) await expect(page.locator('input[name="name"]')).toBeEnabled();
        else if (await page.locator(".motion-surface").count()) await waitForPublicEnhancementsReady(page);
        controls += await inspectSizing(page, label);
        if (path.includes("/upit")) {
          await page.locator('input[name="name"]').fill("Layout check");
          if (path.includes("za=employer")) await page.locator('input[name="company"]').fill("Layout example");
          await page.locator('select[name="citizenship"]').selectOption("BA");
          await page.locator('select[name="situation"]').selectOption({ index: 1 });
          await page.locator('textarea[name="message"]').fill("Synthetic layout review. No message is sent.");
          await page.locator('input[name="consent"]').check();
          await page.locator(".form-submit").click();
          await expect(page.locator(".inquiry-review")).toBeVisible();
          controls += await inspectSizing(page, `${label} review`);
          reviews += 1;
        }
      }
    }
    expect(errors).toEqual([]);
    console.log(`Component sizing ${market}: 56 page/viewport cases, ${reviews} local review states, ${controls} control measurements passed.`);
  });
}
