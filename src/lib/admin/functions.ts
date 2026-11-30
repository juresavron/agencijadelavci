import { createServerFn } from "@tanstack/react-start";

// Imports of privileged modules are inside handlers so the Start compiler can
// remove the entire implementation and its service key from browser bundles.
export const getAdminSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  const { getAdmin, adminIsConfigured } = await import("./auth");
  return { user: await getAdmin(), configured: adminIsConfigured() };
});

export const requireAdminSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  const { requireAdmin } = await import("./auth");
  return requireAdmin();
});

export const loginAdminFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown): { email: string; password: string } => {
    const data = input && typeof input === "object" ? input as Record<string, unknown> : {};
    return { email: typeof data.email === "string" ? data.email : "", password: typeof data.password === "string" ? data.password : "" };
  })
  .handler(async ({ data }) => {
    const { adminIsConfigured, assertAdminMutationOrigin, authenticateAdmin, privateAdminResponse } = await import("./auth");
    privateAdminResponse();
    assertAdminMutationOrigin();
    if (!adminIsConfigured()) return { ok: false, error: "Administrator sign-in is unavailable until this deployment's Supabase project is configured." };
    try {
      if (await authenticateAdmin(data.email, data.password)) return { ok: true };
    } catch { /* Credential, role, throttle and service errors disclose no account details. */ }
    return { ok: false, error: "Unable to sign in. Check your details or try again later." };
  });

export const logoutAdminFn = createServerFn({ method: "POST" }).handler(async () => {
  const { assertAdminMutationOrigin, destroyAdminSession, privateAdminResponse } = await import("./auth");
  privateAdminResponse();
  assertAdminMutationOrigin();
  await destroyAdminSession();
  return { ok: true };
});

export const getAdminActivityFn = createServerFn({ method: "GET" }).handler(async () => {
  const { getAdminAudit } = await import("./store");
  return getAdminAudit();
});

export const getAdminSettingsFn = createServerFn({ method: "GET" }).handler(async () => {
  const { requireAdmin } = await import("./auth");
  await requireAdmin();
  const { getPublicSettings } = await import("./store");
  return getPublicSettings();
});
