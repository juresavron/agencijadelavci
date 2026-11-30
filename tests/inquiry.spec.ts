import { expect, test, type Page } from "@playwright/test";
import { contactLinks, parseContacts } from "../src/lib/contact";
import { markets } from "../src/lib/markets";
import { audienceInquiryCopy } from "../src/lib/audience-inquiry";

async function completeForm(page: Page) {
  await page.locator('input[name="name"]').fill("Amir Hadžić");
  await page.locator('input[name="email"]').fill("amir@example.com");
  await page.locator('select[name="citizenship"]').selectOption("BA");
  await page.locator('select[name="situation"]').selectOption("permit");
  await page.locator('textarea[name="message"]').fill("Želim raditi u Sloveniji. Imam ponudu & pitanje o dozvoli.\nHvala!");
  await page.locator('input[name="consent"]').check();
}

test("required fields and consent prevent an incomplete request", async ({ page }) => {
  await page.goto("/ba/upit");
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  await expect(page.locator(".inquiry-review")).not.toBeVisible();
  await expect(page.locator('input[name="name"]:invalid')).toHaveCount(1);
  await completeForm(page);
  await page.locator('input[name="consent"]').uncheck();
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  await expect(page.locator(".inquiry-review")).not.toBeVisible();
  await expect(page.locator('input[name="consent"]:invalid')).toHaveCount(1);
});

test("whitespace-only descriptions are rejected", async ({ page }) => {
  await page.goto("/ba/upit");
  await completeForm(page);
  await page.locator('textarea[name="message"]').fill("   ");
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  await expect(page.locator("form").getByRole("alert")).toHaveText(markets.ba.contact.form.validation);
  await expect(page.locator(".inquiry-review")).not.toBeVisible();
});

test("the request is reviewed locally and both contact drafts retain its full text", async ({ page }) => {
  await page.goto("/ba/upit");
  const outgoing: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith("http://127.0.0.1:3100")) outgoing.push(request.url());
  });
  await completeForm(page);
  await page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true }).click();
  const review = page.locator(".inquiry-review");
  await expect(review).toBeVisible();
  await expect(review).toBeFocused();
  await expect(review.locator("pre")).toContainText("Amir Hadžić");
  await expect(review.locator("pre")).toContainText("Bosna i Hercegovina");
  await expect(review.locator("pre")).toContainText("Imam ponudu & pitanje o dozvoli.");
  const message = await review.locator("pre").textContent();
  const whatsappHref = await page.getByRole("link", { name: "Otvori WhatsApp" }).getAttribute("href");
  const whatsapp = new URL(whatsappHref!);
  expect(whatsapp.origin).toBe("https://wa.me");
  expect(whatsapp.pathname).toBe("/15555550100");
  expect(whatsapp.searchParams.get("text")).toBe(message);
  const emailHref = await page.getByRole("link", { name: "Otvori e-mail" }).getAttribute("href");
  const email = new URL(emailHref!);
  expect(email.protocol).toBe("mailto:");
  expect(email.pathname).toBe("hello@example.com");
  expect(email.searchParams.get("body")).toBe(message);
  expect(email.searchParams.get("subject")).toBe("Upit za rad u Sloveniji");
  expect(outgoing).toEqual([]);
  await page.getByRole("button", { name: "Uredi upit" }).click();
  await expect(page.locator('input[name="name"]')).toHaveValue("Amir Hadžić");
  await expect(page.locator('input[name="name"]')).toBeFocused();
  await expect(page.locator('textarea[name="message"]')).toHaveValue(/Imam ponudu & pitanje o dozvoli\./);
});

test("a focused review stays below the sticky header on narrow phones and short landscape screens", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cases = [
    { market: "si", width: 320, height: 844 },
    { market: "si", width: 360, height: 844 },
    { market: "ba", width: 844, height: 390 },
    { market: "rs", width: 844, height: 390 },
    { market: "si", width: 844, height: 390 },
  ] as const;
  for (const { market, width, height } of cases) {
    await page.setViewportSize({ width, height });
    await page.goto(`/${market}/upit?tema=permit`);
    await completeForm(page);
    await page.getByRole("button", { name: markets[market].contact.form.submit, exact: true }).click();
    const review = page.locator(".inquiry-review");
    await expect(review).toBeFocused();
    await expect(review.getByRole("heading", { level: 3 })).toBeInViewport();
    await expect.poll(() => review.evaluate((element) => element.getBoundingClientRect().top - (document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0))).toBeGreaterThanOrEqual(-1);
  }
});

test("employer inquiries require a company and produce the employer contact draft", async ({ page }) => {
  const employer = audienceInquiryCopy.ba;
  await page.goto("/ba/upit?za=employer");
  const company = page.locator('input[name="company"]');
  const nationality = page.locator('select[name="citizenship"]');
  await expect(company).toBeVisible();
  await expect(nationality).toHaveValue("");
  await expect(nationality).not.toHaveAttribute("required", "");
  await page.locator('input[name="name"]').fill("Jelena Popović");
  await page.locator('input[name="email"]').fill("jelena@example.com");
  await page.locator('select[name="situation"]').selectOption("permit");
  await page.locator('textarea[name="message"]').fill("Potrebna nam je podrška za tri radnika. Dokumenti & naredni koraci?");
  await page.locator('input[name="consent"]').check();
  const prepare = page.getByRole("button", { name: markets.ba.contact.form.submit, exact: true });
  await prepare.click();
  await expect(page.locator('input[name="company"]:invalid')).toHaveCount(1);
  await expect(page.locator(".inquiry-review")).not.toBeVisible();
  await company.fill("   ");
  await prepare.click();
  await expect(page.locator(".inquiry-review")).not.toBeVisible();
  await expect(page.locator("form").getByRole("alert")).toBeVisible();
  await company.fill("Metal & Most d.o.o.");
  await prepare.click();
  const review = page.locator(".inquiry-review");
  await expect(review).toBeFocused();
  const draft = review.locator("pre");
  await expect(draft).toContainText(`${employer.roleLabel}: ${employer.employerLabel}`);
  await expect(draft).toContainText(`${employer.company}: Metal & Most d.o.o.`);
  await expect(draft).toContainText("Jelena Popović");
  await expect(draft).not.toContainText(`${employer.employerCitizenship}:`);
  const text = await draft.textContent();
  const email = new URL((await page.getByRole("link", { name: "Otvori e-mail" }).getAttribute("href"))!);
  expect(email.searchParams.get("subject")).toBe(employer.employerSubject);
  expect(email.searchParams.get("body")).toBe(text);
  const whatsapp = new URL((await page.getByRole("link", { name: "Otvori WhatsApp" }).getAttribute("href"))!);
  expect(whatsapp.searchParams.get("text")).toBe(text);
});

test("missing, invalid, or repeated employer parameters retain the normal worker form", async ({ page }) => {
  for (const query of ["", "za=worker", "za=unknown", "za=", "za=worker&za=employer", "za=employer&za=employer"]) {
    await page.goto(`/ba/upit?${query}`);
    await expect(page.locator('input[name="name"]')).toBeEnabled();
    await expect(page.locator('input[name="company"]')).toHaveCount(0);
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('select[name="citizenship"]')).toHaveValue("BA");
    await expect(page.locator('select[name="citizenship"]')).toHaveAttribute("required", "");
    await expect(page.getByRole("radio")).toHaveCount(0);
  }
});

test("placeholder contact destinations cannot become actionable links", () => {
  const missing = parseContacts();
  expect(missing).toEqual({ whatsapp: null, email: null });
  expect(contactLinks(missing, "Test", "An inquiry")).toEqual({ whatsapp: null, email: null });
  expect(parseContacts("+386 YOUR NUMBER", "your business email")).toEqual({ whatsapp: null, email: null });
  expect(parseContacts("15555550100", "hello@example.com\r\nBcc:other@example.com").email).toBeNull();
});

test("contact text preserves Unicode and cannot inject query fields", () => {
  const contacts = parseContacts("+1 (555) 555-0100", "hello@example.com");
  const message = "Đorđe & Željko?\nSlovenija #novi-početak &bcc=other@example.com";
  const links = contactLinks(contacts, "Pomoć & rad", message);
  expect(new URL(links.whatsapp!).searchParams.get("text")).toBe(message);
  const email = new URL(links.email!);
  expect(email.searchParams.get("body")).toBe(message);
  expect(email.searchParams.has("bcc")).toBe(false);
  expect(email.searchParams.get("subject")).toBe("Pomoć & rad");
});
