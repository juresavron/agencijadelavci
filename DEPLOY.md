# Cloudflare deployment

These are operator instructions for this application's own Cloudflare account, domains and Supabase project. No remote project, secret, domain route or deployment has been configured or executed as part of preparing this repository.

## 1. Configure the build

Use Node.js 24+ and `npm ci`. Copy `.env.example` to an ignored `.env.local` and set the public `VITE_` values before building:

- Set each `VITE_MARKET_BA_DOMAIN`, `VITE_MARKET_RS_DOMAIN` and `VITE_MARKET_SI_DOMAIN` only to a verified owned bare hostname. Leave unassigned markets blank.
- Keep the corresponding `VITE_MARKET_*_LIVE=false` initially. A configured production host then serves the preparation gate; previews remain noindex.
- Add the actual owned Workers preview hostname to `VITE_PREVIEW_HOSTS`. Unknown hosts are rejected; a `workers.dev` deployment does not automatically become an allowed preview.
- Set real `VITE_PUBLIC_WHATSAPP_NUMBER` and `VITE_PUBLIC_BUSINESS_EMAIL` when ready, or retain the honest placeholders.

Choose the independent Worker name in `wrangler.jsonc`. Its custom-domain `routes` are intentionally empty. Add only verified owned hostnames as Cloudflare `custom_domain` routes; do not copy reference-project domains or account identifiers.

```sh
npm run typecheck
npm run test:unit
npm run test:e2e
npm run build
```

The Cloudflare Vite adapter generates `dist/server/wrangler.json`, the Worker entry `dist/server/index.js`, and static assets in `dist/client`. The generated config connects the entry and assets; do not edit it or deploy the client directory alone as a static site. Public environment changes and source route changes require a new build.

## 2. Distinguish local Node and Worker configuration

`npm run dev` uses local Vite/Node development. `vite.config.ts` explicitly loads only the three private Supabase variables from local dotenv files into that Node process. They are not browser defines. This convenience does **not** configure a deployed Worker.

For a local preview of the built Worker with private runtime bindings, create an ignored `.dev.vars` containing this application's `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SERVICE_ROLE_KEY`, then run:

```sh
npx wrangler dev --config dist/server/wrangler.json --env-file "$PWD/.dev.vars" --port 8787
```

The explicit absolute env-file path avoids resolving it relative to `dist/server`. Use localhost preview paths such as `/ba`; no domain or account is provisioned by this local command. `npm run preview` also uses the Cloudflare adapter for built-output preview, but local runtime bindings must actually be supplied to that runtime.

The adapter can emit a local `dist/server/.dev.vars` from local dotenv data for preview. Such files remain private, ignored development artifacts; they are not deployed secret configuration and must not be published or committed. Never give the service-role key a `VITE_` prefix or inline it through build defines.

## 3. Provision administration separately

Create this application's independent Supabase project, apply its migration, disable public sign-up and explicitly provision the authorized owner. Follow [ADMIN_PANEL.md](ADMIN_PANEL.md) and [supabase/README.md](supabase/README.md). A successful build neither applies the migration nor creates an account. Without configuration, administrator sign-in is unavailable; public pages still work.

## 4. Deploy when authorized

Authenticate Wrangler to the intended Cloudflare account, verify the Worker name and owned routes, then deploy the generated configuration:

```sh
npx wrangler deploy --config dist/server/wrangler.json
```

Set the three runtime bindings on that same Worker using interactive secret prompts:

```sh
npx wrangler secret put SUPABASE_URL --config dist/server/wrangler.json
npx wrangler secret put SUPABASE_PUBLISHABLE_KEY --config dist/server/wrangler.json
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY --config dist/server/wrangler.json
```

Enter this application's values, not empty placeholders. Local `.env.local` values and build success do not install remote bindings. The checked-in `nodejs_compat` and `nodejs_compat_populate_process_env` flags make runtime bindings available to the server's `process.env` reads; the secrets are not part of the browser build.

## 5. Verify, then enable a market

Check the explicit preview host and localized paths, private-route protection, authorized sign-in/logout, and the real contact-draft behavior. No message needs to be sent to verify a locally prepared draft.

After the business identity, privacy details, contacts and owned domain are ready, set only that market's `VITE_MARKET_*_LIVE=true`, rebuild and redeploy. Verify its root-level localized pages, own-domain canonical URLs, equivalent live-language links and six-entry `/sitemap.xml`. Preview hosts remain noindex; missing/unlaunched tenants do not enter production alternate clusters. Unknown hosts must remain rejected.

See [ARCHITECTURE.md](ARCHITECTURE.md) for tenant routing and indexing rules. No workflow or credentials from the interface reference are required.
