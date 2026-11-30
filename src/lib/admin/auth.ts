import { redirect } from "@tanstack/react-router";
import { getCookie, getRequest, setCookie, setResponseHeader } from "@tanstack/react-start/server";
import { createSupabaseAdmin, createSupabasePasswordClient, getSupabaseConfiguration } from "@/integrations/supabase/client.server";
import type { AdminUser } from "./types";

export type { AdminUser } from "./types";
export const ADMIN_SESSION_COOKIE = "dk_admin_session";
const SESSION_SECONDS = 8 * 60 * 60;
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/;

export function adminIsConfigured() { return Boolean(getSupabaseConfiguration()); }

export function privateAdminResponse() {
  setResponseHeader("Cache-Control", "private, no-store");
  setResponseHeader("Vary", "Cookie");
  setResponseHeader("X-Robots-Tag", "noindex, nofollow");
}

export async function tokenHash(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || new URL(getRequest().url).protocol === "https:",
    sameSite: "strict" as const,
    path: "/",
    maxAge,
    expires: new Date(maxAge ? Date.now() + maxAge * 1000 : 0),
  };
}

/** Explicit Origin is required; forwarded headers never expand the trusted origin. */
export function assertAdminMutationOrigin() {
  const request = getRequest();
  const origin = request.headers.get("origin");
  try {
    if (!origin) throw new Error();
    const parsed = new URL(origin);
    if (!["http:", "https:"].includes(parsed.protocol) || parsed.origin !== origin || parsed.origin !== new URL(request.url).origin) throw new Error();
  } catch { throw new Response("Invalid request origin.", { status: 403 }); }
}

/** Password proof comes from Supabase Auth; no Auth token reaches browser storage. */
export async function authenticateAdmin(rawEmail: string, password: string): Promise<boolean> {
  const configuration = getSupabaseConfiguration();
  if (!configuration) return false;
  const email = rawEmail.trim().toLowerCase();
  if (!email || email.length > 254 || !password || password.length > 1024) return false;
  const service = createSupabaseAdmin(configuration);
  const emailHash = await tokenHash(email);
  const reservation = await service.rpc("admin_reserve_login_attempt", { email_hash: emailHash });
  if (reservation.error || !reservation.data) return false;
  const passwordClient = createSupabasePasswordClient(configuration);
  const { data, error } = await passwordClient.auth.signInWithPassword({ email, password });
  if (error || !data.user || !data.session) return false;
  try {
    const token = randomToken();
    const previous = getCookie(ADMIN_SESSION_COOKIE);
    const result = await service.rpc("admin_start_session", {
      p_user_id: data.user.id,
      p_token_hash: await tokenHash(token),
      p_previous_hash: previous && TOKEN_PATTERN.test(previous) ? await tokenHash(previous) : null,
      p_email_hash: emailHash,
    });
    if (result.error || !result.data) return false;
    try { setCookie(ADMIN_SESSION_COOKIE, token, cookieOptions(SESSION_SECONDS)); }
    catch (cookieError) {
      await service.rpc("admin_end_session", { p_token_hash: await tokenHash(token) });
      throw cookieError;
    }
    return true;
  } finally {
    // The short Auth session is only a password proof. Our revocable database
    // session is authoritative, so its access/refresh tokens can be discarded.
    await passwordClient.auth.signOut({ scope: "local" }).catch(() => undefined);
  }
}

export async function getAdmin(): Promise<AdminUser | null> {
  privateAdminResponse();
  if (!adminIsConfigured()) return null;
  const token = getCookie(ADMIN_SESSION_COOKIE);
  if (!token || !TOKEN_PATTERN.test(token)) return null;
  const service = createSupabaseAdmin();
  const session = await service.from("admin_sessions").select("user_id").eq("token_hash", await tokenHash(token)).gt("expires_at", new Date().toISOString()).maybeSingle();
  if (session.error) throw new Error("Administrator access is temporarily unavailable.");
  if (!session.data) return null;
  const role = await service.from("admin_roles").select("user_id").eq("user_id", session.data.user_id).eq("enabled", true).maybeSingle();
  if (role.error) throw new Error("Administrator access is temporarily unavailable.");
  if (!role.data) return null;
  const { data, error } = await service.auth.admin.getUserById(session.data.user_id);
  if (error || !data.user?.email) return null;
  const bannedUntil = (data.user as { banned_until?: string }).banned_until;
  if (bannedUntil && new Date(bannedUntil).getTime() > Date.now()) return null;
  return { id: data.user.id, email: data.user.email };
}

export async function requireAdmin(): Promise<AdminUser> {
  const user = await getAdmin();
  if (!user) throw redirect({ to: "/admin/login" });
  return user;
}

export async function destroyAdminSession() {
  const token = getCookie(ADMIN_SESSION_COOKIE);
  if (token && TOKEN_PATTERN.test(token) && adminIsConfigured()) {
    const result = await createSupabaseAdmin().rpc("admin_end_session", { p_token_hash: await tokenHash(token) });
    if (result.error) throw new Error("Unable to sign out. Please try again.");
  }
  setCookie(ADMIN_SESSION_COOKIE, "", cookieOptions(0));
}
