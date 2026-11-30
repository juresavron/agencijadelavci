import { expect, test, type Locator, type Page } from "@playwright/test";
import { inquiryExperienceCopy } from "../src/lib/inquiry-experience";
import { markets, type MarketKey } from "../src/lib/markets";
import { audienceInquiryCopy } from "../src/lib/audience-inquiry";
import { ui } from "../src/lib/interface";

async function openInquiry(page: Page, market: MarketKey = "ba", query = "") {
  await page.goto(`/${market}/upit${query}`);
  await expect(page.locator('input[name="name"]')).toBeEnabled();
}

async function completeWorkerInquiry(page: Page) {
  await page.locator('input[name="name"]').fill("Amir Hadžić");
  await page.locator('input[name="email"]').fill("amir@example.com");
  await page.locator('select[name="citizenship"]').selectOption("BA");
  await page.locator('select[name="situation"]').selectOption("permit");
  await page.locator('textarea[name="message"]').fill("Imam ponudu za rad. Koji su naredni koraci?\nHvala & lijep pozdrav.");
  await page.locator('input[name="consent"]').check();
}

async function expectAssociatedError(field: Locator, message: string) {
  await expect(field).toHaveAttribute("aria-invalid", "true");
  await expect.poll(() => field.evaluate((element) => {
    return (element.getAttribute("aria-describedby") ?? "").split(/\s+/)
      .map((id) => document.getElementById(id))
      .filter((description) => description?.classList.contains("field-error"))
      .map((description) => description?.textContent?.trim())
      .join(" ");
  })).toBe(message);
}

for (const market of ["ba", "rs", "si"] as const) {
  test(`${market}: localized validation focuses the first problem and clears corrected errors`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openInquiry(page, market);
    const copy = inquiryExperienceCopy[market];
    const name = page.locator('input[name="name"]');
    const email = page.locator('input[name="email"]');
    const citizenship = page.locator('select[name="citizenship"]');
    const situation = page.locator('select[name="situation"]');
    const message = page.locator('textarea[name="message"]');
    const consent = page.locator('input[name="consent"]');
    await name.fill("   ");
    await email.fill("not-an-email");
    await message.fill("   ");
    await page.getByRole("button", { name: markets[market].contact.form.submit, exact: true }).click();

    await expect(name).toBeFocused();
    await expectAssociatedError(name, copy.errors.name);
    await expectAssociatedError(email, copy.errors.email);
    await expectAssociatedError(situation, copy.errors.situation);
    await expectAssociatedError(message, copy.errors.message);
    await expectAssociatedError(consent, copy.errors.consent);
    if (market === "si") await expectAssociatedError(citizenship, copy.errors.citizenship);
    await expect(page.locator("form").getByRole("alert")).toContainText(markets[market].contact.form.validation);
    await expect(page.locator(".inquiry-review")).not.toBeVisible();

    const emailId = await email.getAttribute("id");
    expect(emailId).toBeTruthy();
    await page.locator(".inquiry-errors").locator(`a[href="#${emailId}"]`).click();
    await expect(email).toBeFocused();
    await name.fill("Amir Hadžić");
    await expect(name).not.toHaveAttribute("aria-invalid", "true");
    await expectAssociatedError(email, copy.errors.email);
    await expect(message).toHaveValue("   ");
    await email.fill("amir@example.com");
    await expect(email).not.toHaveAttribute("aria-invalid", "true");
    await expectAssociatedError(message, copy.errors.message);
    await citizenship.selectOption("BA");
    await situation.selectOption("permit");
    await message.fill("Želim provjeriti naredne korake za rad u Sloveniji.");
    await consent.check();
    await expect(page.locator(".inquiry-errors")).not.toBeVisible();
    await page.getByRole("button", { name: markets[market].contact.form.submit, exact: true }).click();
    await expect(page.locator(".inquiry-review")).toBeFocused();
  });
}

test("changing the worker topic updates guidance without replacing the written inquiry", async ({ page }) => {
  await openInquiry(page, "ba", "?tema=work");
  const copy = inquiryExperienceCopy.ba;
  const topic = page.locator('select[name="situation"]');
  const message = page.locator('textarea[name="message"]');
  await expect(message).toHaveAttribute("placeholder", copy.workerGuidance.work.placeholder);
  await expect(page.locator("form")).toContainText(copy.workerGuidance.work.hint);
  const written = "Već imam ponudu & svoj opis. Nemojte ga zamijeniti.";
  await message.fill(written);
  await topic.selectOption("permit");
  await expect(message).toHaveAttribute("placeholder", copy.workerGuidance.permit.placeholder);
  await expect(page.locator("form")).toContainText(copy.workerGuidance.permit.hint);
  await expect(message).toHaveValue(written);
  await topic.selectOption("work");
  await expect(message).toHaveValue(written);
});

test("editing an employer review returns to the company and retains the inquiry", async ({ page }) => {
  await openInquiry(page, "ba", "?za=employer");
  await completeWorkerInquiry(page);
  const company = page.locator('input[name="company"]');
  await company.fill("   ");
  await page.locator('select[name="citizenship"]').selectOption("");
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  await expect(company).toBeFocused();
  await expectAssociatedError(company, inquiryExperienceCopy.ba.errors.company);
  await company.fill("Metal & Most d.o.o.");
  await expect(company).not.toHaveAttribute("aria-invalid", "true");
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  const review = page.locator(".inquiry-review");
  await expect(review).toBeFocused();
  await expect(review.locator("pre")).toContainText(`${audienceInquiryCopy.ba.company}: Metal & Most d.o.o.`);
  await page.getByRole("button", { name: ui.ba.edit, exact: true }).click();
  await expect(company).toBeFocused();
  await expect(company).toHaveValue("Metal & Most d.o.o.");
  await expect(page.locator('input[name="name"]')).toHaveValue("Amir Hadžić");
  await expect(page.locator('input[name="email"]')).toHaveValue("amir@example.com");
  await expect(page.locator('select[name="citizenship"]')).toHaveValue("");
  await expect(page.locator('select[name="situation"]')).toHaveValue("permit");
  await expect(page.locator('textarea[name="message"]')).toHaveValue(/Hvala & lijep pozdrav\./);
  await expect(page.locator('input[name="consent"]')).toBeChecked();
});

test("copying a reviewed inquiry is explicit and preserves its complete Unicode text", async ({ page }) => {
  await page.addInitScript(() => {
    const writes: string[] = [];
    Object.defineProperty(window, "__inquiryClipboardWrites", { value: writes });
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => { writes.push(text); } },
    });
  });
  await openInquiry(page);
  const requests: string[] = [];
  page.on("request", (request) => {
    if (!["GET", "HEAD"].includes(request.method())) requests.push(request.url());
  });
  await completeWorkerInquiry(page);
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  const draft = page.locator("#inquiry-draft");
  await expect(draft).toBeVisible();
  const text = await draft.textContent();
  const writes = () => page.evaluate(() => (window as unknown as { __inquiryClipboardWrites: string[] }).__inquiryClipboardWrites);
  expect(await writes()).toEqual([]);
  await page.getByRole("button", { name: inquiryExperienceCopy.ba.copyAction, exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(inquiryExperienceCopy.ba.copied);
  expect(await writes()).toEqual([text]);
  expect(requests).toEqual([]);
});

test("clipboard denial selects the complete review for manual copying", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async () => { throw new DOMException("Permission denied", "NotAllowedError"); } },
    });
  });
  await openInquiry(page);
  await completeWorkerInquiry(page);
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  const draft = page.locator("#inquiry-draft");
  await expect(draft).toBeVisible();
  const text = await draft.textContent();
  await page.getByRole("button", { name: inquiryExperienceCopy.ba.copyAction, exact: true }).click();
  await expect(page.getByRole("status")).toHaveText(inquiryExperienceCopy.ba.copyFailed);
  await expect(draft).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.getSelection()?.toString())).toBe(text);
  await expect(page.locator(".inquiry-review")).toBeVisible();
});

for (const width of [320, 390]) {
  test(`${width}px enquiry uses one page gutter and one heading through review and editing`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const market of ["ba", "rs", "si"] as const) {
      await openInquiry(page, market, "?tema=permit");
      const enquiry = page.locator(".enquiry-page");
      const heading = page.getByRole("heading", { level: 1 });
      const initialHeading = await heading.textContent();
      await expect(enquiry).toHaveAttribute("data-step", "form");
      await expect(heading).toHaveCount(1);
      await expect(page.locator(".enquiry-heading")).toBeVisible();
      await expect(page.locator(".inquiry-card")).toHaveCSS("padding", "0px");
      await expect(page.locator(".inquiry-card")).toHaveCSS("border-top-width", "0px");
      await expect(page.locator(".inquiry-card")).toHaveCSS("box-shadow", "none");
      const control = page.locator('input[name="name"]');
      await expect(control).toBeInViewport({ ratio: 1 });
      const box = await control.boundingBox();
      expect(box!.x).toBeCloseTo(20, 0);
      expect(box!.width).toBeCloseTo(width - 40, 0);
      expect(box!.y + box!.height).toBeLessThan(500);

      await completeWorkerInquiry(page);
      await page.getByRole("button", { name: markets[market].contact.form.submit, exact: true }).click();
      await expect(enquiry).toHaveAttribute("data-step", "review");
      await expect(heading).toHaveCount(1);
      await expect(heading).toHaveAttribute("id", "review-title");
      await expect(heading).toHaveText(ui[market].ready);
      await expect(heading).toBeInViewport();
      const titleBox = await heading.boundingBox();
      expect(titleBox!.x).toBeCloseTo(20, 0);
      expect(titleBox!.width).toBeCloseTo(width - 40, 0);
      await expect(page.locator(".enquiry-heading")).not.toBeVisible();
      await expect(page.locator(".whatsapp-placeholder")).toHaveCount(0);
      await expect(page.locator(".inquiry-review .button-disabled")).toHaveCount(0);
      const copy = page.getByRole("button", { name: inquiryExperienceCopy[market].copyAction, exact: true });
      const edit = page.getByRole("button", { name: ui[market].edit, exact: true });
      const copyBox = await copy.boundingBox();
      const editBox = await edit.boundingBox();
      expect(copyBox!.x).toBeCloseTo(20, 0);
      expect(copyBox!.width).toBeCloseTo(width - 40, 0);
      expect(editBox!.y).toBeGreaterThanOrEqual(copyBox!.y + copyBox!.height);
      expect(editBox!.width).toBeCloseTo(width - 40, 0);
      await expect(edit).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

      await edit.click();
      await expect(enquiry).toHaveAttribute("data-step", "form");
      await expect(heading).toHaveCount(1);
      await expect(heading).toHaveText(initialHeading!);
      await expect(page.locator(".enquiry-heading")).toBeVisible();
      await expect(control).toBeFocused();
      await expect(control).toHaveValue("Amir Hadžić");
      await expect(page.locator('input[name="email"]')).toHaveValue("amir@example.com");
      await expect(page.locator('select[name="citizenship"]')).toHaveValue("BA");
      await expect(page.locator('select[name="situation"]')).toHaveValue("permit");
      await expect(page.locator('textarea[name="message"]')).toHaveValue("Imam ponudu za rad. Koji su naredni koraci?\nHvala & lijep pozdrav.");
      await expect(page.locator('input[name="consent"]')).toBeChecked();
    }
  });
}
