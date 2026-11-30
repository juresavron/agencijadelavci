import { expect, type Page } from "@playwright/test";

/** Client-only journeys start after the existing progressive-enhancement effect.
 * Native/SSR coverage deliberately does not call this helper. */
export async function waitForPublicEnhancementsReady(page: Page) {
  await expect(page.locator(".motion-surface")).toHaveAttribute("data-motion-ready", "true");
}
