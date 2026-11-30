# View-only administration

The private interface follows the grouped sidebar, market filter, overview and tables of the Onlyworld reference. It uses this application's own TanStack Start and Supabase integration. No reference-project account, domain, deployment configuration or key is reused.

## Availability

No live Supabase project or authorized owner account has been provisioned by this repository. When required server configuration is absent, sign-in is unavailable and private routes do not grant access. Public pages continue to work independently of the administrator database.

The panel is view-only. Market/search controls are viewing filters; there are no website editors, image uploads, draft previews, publishing controls or settings-write actions. Public enquiries do not appear in an inbox and are not stored as leads.

## Pages

| Path | Purpose |
| --- | --- |
| `/admin/login` | Supabase-backed administrator sign-in when configured. |
| `/admin` | Opens the overview. |
| `/admin/overview` | Source-defined page/market counts, configuration availability and access activity. |
| `/admin/content` | Searchable catalogue with ordinary public-page links. |
| `/admin/media` | Bundled photo credits, permissions and image links. |
| `/admin/markets` | Fixed market languages, domains and paths. |
| `/admin/settings` | Read-only deployment/contact configuration. |
| `/admin/sitemap` | Public URL map and indexing state. |
| `/admin/activity` | Successful administrator sign-in/sign-out activity. |

The catalogue contains eight page types per market, 24 localized pages in total. Six content pages per live tenant are sitemap candidates; enquiry and privacy are excluded. These counts describe source-defined pages, not traffic, customers or leads.

## Independent project setup

1. Create a Supabase project owned for this website, or start an isolated local Supabase stack. Public sign-up must remain disabled.
2. Apply `supabase/migrations/20261130090000_readonly_admin.sql` to that project. Review the target project before running a remote migration.
3. Create the owner's Auth account through trusted project administration. Grant that specific Auth user's UUID an enabled row in `public.admin_roles`. Logging in never promotes an account to administrator.
4. Provide `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SERVICE_ROLE_KEY` to the server runtime. The last value is a privileged secret and must never be public, committed or exposed through a `VITE_` variable.
5. Verify sign-in, authorization, logout revocation and private caching against the project's actual configuration before enabling administrator access on a public deployment.

The trusted operator utility can create an independent Auth account and grant its role, or grant an already created user's UUID after the migration:

```sh
npm run admin:setup -- --email owner@example.com --generate --output /private/agency-admin-access.txt
npm run admin:setup -- --user-id AUTH_USER_UUID
```

Choose one operation. The first writes generated credentials to a new private file; the second grants the specified existing account. Existing Auth users are not silently overwritten. Use a private output location outside the repository and public assets. These commands require the selected project's server-side URL/service key and are provisioning instructions, not actions performed by the build.

The server can also read the project's public URL/publishable-key fallbacks from `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; these are public values. The service-role secret has no public fallback. Owner setup must use this application's project, never credentials from the interface reference.

## Auth and database boundaries

Supabase Auth verifies the password. The application then checks an explicit enabled administrator role and issues its own opaque eight-hour session cookie. Session-token hashes, role grants, throttle buckets and access events live in Postgres. The browser receives an HttpOnly, SameSite Strict session cookie, not Supabase access/refresh tokens in browser storage. Production/HTTPS cookies are Secure; logout revokes the database session.

Private responses are no-store and noindex/nofollow. Sign-in and sign-out require an explicit matching Origin; forwarded headers do not broaden the trusted origin. Persistent throttle reservations run before password verification. Role changes and grants remain trusted project-operator actions.

The migration enables RLS on all administrator tables. Anonymous/authenticated users cannot write session hashes, throttle state or audit events, grant themselves a role or inspect other users' tokens. Privileged server functions use the service-role client; the public marketing application does not.

## Deployment status and verification

The source is prepared for Cloudflare Workers and an independent Supabase project. A real project, owner account, remote migration, Worker secret and owned-domain route remain unconfigured until explicitly provisioned. No local credential file or previous database is a production account.

Run the current unit, database-policy and browser checks documented in the test configuration. Historical SQLite/Next.js browser results are design-history evidence only and do not verify this Supabase implementation or any live service. No claim of completed external provisioning is made.
