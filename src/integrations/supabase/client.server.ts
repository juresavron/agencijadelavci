import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

export interface SupabaseConfiguration { url: string; publishableKey: string; serviceRoleKey: string }

/** Read per request: no build-time secret, production project or module-global session. */
export function getSupabaseConfiguration(): SupabaseConfiguration | null {
  const url = process.env.SUPABASE_URL ?? import.meta.env.VITE_SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY ?? import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !publishableKey || !serviceRoleKey || publishableKey === serviceRoleKey) return null;
  try {
    const parsed = new URL(url);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname);
    if ((parsed.protocol !== "https:" && !(local && parsed.protocol === "http:")) || parsed.username || parsed.password || parsed.search || parsed.hash || !/^\/?$/.test(parsed.pathname)) return null;
    return { url: parsed.origin, publishableKey, serviceRoleKey };
  } catch { return null; }
}

export function createSupabaseAdmin(configuration = getSupabaseConfiguration()) {
  if (!configuration) throw new Error("Administrator storage has not been configured.");
  return createClient<Database>(configuration.url, configuration.serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

/** A fresh, server-only Auth client: credentials and tokens never enter browser storage. */
export function createSupabasePasswordClient(configuration: SupabaseConfiguration) {
  return createClient<Database>(configuration.url, configuration.publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
