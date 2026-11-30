import { expect, test, type Page, type Request } from "@playwright/test";
import { markets } from "../src/lib/markets";
import { blogPostPath, getBlogPosts } from "../src/lib/blog";
import { AUTH_FIXTURE_ORIGIN, TEST_EMAIL, TEST_NON_ADMIN_EMAIL, TEST_PASSWORD, TEST_SERVICE_KEY } from "./fixtures/admin-test-data";

const origin = "http://127.0.0.1:3101";
const adminPages = [
  ["overview", "Overview"],
  ["content", "Website content"],
  ["media", "Media library"],
  ["markets", "Markets"],
  ["settings", "Contact & settings"],
  ["sitemap", "SEO & sitemap"],
  ["activity", "Activity"],
] as const;

async function signIn(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("Email", { exact: true }).fill(TEST_EMAIL);
  await page.getByLabel("Password", { exact: true }).fill(TEST_PASSWORD);
  const captured = page.waitForRequest((request) => request.method() === "POST" && new URL(request.url()).origin === origin);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  const request = await captured;
  await expect(page).toHaveURL(/\/admin\/overview$/);
  return request;
}

function replayHeaders(request: Request, requestOrigin?: string) {
  const captured = request.headers();
  const pairs = Object.entries(captured).filter(([name]) => name === "content-type" || name === "accept" || /^x-(?:tsr|tss|tanstack)-/.test(name));
  if (requestOrigin) pairs.push(["origin", requestOrigin]);
  return Object.fromEntries(pairs);
}

async function fixtureState(page: Page, mode: "role" | "ban" | "expire", enabled?: boolean) {
  const response = await page.request.post(`${AUTH_FIXTURE_ORIGIN}/_fixture/state`, { headers: { "x-fixture-key": TEST_SERVICE_KEY }, data: { mode, enabled } });
  expect(response.status()).toBe(200);
}

async function expectReadOnly(page: Page) {
  await expect(page.locator("main form, input[type=file], [contenteditable=true]")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /^(Save|Publish|Upload|Reset draft|Add image|Delete)\b/i })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /^Edit\b/i })).toHaveCount(0);
}

test.describe("read-only website administration", () => {
  test.describe.configure({ mode: "serial" });
  test.setTimeout(90_000);

  test("private routes, generic login errors, and server-side logout protect the owner session", async ({ page, browser }) => {
    const noScript = await browser.newContext({ javaScriptEnabled: false });
    try {
      const noScriptPage = await noScript.newPage();
      const unsafeUrls: string[] = [];
      noScriptPage.on("request", (request) => {
        const url = new URL(request.url());
        if (url.searchParams.has("password") || url.searchParams.has("email")) unsafeUrls.push(url.pathname);
      });
      await noScriptPage.goto(`${origin}/admin/login`);
      await expect(noScriptPage.locator("form")).toHaveAttribute("method", /post/i);
      await expect(noScriptPage.getByLabel("Email", { exact: true })).toBeDisabled();
      await expect(noScriptPage.getByLabel("Password", { exact: true })).toBeDisabled();
      await expect(noScriptPage.getByRole("button", { name: "Sign in", exact: true })).toBeDisabled();
      await noScriptPage.keyboard.press("Enter");
      await expect(noScriptPage).toHaveURL(`${origin}/admin/login`);
      expect(unsafeUrls).toEqual([]);
    } finally { await noScript.close(); }
    for (const route of ["/admin", ...adminPages.map(([path]) => `/admin/${path}`)]) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/admin\/login$/);
    }
    for (const email of [TEST_EMAIL, "unknown-owner@example.com", TEST_NON_ADMIN_EMAIL]) {
      await page.getByLabel("Email", { exact: true }).fill(email);
      await page.getByLabel("Password", { exact: true }).fill(email === TEST_NON_ADMIN_EMAIL ? TEST_PASSWORD : "incorrect-test-only-password");
      await Promise.all([
        page.waitForResponse((response) => response.request().method() === "POST" && new URL(response.url()).origin === origin),
        page.getByRole("button", { name: "Sign in", exact: true }).click(),
      ]);
      await expect(page.locator("form").getByRole("alert")).toHaveText("Unable to sign in. Check your details or try again later.");
    }
    await signIn(page);
    let cookie = (await page.context().cookies()).find((entry) => entry.name === "dk_admin_session");
    expect(cookie).toBeDefined();
    expect(cookie!.httpOnly).toBe(true);
    expect(cookie!.sameSite).toBe("Strict");
    expect(cookie!.path).toBe("/");
    expect(cookie!.value).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(cookie!.expires - Date.now() / 1000).toBeGreaterThan(7.8 * 3600);
    expect(cookie!.expires - Date.now() / 1000).toBeLessThanOrEqual(8 * 3600);
    expect(await page.evaluate(() => Object.keys(localStorage).filter((key) => /supabase|auth-token/i.test(key)))).toEqual([]);
    try {
      await fixtureState(page, "role", false);
      await page.goto("/admin/overview");
      await expect(page).toHaveURL(/\/admin\/login$/);
    } finally { await fixtureState(page, "role", true); }
    await page.goto("/admin/overview");
    await expect(page.getByRole("heading", { level: 1, name: "Overview", exact: true })).toBeVisible();
    try {
      await fixtureState(page, "ban", true);
      await page.goto("/admin/overview");
      await expect(page).toHaveURL(/\/admin\/login$/);
    } finally { await fixtureState(page, "ban", false); }
    await page.goto("/admin/overview");
    await expect(page.getByRole("heading", { level: 1, name: "Overview", exact: true })).toBeVisible();
    await fixtureState(page, "expire");
    await page.goto("/admin/overview");
    await expect(page).toHaveURL(/\/admin\/login$/);
    await signIn(page);
    cookie = (await page.context().cookies()).find((entry) => entry.name === "dk_admin_session");
    const publicResponse = await page.request.get("/ba");
    const publicHtml = await publicResponse.text();
    expect(publicHtml).not.toContain(TEST_SERVICE_KEY);
    expect(publicHtml).not.toContain(TEST_PASSWORD);
    expect(publicHtml).not.toContain(cookie!.value);
    expect(publicHtml).not.toContain(TEST_EMAIL);
    expect(publicResponse.headers()["cache-control"]).toContain("no-store");
    await page.getByRole("button", { name: "Sign out", exact: true }).click();
    await expect(page).toHaveURL(/\/admin\/login$/);
    const replay = await browser.newContext();
    try {
      await replay.addCookies([cookie!]);
      const replayPage = await replay.newPage();
      await replayPage.goto(`${origin}/admin/content`);
      await expect(replayPage).toHaveURL(/\/admin\/login$/);
    } finally { await replay.close(); }
  });

  test("login and logout server functions reject missing and foreign request origins", async ({ page, browser }) => {
    const loginRequest = await signIn(page);
    const logoutCapture = page.waitForRequest((request) => request.method() === "POST" && new URL(request.url()).origin === origin);
    await page.getByRole("button", { name: "Sign out", exact: true }).click();
    const logoutRequest = await logoutCapture;
    await expect(page).toHaveURL(/\/admin\/login$/);
    const visitor = await browser.newContext();
    try {
      for (const requestOrigin of [undefined, "https://foreign.example.com"]) {
        const response = await visitor.request.post(loginRequest.url(), { headers: replayHeaders(loginRequest, requestOrigin), data: loginRequest.postDataBuffer()!, maxRedirects: 0 });
        expect(response.status()).toBe(403);
        expect((await visitor.cookies()).some((cookie) => cookie.name === "dk_admin_session")).toBe(false);
      }
    } finally { await visitor.close(); }
    await signIn(page);
    for (const requestOrigin of [undefined, "https://foreign.example.com"]) {
      const response = await page.request.post(logoutRequest.url(), { headers: replayHeaders(logoutRequest, requestOrigin), data: logoutRequest.postDataBuffer()!, maxRedirects: 0 });
      expect(response.status()).toBe(403);
      await page.goto("/admin/overview");
      await expect(page).toHaveURL(/\/admin\/overview$/);
      await expect(page.getByRole("heading", { level: 1, name: "Overview", exact: true })).toBeVisible();
    }
  });

  test("every admin section remains read-only and content links preserve market scope", async ({ page }) => {
    await signIn(page);
    for (const [path, heading] of adminPages) {
      await page.goto(`/admin/${path}?market=all`);
      await expect(page.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible();
      await expectReadOnly(page);
    }
    await page.goto("/admin/content?market=ba&edit=home");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expectReadOnly(page);
    await expect(page.getByRole("combobox", { name: "Change market", exact: true })).toHaveValue("ba");
    await expect(page.locator("main").getByText(markets.ba.country, { exact: true })).not.toHaveCount(0);
    await expect(page.locator("main").getByText(markets.rs.country, { exact: true })).toHaveCount(0);
    await page.getByRole("combobox", { name: "Change market", exact: true }).selectOption("rs");
    await expect(page).toHaveURL(/\/admin\/content\?market=rs(?:&edit=home)?$/);
    await expect(page.locator("main").getByText(markets.rs.country, { exact: true })).not.toHaveCount(0);
    await expect(page.locator("main").getByText(markets.ba.country, { exact: true })).toHaveCount(0);
    const view = page.getByRole("link", { name: /View Worker homepage/ }).first();
    await expect(view).toHaveAttribute("href", "https://rs.example.test/");
    await expect(view).toHaveAttribute("target", "_blank");
    await expect(page.locator('main a[href="https://rs.example.test/blog"]')).toHaveCount(1);
    for (const post of getBlogPosts("rs")) await expect(page.locator(`main a[href="https://rs.example.test${blogPostPath("rs", post.key).slice(3)}"]`)).toHaveCount(1);
    const article = getBlogPosts("rs")[0];
    await page.getByRole("searchbox", { name: "Search pages", exact: true }).fill(article.title);
    await expect(page.locator(`main a[href="https://rs.example.test${blogPostPath("rs", article.key).slice(3)}"]`)).toHaveCount(1);
    await expect(page.getByRole("link", { name: /View Worker homepage/ })).toHaveCount(0);
    for (const query of ["market=unknown&edit=home", "market=ba&market=rs&edit=home"]) {
      await page.goto(`/admin/content?${query}`);
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(page.getByRole("combobox", { name: "Change market", exact: true })).toHaveValue("all");
    }
  });

  test("mobile navigation traps focus, closes with Escape, and leaves a usable catalog", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await signIn(page);
    const toggle = page.getByRole("button", { name: "Open navigation", exact: true });
    await toggle.focus();
    await page.keyboard.press("Enter");
    const navigation = page.getByRole("dialog", { name: "Admin navigation", exact: true });
    await expect(navigation).toBeVisible();
    await expect(navigation.locator("a").first()).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(navigation.getByRole("button", { name: "Sign out", exact: true })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(navigation.locator("a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(navigation).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.click();
    await navigation.getByRole("link", { name: "Website content", exact: true }).click();
    await expect(page).toHaveURL(/\/admin\/content\?market=all$/);
    await expect(navigation).toBeHidden();
    await expectReadOnly(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
