import { expect, test } from "@playwright/test";

const markets = [
  { key: "ba", dismiss: "Zatvori obavijest o WhatsAppu", soon: "uskoro" },
  { key: "rs", dismiss: "Zatvori obaveštenje o WhatsAppu", soon: "uskoro" },
  { key: "si", dismiss: "Zapri obvestilo o WhatsAppu", soon: "kmalu" },
] as const;

for (const market of markets) {
  test(`${market.key} desktop WhatsApp status can be dismissed without persisting a preference`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${market.key}`);
    const status = page.locator(".whatsapp-placeholder");
    const dismiss = status.getByRole("button", { name: market.dismiss, exact: true });
    await expect(status).toHaveCSS("position", "fixed");
    await expect(status.locator(".whatsapp-placeholder-status")).toHaveText(market.soon);
    await expect(status.locator("a")).toHaveCount(0);
    await expect(dismiss).toBeEnabled();
    const bounds = await dismiss.boundingBox();
    expect(bounds?.width).toBeGreaterThanOrEqual(44);
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
    await dismiss.click();
    await expect(status).toHaveCount(0);
    await page.locator(".header-cta").click();
    await expect(page).toHaveURL(new RegExp(`/${market.key}/upit$`));
    await expect(status).toHaveCount(0);
    await page.reload();
    await expect(status).toHaveCount(0);
    await page.goto(`/${market.key}`);
    await expect(status).toBeVisible();
  });
}

for (const width of [320, 760]) {
  test(`${width}px WhatsApp status stays after public content in normal flow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/ba", "/ba/blog"]) {
      await page.goto(path);
      const status = page.locator(".whatsapp-placeholder");
      await expect(status).toHaveCSS("position", "static");
      await expect(status.locator(".whatsapp-placeholder-label")).toHaveText("WhatsApp");
      await expect(status.locator(".whatsapp-placeholder-status")).toHaveText("uskoro");
      await expect(status.locator("button")).not.toBeVisible();
      await expect(status.locator("a")).toHaveCount(0);
      const geometry = await status.evaluate((element) => {
        const preceding = document.querySelector(".site-footer") ?? document.querySelector("main");
        const box = element.getBoundingClientRect();
        return { top: box.top, precedingBottom: preceding?.getBoundingClientRect().bottom ?? 0, left: box.left, right: box.right, viewport: innerWidth };
      });
      expect(geometry.top).toBeGreaterThanOrEqual(geometry.precedingBottom);
      expect(geometry.left).toBeGreaterThanOrEqual(0);
      expect(geometry.right).toBeLessThanOrEqual(geometry.viewport);
    }
  });
}

test("enquiry pages have no global WhatsApp status on phones or desktop", async ({ page }) => {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const market of markets) {
      await page.goto(`/${market.key}/upit`);
      await expect(page.locator('input[name="name"]')).toBeEnabled();
      await expect(page.locator(".whatsapp-placeholder")).toHaveCount(0);
    }
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test("the inline WhatsApp availability remains readable", async ({ page }) => {
    await page.goto("/si");
    const status = page.locator(".whatsapp-placeholder");
    await expect(status).toHaveCSS("position", "static");
    await expect(status.locator(".whatsapp-placeholder-label")).toHaveText("WhatsApp");
    await expect(status.locator(".whatsapp-placeholder-status")).toHaveText("kmalu");
    await expect(status.locator("button")).not.toBeVisible();
    await expect(status.locator("a")).toHaveCount(0);
    await page.goto("/si/upit");
    await expect(status).toHaveCount(0);
  });
});
