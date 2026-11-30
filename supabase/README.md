# Independent agency authentication

Use a new Supabase project for this application. No Onlyworld project identifier, URL, key, data or administrator is copied. Public worker pages and local enquiry drafts do not depend on Supabase; the private read-only admin uses Supabase Auth and Postgres.

1. Create the independent project and apply `migrations/20261130090000_readonly_admin.sql` using Supabase migrations or the SQL editor.
2. Set server-only `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SERVICE_ROLE_KEY` on the Cloudflare Worker. The URL/publishable key may alternatively use `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; the service-role key must **never** have a `VITE_` prefix.
3. Create an Auth user through the trusted project dashboard, then grant its role with `npm run admin:setup -- --user-id UUID`. Alternatively, the operator CLI can create the account: `npm run admin:setup -- --email owner@example.com --generate --output /private/admin-access.txt`. It loads an ignored `.env.local` when present. Passwords and service keys are not printed, and existing accounts are never overwritten.
4. Keep public signup disabled. The migration never assigns roles automatically to a first registrant or arbitrary email address.

The old local SQLite owner/credential file belongs to the retired local database and cannot sign in to Supabase. It is not migrated or published. No real agency Supabase project has been connected by this implementation.

## Session and data model

The Worker verifies submitted credentials with Supabase Auth. It then issues a random opaque HttpOnly, SameSite Strict cookie, Secure in production, with an eight-hour lifetime. Only its SHA-256 hash is stored in `admin_sessions`. Auth access/refresh tokens are discarded on the server and never placed in local storage or browser-readable cookies.

Each protected read checks session expiry, the current enabled `admin_roles` row and the Auth account. Logout deletes the authoritative session immediately; replaying its cookie cannot regain access. Disabling the role, deleting the Auth user or resetting its Auth password removes access; a database trigger revokes the independent cookie sessions on password changes. Explicit same-origin Origin headers are required for login/logout, and private responses use `Cache-Control: private, no-store`.

The persistent login throttle reserves attempts atomically in Postgres before password verification, with a five-attempt account limit and global abuse cap over 15 minutes. Successful login clears its account bucket. Supabase's own Auth limits remain in force as well.

Only the trusted service client can create/end sessions, append actual sign-in/sign-out events, or manage throttle records. Anonymous users cannot read any private table. Authenticated users cannot grant themselves roles, forge activity or inspect sessions. Enabled administrators can read activity under RLS. The panel has no public-content editing, upload or publishing actions; no lead inbox or visitor collection is added.

The SQL/PGlite tests verify grants, RLS, role isolation, expiry, session revocation, factual audit rows and throttle reset. Browser tests use an isolated Auth/REST fixture backed by the same migration; that fixture is test-only and is not shipped in the Worker.
