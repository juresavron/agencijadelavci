import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";

const ADMIN = "11111111-1111-4111-8111-111111111111";
const OTHER = "22222222-2222-4222-8222-222222222222";
const HASH = "a".repeat(64), NEXT_HASH = "b".repeat(64), EMAIL_HASH = "c".repeat(64);
let db: PGlite;

async function asAuthenticated<T>(id: string, operation: () => Promise<T>) {
  await db.exec(`set role authenticated; set request.jwt.claim.sub = '${id}';`);
  try { return await operation(); }
  finally { await db.exec("reset role; reset request.jwt.claim.sub;"); }
}

async function startSession(user = ADMIN, hash = HASH, previous: string | null = null) {
  return (await db.query<{ ok: boolean }>("select public.admin_start_session($1,$2,$3,$4) as ok", [user, hash, previous, EMAIL_HASH])).rows[0].ok;
}

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth;
    grant usage on schema auth to anon, authenticated, service_role;
    create table auth.users(id uuid primary key, email text not null, encrypted_password text);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  `);
  await db.exec(await readFile(new URL("../../supabase/migrations/20261130090000_readonly_admin.sql", import.meta.url), "utf8"));
});

beforeEach(async () => {
  await db.exec("truncate public.admin_sessions, public.admin_activity, public.admin_login_attempts, public.admin_roles, auth.users restart identity cascade;");
  await db.query("insert into auth.users(id,email) values ($1,'owner@example.com'),($2,'other@example.com')", [ADMIN, OTHER]);
  await db.query("insert into public.admin_roles(user_id) values ($1)", [ADMIN]);
});

afterAll(async () => { await db.close(); });

describe("Supabase private administrator policy", () => {
  it("denies anonymous access to every private table and privileged RPC", async () => {
    await db.exec("set role anon;");
    try {
      for (const table of ["admin_roles", "admin_sessions", "admin_activity", "admin_login_attempts"])
        await expect(db.query(`select * from public.${table}`)).rejects.toThrow(/permission denied/);
      await expect(db.query("select public.admin_end_session($1)", [HASH])).rejects.toThrow(/permission denied/);
    } finally { await db.exec("reset role;"); }
  });

  it("lets users inspect only their own role without self-promotion or session access", async () => {
    await asAuthenticated(OTHER, async () => {
      expect((await db.query("select * from public.admin_roles")).rows).toHaveLength(0);
      await expect(db.query("insert into public.admin_roles(user_id) values ($1)", [OTHER])).rejects.toThrow(/permission denied/);
      await expect(db.query("select * from public.admin_sessions")).rejects.toThrow(/permission denied/);
      await expect(db.query("select public.admin_start_session($1,$2,null,$3)", [OTHER, HASH, EMAIL_HASH])).rejects.toThrow(/permission denied/);
    });
    await asAuthenticated(ADMIN, async () => {
      expect((await db.query<{ user_id: string }>("select user_id from public.admin_roles")).rows).toEqual([{ user_id: ADMIN }]);
      await expect(db.query("update public.admin_roles set enabled=false")).rejects.toThrow(/permission denied/);
    });
  });

  it("issues eight-hour sessions only for enabled admins and records truthful identity", async () => {
    await db.exec("set role service_role;");
    try {
      expect(await startSession(OTHER)).toBe(false);
      expect(await startSession()).toBe(true);
      const session = (await db.query<{ user_id: string; lifetime: number }>("select user_id,extract(epoch from expires_at-now()) as lifetime from public.admin_sessions where token_hash=$1", [HASH])).rows[0];
      expect(session.user_id).toBe(ADMIN);
      expect(Number(session.lifetime)).toBeGreaterThan(28_790);
      expect(Number(session.lifetime)).toBeLessThanOrEqual(28_800);
      expect((await db.query<{ actor: string; action: string }>("select actor,action from public.admin_activity")).rows).toEqual([{ actor: "owner@example.com", action: "admin.signed_in" }]);
    } finally { await db.exec("reset role;"); }
  });

  it("immediately revokes logout replay and writes only one actual sign-out event", async () => {
    await startSession();
    expect((await db.query<{ ok: boolean }>("select public.admin_end_session($1) as ok", [HASH])).rows[0].ok).toBe(true);
    expect((await db.query("select * from public.admin_sessions where token_hash=$1", [HASH])).rows).toHaveLength(0);
    expect((await db.query<{ ok: boolean }>("select public.admin_end_session($1) as ok", [HASH])).rows[0].ok).toBe(false);
    expect((await db.query("select * from public.admin_activity where action='admin.signed_out'")).rows).toHaveLength(1);
  });

  it("rotates previous cookies, expires old sessions and respects revoked roles", async () => {
    await startSession();
    await startSession(ADMIN, NEXT_HASH, HASH);
    expect((await db.query<{ token_hash: string }>("select token_hash from public.admin_sessions")).rows).toEqual([{ token_hash: NEXT_HASH }]);
    await db.query("update public.admin_sessions set expires_at=now()-interval '1 minute'");
    expect((await db.query("select * from public.admin_sessions where token_hash=$1 and expires_at>now()", [NEXT_HASH])).rows).toHaveLength(0);
    await startSession();
    expect((await db.query("select * from public.admin_sessions")).rows).toHaveLength(1);
    await db.query("update public.admin_roles set enabled=false where user_id=$1", [ADMIN]);
    expect((await db.query("select s.user_id from public.admin_sessions s join public.admin_roles r on r.user_id=s.user_id where s.token_hash=$1 and s.expires_at>now() and r.enabled", [HASH])).rows).toHaveLength(0);
    expect(await startSession(ADMIN, NEXT_HASH)).toBe(false);
  });

  it("allows enabled administrators to read history while preventing fabricated or deleted events", async () => {
    await startSession();
    await asAuthenticated(OTHER, async () => expect((await db.query("select * from public.admin_activity")).rows).toHaveLength(0));
    await asAuthenticated(ADMIN, async () => {
      expect((await db.query("select * from public.admin_activity")).rows).toHaveLength(1);
      await expect(db.query("delete from public.admin_activity")).rejects.toThrow(/permission denied/);
      await expect(db.query("insert into public.admin_activity(actor,action,summary) values ('fake','admin.signed_in','fake')")).rejects.toThrow(/permission denied/);
    });
  });

  it("revokes opaque cookies when the Supabase Auth password is reset", async () => {
    await startSession();
    await db.query("update auth.users set encrypted_password='new-auth-managed-password-hash' where id=$1", [ADMIN]);
    expect((await db.query("select * from public.admin_sessions where user_id=$1", [ADMIN])).rows).toHaveLength(0);
    expect((await db.query("select * from public.admin_activity where action='admin.signed_out'")).rows).toHaveLength(0);
  });

  it("enforces persistent account throttling and recovers after its window", async () => {
    for (let i = 0; i < 5; i++) expect((await db.query<{ ok: boolean }>("select public.admin_reserve_login_attempt($1) as ok", [EMAIL_HASH])).rows[0].ok).toBe(true);
    expect((await db.query<{ ok: boolean }>("select public.admin_reserve_login_attempt($1) as ok", [EMAIL_HASH])).rows[0].ok).toBe(false);
    await db.query("update public.admin_login_attempts set window_started_at=now()-interval '31 minutes',locked_until=now()-interval '1 minute'");
    expect((await db.query<{ ok: boolean }>("select public.admin_reserve_login_attempt($1) as ok", [EMAIL_HASH])).rows[0].ok).toBe(true);
    expect((await db.query<{ count: number }>("select count from public.admin_login_attempts where bucket=$1", [`email:${EMAIL_HASH}`])).rows[0].count).toBe(1);
  });

  it("clears the successful account bucket without erasing the global abuse cap", async () => {
    await db.query("select public.admin_reserve_login_attempt($1)", [EMAIL_HASH]);
    await startSession();
    expect((await db.query("select * from public.admin_login_attempts where bucket=$1", [`email:${EMAIL_HASH}`])).rows).toHaveLength(0);
    expect((await db.query<{ count: number }>("select count from public.admin_login_attempts where bucket='global'")).rows[0].count).toBe(1);
    for (let i = 1; i < 60; i++) expect((await db.query<{ ok: boolean }>("select public.admin_reserve_login_attempt($1) as ok", [i.toString(16).padStart(64, "0")])).rows[0].ok).toBe(true);
    expect((await db.query<{ ok: boolean }>("select public.admin_reserve_login_attempt($1) as ok", ["f".repeat(64)])).rows[0].ok).toBe(false);
  });
});
