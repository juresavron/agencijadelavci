import { afterEach, describe, expect, it, vi } from "vitest";
import { getSupabaseConfiguration } from "./client.server";

afterEach(() => vi.unstubAllEnvs());

function configure(url = "https://agency-project.example.com") {
  vi.stubEnv("SUPABASE_URL", url);
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "test-public-key");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-server-only-key");
}

describe("Supabase configuration stays explicit and independent", () => {
  it("does not invent a project or enable sign-in when configuration is missing", () => {
    for (const key of ["SUPABASE_URL", "VITE_SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY", "SUPABASE_SERVICE_ROLE_KEY"]) vi.stubEnv(key, "");
    expect(getSupabaseConfiguration()).toBeNull();
  });

  it("requires a private service key distinct from the public key", () => {
    configure();
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
    expect(getSupabaseConfiguration()).toBeNull();
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-public-key");
    expect(getSupabaseConfiguration()).toBeNull();
  });

  it("accepts HTTPS and the explicit local Supabase fixture without remote HTTP", () => {
    configure();
    expect(getSupabaseConfiguration()?.url).toBe("https://agency-project.example.com");
    configure("http://127.0.0.1:54321");
    expect(getSupabaseConfiguration()?.url).toBe("http://127.0.0.1:54321");
    configure("http://agency-project.example.com");
    expect(getSupabaseConfiguration()).toBeNull();
  });

  it("rejects URL credentials, query parameters and unexpected API paths", () => {
    for (const url of ["https://user:secret@agency-project.example.com", "https://agency-project.example.com?key=value", "https://agency-project.example.com/private", "javascript:alert(1)"]) {
      configure(url);
      expect(getSupabaseConfiguration()).toBeNull();
    }
  });
});
