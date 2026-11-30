import { expect, test } from "@playwright/test";
import { designCopy } from "../src/lib/design-copy";
import { ui } from "../src/lib/interface";
import { markets } from "../src/lib/markets";
import { blogCopy, blogPostPath, getBlogPosts } from "../src/lib/blog";
import { waitForPublicEnhancementsReady } from "./support/hydration";

const copy = designCopy.ba;

test("situation cards open the dedicated inquiry page with the selected topic and a working back link", async ({ page }) => {
  await page.goto("/ba");
  await waitForPublicEnhancementsReady(page);
  for (const item of copy.situation.items) {
    const card = page.locator("#situacije").getByRole("link", { name: item.cta, exact: true });
    await expect(card).toHaveAttribute("href", `/ba/upit?tema=${item.value}`);
    await card.click();
    await expect(page).toHaveURL(new RegExp(`/ba/upit\\?tema=${item.value}$`));
    await expect(page.locator('select[name="situation"]')).toHaveValue(item.value);
    await expect(page.locator('input[name="name"]')).toBeEnabled();
    const back = page.getByRole("link", { name: ui.ba.back, exact: true });
    await expect(back).toHaveAttribute("href", "/ba");
    await back.click();
    await expect(page).toHaveURL(/\/ba$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(copy.hero.title);
    await waitForPublicEnhancementsReady(page);
  }
});

test("an unsupported inquiry topic is left for the visitor to choose", async ({ page }) => {
  await page.goto("/ba/upit?tema=unknown");
  await expect(page.locator('select[name="situation"]')).toHaveValue("");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(copy.footer.title);
});

test("FAQ answers can be opened and closed by keyboard with only one answer open at a time", async ({ page }) => {
  await page.goto("/ba#pitanja");
  await waitForPublicEnhancementsReady(page);
  const questions = page.locator("#pitanja details");
  await expect(questions).toHaveCount(3);
  const first = questions.nth(0);
  const second = questions.nth(1);
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first.locator("p")).toBeVisible();
  await expect(first).toHaveAttribute("open", "");
  await second.locator("summary").focus();
  await page.keyboard.press("Space");
  await expect(second.locator("p")).toBeVisible();
  await expect(first.locator("p")).not.toBeVisible();
  await expect(page.locator("#pitanja details[open]")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(page.locator("#pitanja details[open]")).toHaveCount(0);
});

test("the process follows scrolling normally and stays static with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ba");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await waitForPublicEnhancementsReady(page);
  const process = page.locator("#koraci");
  const steps = page.locator("#koraci .process-step");
  const nodes = page.locator("#koraci .journey-node");
  await expect(steps).toHaveCount(3);
  await expect(nodes).toHaveCount(3);
  await expect(process.getByRole("img")).toBeVisible();
  for (const item of copy.pathway.items) await expect(process.getByRole("heading", { name: item.title, exact: true })).toBeVisible();

  for (let index = 0; index < 3; index += 1) {
    await steps.nth(index).evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(steps.nth(index)).toHaveAttribute("data-highlighted", "true");
    await expect(nodes.nth(index)).toHaveAttribute("data-highlighted", "true");
    await expect(process.locator('.process-step[data-highlighted="true"]')).toHaveCount(1);
    await expect(process.locator('.journey-node[data-highlighted="true"]')).toHaveCount(1);
  }

  const service = page.locator("#podpora");
  await service.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect.poll(() => service.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) =>
    !("transitionProperty" in animation) && !("animationName" in animation) &&
    (animation.playState === "running" || animation.pending)).length), { intervals: [16, 32, 50, 100] }).toBeGreaterThan(0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(steps.first()).toHaveAttribute("data-highlighted", "true");
  await expect(nodes.first()).toHaveAttribute("data-highlighted", "true");
  await steps.last().evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  // Allow passive scroll handlers to run, so this verifies that the reduced
  // motion state actually stays fixed after further scrolling.
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  await expect(steps.first()).toHaveAttribute("data-highlighted", "true");
  await expect(nodes.first()).toHaveAttribute("data-highlighted", "true");
  await expect(steps.last()).toHaveAttribute("data-highlighted", "false");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  expect(await page.evaluate(() => document.getAnimations().filter((animation) => animation.playState === "running" || animation.pending).length)).toBe(0);
  for (const item of copy.pathway.items) await expect(process.getByRole("heading", { name: item.title, exact: true })).toBeVisible();

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(steps.last()).toHaveAttribute("data-highlighted", "true");
  await expect(nodes.last()).toHaveAttribute("data-highlighted", "true");
  await steps.nth(1).evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(steps.nth(1)).toHaveAttribute("data-highlighted", "true");
  await expect(nodes.nth(1)).toHaveAttribute("data-highlighted", "true");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ba/upit");
  await expect(page.locator('input[name="name"]')).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().filter((animation) => animation.playState === "running" || animation.pending).length)).toBe(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("core content remains readable and the inquiry form cannot submit personal data", async ({ page }) => {
    await page.goto("/ba");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(copy.hero.title);
    const groups = page.locator("[data-motion]");
    expect(await groups.count()).toBeGreaterThan(0);
    expect(await groups.evaluateAll((items) => items.every((item) => item.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })))).toBe(true);
    const process = page.locator("#koraci");
    for (const item of copy.pathway.items) await expect(process.getByRole("heading", { name: item.title, exact: true })).toBeVisible();
    const artwork = process.getByRole("img");
    await expect(artwork).toHaveCount(1);
    await expect(artwork).toBeVisible();
    expect(await artwork.evaluate((item) => item.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }))).toBe(true);
    const help = page.locator("main").getByRole("link", { name: copy.hero.primaryCta, exact: true }).first();
    await expect(help).toHaveAttribute("href", "/ba/upit");
    await help.click();
    await expect(page).toHaveURL(/\/ba\/upit$/);
    await expect(page.getByText(ui.ba.javascriptRequired, { exact: true })).toBeVisible();
    await expect(page.locator('input[name="name"]')).toBeDisabled();
    await expect(page.locator('textarea[name="message"]')).toBeDisabled();
    await expect(page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true })).toBeDisabled();
  });

  test("the native mobile menu and article contents work without JavaScript", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/si");
    const menu = page.locator("details.mobile-navigation");
    await menu.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("open", "");
    await menu.getByRole("link", { name: blogCopy.si.label, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: blogCopy.si.title, exact: true })).toBeVisible();
    const post = getBlogPosts("si")[0];
    await page.locator(`main a[href="${blogPostPath("si", post.key)}"]`).first().click();
    await expect(page.getByRole("heading", { level: 1, name: post.title, exact: true })).toBeVisible();
    const toc = page.locator("details.article-toc");
    await expect(toc).not.toHaveAttribute("open", "");
    await toc.locator("summary").click();
    await expect(toc).toHaveAttribute("open", "");
    await toc.getByRole("link").first().click();
    await expect(page.locator(`[id="${post.sections[0].id}"]`)).toBeInViewport();
    await page.locator("main").getByRole("link", { name: blogCopy.si.ctaLabel, exact: true }).click();
    await expect(page.locator('input[name="name"]')).toBeDisabled();
    await expect(page.getByText(ui.si.javascriptRequired, { exact: true })).toBeVisible();
  });
});
