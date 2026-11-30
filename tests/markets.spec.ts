import { expect, test, type Page } from "@playwright/test";
import { markets, marketKeys, type MarketKey } from "../src/lib/markets";
import { designCopy } from "../src/lib/design-copy";
import { audienceCopy, audiencePath } from "../src/lib/audiences";
import { audienceInquiryCopy } from "../src/lib/audience-inquiry";
import { blogCopy } from "../src/lib/blog";
import { waitForPublicEnhancementsReady } from "./support/hydration";

async function expectNoLanguageSwitching(page: Page, key: MarketKey) {
  await expect(page.locator(".market-switcher, .market-links, .footer-markets")).toHaveCount(0);
  await expect(page.getByRole("combobox", { name: /tržište|jezik|svoj trg|language/i })).toHaveCount(0);
  for (const other of marketKeys.filter((candidate) => candidate !== key)) {
    await expect(page.locator(`a[href="/${other}"], a[href^="/${other}/"]`)).toHaveCount(0);
  }
}

test("the default entry point leads to the Bosnian market", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/ba\/?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", markets.ba.locale);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(designCopy.ba.hero.title);
});

for (const key of marketKeys) {
  test(`${key} serves localized landing, inquiry, and privacy pages without language selectors`, async ({ page }) => {
    const market = markets[key];
    await page.goto(`/${key}`);
    await expect(page.locator("html")).toHaveAttribute("lang", market.locale);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(designCopy[key].hero.titleAccent);
    await expect(page.locator("main").getByRole("link", { name: designCopy[key].hero.primaryCta, exact: true }).first()).toHaveAttribute("href", `/${key}/upit`);
    await expectNoLanguageSwitching(page, key);
    await page.goto(`/${key}/upit`);
    await expect(page.locator('input[name="name"]')).toBeEnabled();
    await expect(page.locator("html")).toHaveAttribute("lang", market.locale);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(designCopy[key].footer.title);
    await expect(page.locator('select[name="citizenship"]')).toHaveValue(key === "ba" ? "BA" : key === "rs" ? "RS" : "");
    await expectNoLanguageSwitching(page, key);
    await page.goto(`/${key}/privatnost`);
    await expect(page.locator("html")).toHaveAttribute("lang", market.locale);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: key === "si" ? "Nazaj na začetno stran" : "Nazad na početnu" })).toHaveAttribute("href", `/${key}`);
    await expectNoLanguageSwitching(page, key);
  });

  test(`${key} keeps employer support in a quiet footer journey to the company inquiry`, async ({ page }) => {
    const employerPath = audiencePath(key, "employer");
    const employer = audienceCopy[key].pages.employer;
    const form = audienceInquiryCopy[key];
    await page.goto(`/${key}`);
    await waitForPublicEnhancementsReady(page);
    await expect(page.locator(`a[href="${employerPath}"]`)).toHaveCount(1);
    await expect(page.locator(`header a[href="${employerPath}"], main a[href="${employerPath}"]`)).toHaveCount(0);
    const footerLink = page.locator("footer").getByRole("link", { name: employer.label, exact: true });
    await expect(footerLink).toHaveAttribute("href", employerPath);
    await footerLink.click();
    await expect(page).toHaveURL(new RegExp(`${employerPath}$`));
    await expect(page.locator("html")).toHaveAttribute("lang", markets[key].locale);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(employer.title);
    await waitForPublicEnhancementsReady(page);
    await expect(page.getByText(employer.description, { exact: true })).toBeVisible();
    await expectNoLanguageSwitching(page, key);
    const contact = page.locator("main").getByRole("link", { name: employer.cta, exact: true }).first();
    await expect(contact).toHaveAttribute("href", `/${key}/upit?za=employer`);
    await contact.click();
    await expect(page).toHaveURL(new RegExp(`/${key}/upit\\?za=employer$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(form.employerHeading);
    await expect(page.locator('input[name="name"]')).toBeEnabled();
    await expect(page.locator('input[name="company"]')).toBeVisible();
    await expect(page.locator('input[name="company"]')).toHaveAttribute("required", "");
    await expect(page.getByLabel(form.employerContactName, { exact: false })).toBeVisible();
    await expect(page.locator('select[name="citizenship"]')).toHaveValue("");
    await expect(page.locator('select[name="citizenship"]')).not.toHaveAttribute("required", "");
    await expect(page.getByRole("radio")).toHaveCount(0);
    await expectNoLanguageSwitching(page, key);
  });
}

test("the home page stays concise and sends inquiries to the dedicated page", async ({ page }) => {
  await page.goto("/ba");
  for (const id of ["situacije", "koraci", "kontakt"]) {
    await expect(page.locator(`main > section#${id}`)).toHaveCount(1);
  }
  await expect(page.locator("#podrska, #o-nama, main aside")).toHaveCount(0);
  await expect(page.locator("main form")).toHaveCount(0);
  await expect(page.locator("#kontakt").getByRole("link").first()).toHaveAttribute("href", "/ba/upit");
});

test("an unknown market is a 404 instead of showing the wrong language", async ({ page }) => {
  const response = await page.goto("/unknown-market");
  expect(response?.status()).toBe(404);
});

test("the mobile header contact link reaches a usable inquiry form without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ba");
  await waitForPublicEnhancementsReady(page);
  const contact = page.locator("header").getByRole("link", { name: designCopy.ba.navigation.contact, exact: true });
  await expect(contact).toBeInViewport();
  await contact.click();
  await expect(page).toHaveURL(/\/ba\/upit$/);
  await expect(page.locator('input[name="name"]')).toBeInViewport();
  await expect(page.locator('input[name="name"]')).toBeEnabled();
  const dimensions = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("the mobile menu closes on Escape, outside interaction, navigation, and desktop resizing", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const key of marketKeys) {
    await page.goto(`/${key}`);
    await waitForPublicEnhancementsReady(page);
    const menu = page.locator("details.mobile-navigation");
    const toggle = menu.locator("summary");
    await expect(toggle).toHaveAccessibleName("Meni");
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("open", "");
    await page.keyboard.press("Escape");
    await expect(menu).not.toHaveAttribute("open", "");
    await expect(toggle).toBeFocused();

    await toggle.click();
    await expect(menu).toHaveAttribute("open", "");
    await page.mouse.click(8, 830);
    await expect(menu).not.toHaveAttribute("open", "");

    await toggle.click();
    await menu.getByRole("link", { name: designCopy[key].navigation.services, exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === `/${key}` && url.hash === "#podpora");
    await expect(menu).not.toHaveAttribute("open", "");
    await expect(page.locator("#podpora")).toBeInViewport();

    await toggle.click();
    await menu.getByRole("link", { name: blogCopy[key].label, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name: blogCopy[key].title, exact: true })).toBeVisible();
    await waitForPublicEnhancementsReady(page);
    await expect(menu).not.toHaveAttribute("open", "");

    await toggle.click();
    await page.setViewportSize({ width: 768, height: 844 });
    await expect(menu).not.toHaveAttribute("open", "");
    await expect(toggle).toBeHidden();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(toggle).toBeVisible();
    await expect(menu).not.toHaveAttribute("open", "");
  }
});
