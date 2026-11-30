# Dobar korak — work in Slovenia

A worker-focused website with Bosnian, Serbian Latin and Slovenian content, practical guides, and a separate employer-support page. Dobar korak remains a working business identity. Real Lake Bled, workshop and paperwork photographs are served locally with their source credits.

The application uses **TanStack Start, TanStack Router, React, Supabase and Cloudflare Workers**. The reference project informed the architecture and interface patterns; no reference-project domains, accounts, keys or business data are used.

## Run locally

Use Node.js 24 or newer and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

The development server listens on port 3000. Local preview paths are `/ba`, `/rs` and `/si`. Public pages work without Supabase configuration. Administrator sign-in remains unavailable until this application's own Supabase project and authorized owner are provisioned.

```sh
npm run typecheck
npm run test:unit
npm run test:e2e
npm run build
```

The browser suite starts isolated local Vite servers and a loopback Supabase REST fixture backed by the real SQL migration. Production credentials are not required or used. If a Chromium browser is not installed, run `npx playwright install chromium` first; Linux may also need `npx playwright install --with-deps chromium`. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` can select an existing browser.

## Markets and domains

Each market is a tenant with its own optional domain, language identifiers, localized paths and launch flag. Configure the following public build-time settings from `.env.example`:

| Setting | Purpose |
| --- | --- |
| `VITE_MARKET_BA_DOMAIN`, `VITE_MARKET_RS_DOMAIN`, `VITE_MARKET_SI_DOMAIN` | Verified, owned hostnames for the three market sites. Leave blank for local preview. |
| `VITE_MARKET_BA_LIVE`, `VITE_MARKET_RS_LIVE`, `VITE_MARKET_SI_LIVE` | Enable production indexing with the exact value `true` after the corresponding domain is ready. |
| `VITE_PREVIEW_HOSTS` | Comma-separated, explicitly allowed shared preview hostnames. Localhost and 127.0.0.1 are local previews. |
| `VITE_PUBLIC_WHATSAPP_NUMBER` | Public international WhatsApp number, including country code. |
| `VITE_PUBLIC_BUSINESS_EMAIL` | Public business email. |

Configured market domains use root-level localized URLs. Shared previews preserve the earlier `/<market>` URL prefixes. The website has no public language selector; tenant/domain selection is separate from the private administrator's market filter. [ARCHITECTURE.md](ARCHITECTURE.md) explains request resolution, URL rewriting, canonical links and preview rules.

The worker homepage contains one quiet employer footer link. Employer actions use `?za=employer`; only that exact value enables company fields. Normal enquiries remain worker enquiries. The blog provides three equivalent localized guides per market. See [BLOG.md](BLOG.md).

## Enquiries and launch configuration

WhatsApp and business email remain deliberately unconfigured placeholders. A visitor prepares and reviews a message locally, then copies it or opens a configured WhatsApp conversation or email draft and confirms sending in that app. Copying requires an explicit click; if clipboard access is unavailable, the review text is selected for manual copying. No message is sent automatically. Public form entries are not stored in a lead database, browser storage or analytics.

Enquiry guidance follows the selected topic, and validation messages use the market's language with field-level descriptions and focus on the first problem. Phone enquiry pages use one content gutter and replace the form heading with the review heading after preparation. Unavailable contact channels appear as a single notice rather than disabled buttons. The general WhatsApp status is omitted on enquiry pages; elsewhere it sits below content on phones, and its desktop notice can be dismissed for the current page session without saving a preference.

The business identity, public contacts and complete privacy details must reflect the actual operator before public launch. Service copy explains practical guidance; it does not promise job placement, permit approval or a fixed processing deadline. Unconfigured or preview tenants remain non-indexable.

## Private administration

The administrator interface is view-only: source-defined pages, market information, licensed media, deployment settings, SEO URLs and access activity. There are no content editors, uploads, publishing controls or lead inbox.

Supabase Auth verifies the password, an explicit database role authorizes access, and server-side session records support revocation. The service-role key stays in the Worker runtime. [ADMIN_PANEL.md](ADMIN_PANEL.md) documents the schema, owner provisioning and unconfigured state.

A real Supabase project, administrator account, Cloudflare deployment and custom domains have **not** been provisioned by this repository. Building the application does not configure those external services. Use only a new project and domains owned for this website; no reference-project configuration is supplied.

## Cloudflare deployment

`vite.config.ts` builds TanStack Start through the Cloudflare Vite adapter; `wrangler.jsonc` is the independent Worker configuration. Its custom-domain routes are intentionally empty. Add verified owned routes and an explicit preview-host configuration when a deployment is authorized. Set Supabase credentials as server runtime secrets, not public `VITE_` variables. Public domain and contact changes require a rebuild. [DEPLOY.md](DEPLOY.md) gives the generated-config deploy command and distinguishes local dotenv values from actual Worker runtime bindings.

## Review previews

- [Desktop homepage](docs/previews/home-desktop.png)
- [Mobile homepage](docs/previews/home-mobile.png)
- [Mobile enquiry](docs/previews/enquiry-mobile.png)
- [Mobile review](docs/previews/review-mobile.png)
- [Mobile article](docs/previews/article-mobile.png)

## Design and content references

- [Architecture and configuration](ARCHITECTURE.md)
- [Validation results and limits](VALIDATION.md)
- [Cloudflare deployment](DEPLOY.md)
- [View-only administration](ADMIN_PANEL.md)
- [Blog model and official sources](BLOG.md)
- [Mobile design](MOBILE_DESIGN.md)
- [Motion and accessibility](MOTION_DESIGN.md)
- [Photography credits and permissions](PHOTO_SOURCES.md)
- [Visual reference analysis](DESIGN_REFERENCE.md)
- [Design history](DESIGN_POLISH.md)

Historical screenshot and recording artifacts from the design session are not shipped in this repository. Their earlier browser-test counts describe the previous visual baseline, not verification of a configured Supabase or Cloudflare deployment.
