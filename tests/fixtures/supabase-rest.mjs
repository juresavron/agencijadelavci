import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { TEST_EMAIL, TEST_PASSWORD, TEST_NON_ADMIN_EMAIL, TEST_PUBLISHABLE_KEY, TEST_SERVICE_KEY } from "./admin-test-data.ts";

// This separate loopback process implements Supabase's HTTP boundary. The app
// still uses its real SDK, database RPCs, authorization checks and cookie code.
// PostgreSQL functions, constraints and persistence come from the real migration.
const database = new PGlite();
await database.exec(`
  CREATE ROLE anon NOLOGIN;
  CREATE ROLE authenticated NOLOGIN;
  CREATE ROLE service_role NOLOGIN BYPASSRLS;
  CREATE SCHEMA auth;
  CREATE TABLE auth.users (id uuid PRIMARY KEY, email text NOT NULL, encrypted_password text);
  CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$
    SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;
  GRANT USAGE ON SCHEMA auth TO authenticated;
  GRANT EXECUTE ON FUNCTION auth.uid() TO authenticated;
`);
await database.exec(await readFile(new URL("../../supabase/migrations/20261130090000_readonly_admin.sql", import.meta.url), "utf8"));
const ownerId = "00000000-0000-4000-8000-000000000001";
const viewerId = "00000000-0000-4000-8000-000000000002";
await database.query("INSERT INTO auth.users(id,email) VALUES ($1,$2),($3,$4)", [ownerId, TEST_EMAIL, viewerId, TEST_NON_ADMIN_EMAIL]);
await database.query("INSERT INTO public.admin_roles(user_id,enabled) VALUES ($1,true)", [ownerId]);
let ownerBanned = false;
const authSessions = new Set();

function user(id) {
  if (![ownerId, viewerId].includes(id)) return null;
  return { id, aud: "authenticated", role: "authenticated", email: id === ownerId ? TEST_EMAIL : TEST_NON_ADMIN_EMAIL,
    email_confirmed_at: "2026-01-01T00:00:00.000Z", app_metadata: { provider: "email", providers: ["email"] }, user_metadata: {}, identities: [],
    created_at: "2026-01-01T00:00:00.000Z", updated_at: new Date().toISOString(),
    ...(id === ownerId && ownerBanned ? { banned_until: new Date(Date.now() + 3600_000).toISOString() } : {}) };
}
function jwt(id) {
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  return `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ sub: id, aud: "authenticated", role: "authenticated", exp: Math.floor(Date.now() / 1000) + 3600, iat: Math.floor(Date.now() / 1000) })}.test-only-signature`;
}
function json(response, status, value) {
  response.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
  response.end(JSON.stringify(value, (_key, entry) => typeof entry === "bigint" ? entry.toString() : entry));
}
async function input(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) { size += chunk.length; if (size > 20_000) throw new Error("Fixture request too large"); chunks.push(chunk); }
  return chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {};
}
async function serviceQuery(sql, parameters) {
  return database.transaction(async (transaction) => {
    await transaction.exec("SET LOCAL ROLE service_role");
    return transaction.query(sql, parameters);
  });
}
function respondRows(request, response, rows) {
  if (request.headers.accept?.includes("application/vnd.pgrst.object+json")) {
    if (rows.length !== 1) return json(response, 406, { code: "PGRST116", message: "Cannot coerce the result to a single JSON object", details: `The result contains ${rows.length} rows`, hint: null });
    return json(response, 200, rows[0]);
  }
  return json(response, 200, rows);
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1:3199");
    if (url.pathname === "/health") return json(response, 200, { ready: true, storage: "isolated PostgreSQL migration" });
    if (url.pathname === "/_fixture/state" && request.method === "POST") {
      if (request.headers["x-fixture-key"] !== TEST_SERVICE_KEY) return json(response, 403, { error: "Forbidden" });
      const body = await input(request);
      if (body.mode === "role") await database.query("UPDATE public.admin_roles SET enabled=$1 WHERE user_id=$2", [body.enabled === true, ownerId]);
      else if (body.mode === "ban") ownerBanned = body.enabled === true;
      else if (body.mode === "expire") await database.query("UPDATE public.admin_sessions SET expires_at=now()-interval '1 second' WHERE user_id=$1", [ownerId]);
      else return json(response, 400, { error: "Unknown fixture operation" });
      return json(response, 200, { ok: true });
    }
    if (url.pathname === "/auth/v1/token" && request.method === "POST") {
      if (request.headers.apikey !== TEST_PUBLISHABLE_KEY || url.searchParams.get("grant_type") !== "password") return json(response, 401, { error_code: "invalid_credentials", msg: "Invalid login credentials" });
      const body = await input(request);
      const id = body.email === TEST_EMAIL ? ownerId : body.email === TEST_NON_ADMIN_EMAIL ? viewerId : null;
      if (!id || body.password !== TEST_PASSWORD) return json(response, 400, { error_code: "invalid_credentials", msg: "Invalid login credentials" });
      const accessToken = jwt(id); authSessions.add(accessToken);
      return json(response, 200, { access_token: accessToken, refresh_token: "test-only-refresh-token", token_type: "bearer", expires_in: 3600, user: user(id) });
    }
    if (url.pathname === "/auth/v1/logout" && request.method === "POST") {
      const token = request.headers.authorization?.replace(/^Bearer /, "");
      if (!authSessions.delete(token)) return json(response, 401, { message: "Invalid Auth session" });
      response.writeHead(204); return response.end();
    }
    if (request.headers.apikey !== TEST_SERVICE_KEY || request.headers.authorization !== `Bearer ${TEST_SERVICE_KEY}`) return json(response, 403, { error: "Service credentials required" });
    if (url.pathname.startsWith("/auth/v1/admin/users/") && request.method === "GET") {
      const account = user(url.pathname.split("/").at(-1));
      return account ? json(response, 200, account) : json(response, 404, { message: "User not found" });
    }
    if (url.pathname.startsWith("/rest/v1/rpc/") && request.method === "POST") {
      const operation = url.pathname.split("/").at(-1), body = await input(request);
      let result;
      if (operation === "admin_reserve_login_attempt") result = await serviceQuery("SELECT public.admin_reserve_login_attempt($1::text) AS result", [body.email_hash]);
      else if (operation === "admin_start_session") result = await serviceQuery("SELECT public.admin_start_session($1::uuid,$2::text,$3::text,$4::text) AS result", [body.p_user_id, body.p_token_hash, body.p_previous_hash, body.p_email_hash]);
      else if (operation === "admin_end_session") result = await serviceQuery("SELECT public.admin_end_session($1::text) AS result", [body.p_token_hash]);
      else return json(response, 404, { code: "PGRST202", message: "Unknown RPC" });
      return json(response, 200, result.rows[0].result);
    }
    if (url.pathname === "/rest/v1/admin_sessions" && request.method === "GET") {
      const result = await serviceQuery("SELECT user_id FROM public.admin_sessions WHERE token_hash=$1 AND expires_at>$2::timestamptz", [url.searchParams.get("token_hash")?.replace(/^eq\./, ""), url.searchParams.get("expires_at")?.replace(/^gt\./, "")]);
      return respondRows(request, response, result.rows);
    }
    if (url.pathname === "/rest/v1/admin_roles" && request.method === "GET") {
      const result = await serviceQuery("SELECT user_id FROM public.admin_roles WHERE user_id=$1::uuid AND enabled=true", [url.searchParams.get("user_id")?.replace(/^eq\./, "")]);
      return respondRows(request, response, result.rows);
    }
    if (url.pathname === "/rest/v1/admin_activity" && request.method === "GET") {
      const limit = Math.min(Number(url.searchParams.get("limit")) || 50, 100);
      const market = url.searchParams.get("market")?.replace(/^eq\./, "") || null;
      const result = await serviceQuery("SELECT id,actor,action,entity,market,summary,created_at FROM public.admin_activity WHERE ($1::text IS NULL OR market=$1) ORDER BY id DESC LIMIT $2", [market, limit]);
      return respondRows(request, response, result.rows);
    }
    return json(response, 404, { error: "Unsupported Supabase fixture endpoint" });
  } catch (error) {
    console.error(`Supabase fixture operation failed: ${error.message}`);
    return json(response, 500, { error: "Fixture database operation failed" });
  }
});
server.listen(3199, "127.0.0.1", () => console.log("Isolated Supabase HTTP fixture ready on loopback port 3199."));
async function close() { server.close(); await database.close(); process.exit(0); }
process.once("SIGTERM", close); process.once("SIGINT", close);
