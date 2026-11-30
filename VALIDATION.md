# Validation

Checked locally on 30 November 2026 against the migrated TanStack Start application.

| Check | Result |
| --- | --- |
| TypeScript | Pass |
| Unit/database-policy suite | 26 passed |
| Browser suite | 41 passed; no skipped or flaky cases |
| Compiled Cloudflare Worker layout audit | 66 page/viewport cases passed |
| Compiled Worker early/native navigation | Three markets with delayed JavaScript, plus no-JavaScript menu navigation passed |
| Early native disclosures | Menu and article contents retained their open state through hydration |
| Compiled Worker enquiry | Hydrated fields, local review, header-safe focus and disabled contact placeholders passed |
| Private routes and host boundary | Unconfigured admin redirects to setup-required sign-in; private responses are no-store/noindex; unknown hosts remain 404 |
| Browser bundle boundary | No service-role configuration or privileged database/session code found in client chunks |

The browser suite exercises the localized worker/employer journeys, blog/related/source links, forms and privacy, keyboard menus/contents, reduced motion, tenant-host routing, SEO, and read-only administration. Authentication tests use an isolated loopback Supabase REST fixture with the actual Postgres migration in PGlite. They verify role/ban/expiry checks, session revocation, same-origin mutations, SSR credential safety and the absence of editing controls. They do not use a live Supabase project or production credentials.

The Worker layout sweep covers the three markets at 320, 390, 641, 768, 1024 and 1440px for home, blog index and the first article, plus the other articles at 390 and 1440px. It checks overflow, image dimensions/loading, header geometry, final motion visibility and the single employer footer path. The review images in `docs/previews` were captured from this compiled Worker.

The build emits a client-entry size advisory at approximately 500 kB minified, about 153 kB gzip. Public HTML, native navigation and disclosure controls remain usable before JavaScript enhancement. Browser tests wait for the enhancement lifecycle when asserting JavaScript behaviour; native/no-JavaScript checks remain separate.

Real Supabase provisioning, remote migrations, owner accounts, Cloudflare secrets, deployment and domain/DNS attachment remain external setup. These checks do not claim those services have been configured. See [DEPLOY.md](DEPLOY.md) and [ADMIN_PANEL.md](ADMIN_PANEL.md).
