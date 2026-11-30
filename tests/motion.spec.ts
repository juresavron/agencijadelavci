import { expect, test, type Locator } from "@playwright/test";
import { waitForPublicEnhancementsReady } from "./support/hydration";

async function activeEntryAnimations(region: Locator) {
  return region.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) =>
    !("transitionProperty" in animation) && !("animationName" in animation) &&
    (animation.playState === "running" || animation.pending)).length);
}

test("content remains readable and usable when IntersectionObserver is unavailable", async ({ page }) => {
  await page.addInitScript(() => { Reflect.deleteProperty(window, "IntersectionObserver"); });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/ba");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await waitForPublicEnhancementsReady(page);
  const groups = page.locator("[data-motion]");
  expect(await groups.count()).toBeGreaterThan(0);
  expect(await groups.evaluateAll((items) => items.every((item) => item.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })))).toBe(true);
  for (const id of ["koraci", "situacije", "podpora", "pitanja", "kontakt"]) await expect(page.locator(`#${id}`)).toBeVisible();
  await page.locator("#podpora .service-link").click();
  await expect(page).toHaveURL(/\/ba\/upit$/);
  await expect(page.locator('input[name="name"]')).toBeEnabled();
  expect(errors).toEqual([]);
});

test("a below-fold entry runs finitely, finishes readable, and does not replay", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 650 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ba");
  // Wait for progressive enhancement before scrolling; an early scroll is
  // intentionally exposed without an entry effect by the hydration fallback.
  await waitForPublicEnhancementsReady(page);
  const process = page.locator("#koraci");
  await process.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect.poll(() => activeEntryAnimations(process), { intervals: [16, 32, 50, 100] }).toBeGreaterThan(0);
  const timings = await process.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) =>
    !("transitionProperty" in animation) && !("animationName" in animation) &&
    (animation.playState === "running" || animation.pending)).map((animation) => {
      const timing = animation.effect!.getComputedTiming();
      return { finite: Number.isFinite(timing.endTime), iterations: timing.iterations, drawsPath: (animation.effect as KeyframeEffect).target instanceof SVGPathElement };
    }));
  expect(timings.length).toBeGreaterThan(0);
  expect(timings.every((timing) => timing.finite && Number.isFinite(timing.iterations))).toBe(true);
  expect(timings.some((timing) => timing.drawsPath)).toBe(true);
  await process.evaluate(async (element) => {
    const animations = element.getAnimations({ subtree: true }).filter((animation) => !("transitionProperty" in animation) && !("animationName" in animation));
    await Promise.all(animations.map((animation) => animation.finished.catch(() => undefined)));
  });
  await expect.poll(() => process.evaluate((element) => element.getAnimations({ subtree: true }).filter((animation) => !("transitionProperty" in animation) && !("animationName" in animation)).length)).toBe(0);
  expect(await process.locator(".process-step h3").evaluateAll((items) => items.every((item) => {
    let opacity = 1;
    for (let current: Element | null = item; current; current = current.parentElement) opacity *= Number(getComputedStyle(current).opacity);
    return opacity >= 0.99 && item.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  }))).toBe(true);
  await expect(process.getByRole("img")).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  await process.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  expect(await activeEntryAnimations(process)).toBe(0);
});

test("deep hash navigation exposes focused controls immediately and preserves keyboard activation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ba#situacije");
  const card = page.locator("#situacije .choice-card").first();
  await waitForPublicEnhancementsReady(page);
  await card.focus();
  await expect(card).toBeFocused();
  await expect(card).toBeInViewport();
  const visibility = await card.evaluate((element) => {
    let opacity = 1;
    let activeAnimations = 0;
    for (let current: Element | null = element; current; current = current.parentElement) {
      opacity *= Number(getComputedStyle(current).opacity);
      activeAnimations += current.getAnimations().filter((animation) =>
        !("transitionProperty" in animation) && !("animationName" in animation) &&
        (animation.playState === "running" || animation.pending)).length;
    }
    return { opacity, activeAnimations, visible: element.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) };
  });
  expect(visibility.visible).toBe(true);
  expect(visibility.opacity).toBeGreaterThanOrEqual(0.99);
  expect(visibility.activeAnimations).toBe(0);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/ba\/upit\?tema=work$/);
  await expect(page.locator('input[name="name"]')).toBeEnabled();
});
