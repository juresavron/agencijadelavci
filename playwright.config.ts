import { defineConfig, devices } from "@playwright/test";
import { resolve } from "node:path";
import { existsSync } from "node:fs";
import { AUTH_FIXTURE_ORIGIN, TEST_PUBLISHABLE_KEY, TEST_SERVICE_KEY } from "./tests/fixtures/admin-test-data";

const publicEnvironment = {
  WRANGLER_LOG_PATH: resolve(process.cwd(), ".wrangler/logs"),
  VITE_PUBLIC_WHATSAPP_NUMBER: "15555550100",
  VITE_PUBLIC_BUSINESS_EMAIL: "hello@example.com",
  VITE_MARKET_BA_DOMAIN: "ba.example.test",
  VITE_MARKET_RS_DOMAIN: "rs.example.test",
  VITE_MARKET_SI_DOMAIN: "si.example.test",
  VITE_MARKET_BA_LIVE: "true",
  VITE_MARKET_RS_LIVE: "true",
  VITE_MARKET_SI_LIVE: "false",
  VITE_PREVIEW_HOSTS: "preview.example.test",
  VITE_SUPABASE_URL: "",
  VITE_SUPABASE_PUBLISHABLE_KEY: "",
  SUPABASE_URL: "",
  SUPABASE_PUBLISHABLE_KEY: "",
  SUPABASE_SERVICE_ROLE_KEY: "",
};

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  reporter: "list",
  projects: [
    { name: "public", testIgnore: /admin\.spec\.ts/ },
    { name: "admin", testMatch: /admin\.spec\.ts/, dependencies: ["public"], fullyParallel: false, use: { baseURL: "http://127.0.0.1:3101" } },
  ],
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
    ...devices["Desktop Chrome"],
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
      args: ["--no-sandbox", "--no-proxy-server", "--host-resolver-rules=MAP *.example.test 127.0.0.1"],
    },
  },
  webServer: [{
    command: "npm run dev -- --port 3100",
    url: "http://127.0.0.1:3100/ba",
    reuseExistingServer: false,
    stdout: "pipe",
    timeout: 120_000,
    env: { ...publicEnvironment, AGENCY_VITE_CACHE_DIR: resolve(process.cwd(), "node_modules/.vite-e2e-public") },
  }, {
    command: "node tests/fixtures/supabase-rest.mjs",
    url: `${AUTH_FIXTURE_ORIGIN}/health`,
    reuseExistingServer: false,
    stdout: "pipe",
    timeout: 120_000,
  }, {
    command: "npm run dev -- --port 3101",
    url: "http://127.0.0.1:3101/admin/login",
    reuseExistingServer: false,
    stdout: "pipe",
    timeout: 120_000,
    env: {
      ...publicEnvironment,
      AGENCY_VITE_CACHE_DIR: resolve(process.cwd(), "node_modules/.vite-e2e-admin"),
      SUPABASE_URL: AUTH_FIXTURE_ORIGIN,
      SUPABASE_PUBLISHABLE_KEY: TEST_PUBLISHABLE_KEY,
      SUPABASE_SERVICE_ROLE_KEY: TEST_SERVICE_KEY,
    },
  }],
});
