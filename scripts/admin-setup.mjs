#!/usr/bin/env node
// Trusted operator utility. This Node CLI is not imported by the Cloudflare Worker.
import { randomBytes } from "node:crypto";
import { chmodSync, existsSync, lstatSync, mkdirSync, openSync, closeSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { createClient } from "@supabase/supabase-js";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

function parseArguments() {
  const options = {};
  const names = new Map([["--email", "email"], ["--password-env", "passwordEnv"], ["--output", "output"], ["--user-id", "userId"]]);
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--generate") { if (options.generate) throw new Error("Duplicate option."); options.generate = true; }
    else if (args[i] === "--help") {
      console.log("Create: npm run admin:setup -- --email owner@example.com (--generate --output /private/access.txt | --password-env ADMIN_SETUP_PASSWORD)\nGrant an existing Supabase Auth user: npm run admin:setup -- --user-id UUID\nRequires SUPABASE_URL and server-only SUPABASE_SERVICE_ROLE_KEY; apply the SQL migration first.");
      process.exit(0);
    } else {
      const name = names.get(args[i]);
      const value = args[++i];
      if (!name || !value || value.startsWith("--") || options[name]) throw new Error("Unknown, duplicate or incomplete option. Run with --help.");
      options[name] = value;
    }
  }
  return options;
}

function privateOutput(file) {
  const path = resolve(file), publicPath = resolve("public");
  if (path === publicPath || path.startsWith(publicPath + sep)) throw new Error("Credential output must be outside public/.");
  if (!existsSync(dirname(path))) mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const directory = realpathSync(dirname(path)), realPublic = realpathSync(publicPath);
  if (directory === realPublic || directory.startsWith(realPublic + sep)) throw new Error("Credential output must be outside public/.");
  try {
    lstatSync(path);
    throw new Error("Credential output already exists; choose a new private file.");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  return path;
}

let output;
try {
  const options = parseArguments();
  const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Set SUPABASE_URL and server-only SUPABASE_SERVICE_ROLE_KEY for the independent agency project.");
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname))) throw new Error("Use HTTPS or an explicit local Supabase URL.");
  const client = createClient(parsed.origin, key, { auth: { persistSession: false, autoRefreshToken: false } });
  let userId;
  if (options.userId) {
    if (options.email || options.passwordEnv || options.generate || options.output || !/^[a-f0-9-]{36}$/i.test(options.userId)) throw new Error("Use --user-id UUID by itself to grant an existing account.");
    const { data, error } = await client.auth.admin.getUserById(options.userId);
    if (error || !data.user) throw new Error("The requested Supabase Auth account was not found.");
    userId = data.user.id;
  } else {
    const email = options.email?.trim().toLowerCase();
    if (!email || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) throw new Error("Provide a valid --email.");
    if (Boolean(options.generate) === Boolean(options.passwordEnv)) throw new Error("Choose --generate or --password-env NAME.");
    if (Boolean(options.generate) !== Boolean(options.output)) throw new Error("--generate requires a new private --output file.");
    if (options.passwordEnv && !/^[A-Za-z_][A-Za-z0-9_]*$/.test(options.passwordEnv)) throw new Error("Provide an environment variable name.");
    const password = options.generate ? randomBytes(24).toString("base64url") : process.env[options.passwordEnv];
    if (!password || password.length < 16 || password.length > 1024) throw new Error("The password must contain 16–1024 characters.");
    if (options.output) {
      const outputPath = privateOutput(options.output);
      const descriptor = openSync(outputPath, "wx", 0o600);
      output = outputPath;
      try { writeFileSync(descriptor, `Dobar korak — Supabase administrator\n\nSign-in path: /admin/login\nEmail: ${email}\nPassword: ${password}\n\nKeep this file private. It belongs to the configured agency Supabase project.\n`); }
      finally { closeSync(descriptor); }
      chmodSync(output, 0o600);
    }
    const { data, error } = await client.auth.admin.createUser({ email, password, email_confirm: true });
    if (error || !data.user) throw new Error("Unable to create the Supabase Auth user. Existing accounts are never overwritten; use --user-id to grant a pre-created account.");
    userId = data.user.id;
  }
  const { error } = await client.from("admin_roles").upsert({ user_id: userId, enabled: true }, { onConflict: "user_id" });
  if (error) throw new Error("The Auth account exists, but its administrator role could not be granted. Apply the SQL migration, then retry with --user-id. Any generated credential file has been retained privately.");
  console.log("Administrator role granted in the configured Supabase project. No password or service key is printed.");
} catch (error) {
  console.error(error instanceof Error ? error.message : "Administrator setup failed.");
  if (output) console.error("Generated credentials remain in the private output file for operator recovery.");
  process.exitCode = 1;
}
