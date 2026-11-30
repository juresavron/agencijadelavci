# Application architecture

## Stack and boundaries

TanStack Start renders the React application on Cloudflare Workers and supplies server functions. TanStack Router owns route matching, route loaders and page-head output. TanStack Query is available for request/client state. Vite builds browser and Worker outputs; the Cloudflare adapter supplies the deployment integration.

Supabase provides Auth and Postgres for private administrator roles, revocable sessions, login throttling and access history. Public marketing content, article copy and licensed media remain in source. Public enquiry messages stay in the visitor's browser until the visitor chooses an external contact application. There is no CMS, public lead inbox or visitor-analytics store.

## Tenants and URLs

`src/tenants` defines the `ba`, `rs` and `si` tenants. Each has a `key`, optional `domain`/`siteUrl`, `live` flag, language identifiers and localized route slugs. No production hostname is invented when configuration is empty.

Production requests resolve by configured hostname. Explicitly allowed shared preview hosts use a market prefix, defaulting to Bosnian only within that preview context. Unknown hosts and invalid market/route combinations must not silently become a production tenant. Forwarded-host headers do not establish a trusted market or expand the configured host allowlist.

The router's internal IDs use English route names under `/$market`, including `inquiry`, `privacy`, `employers`, `blog` and `blog/$slug`. URL rewriting preserves localized public paths:

| Page | Shared preview examples | Configured tenant-domain path |
| --- | --- | --- |
| Worker home | `/ba`, `/rs`, `/si` | `/` |
| Enquiry | `/ba/upit` | `/upit` |
| Privacy | `/ba/privatnost` | `/privatnost` |
| Employer support | `/ba/poslodavci`, `/si/delodajalci` | `/poslodavci` or `/delodajalci` |
| Blog | `/ba/blog` | `/blog` |
| Article | `/ba/blog/<localized-slug>` | `/blog/<localized-slug>` |

The public site keeps its worker focus. It has no language control and one quiet employer footer link. Administrator market filtering changes only the private viewing scope.

## SEO and machine responses

`src/lib/site.ts`, `page-metadata.ts` and `blog-metadata.ts` return framework-neutral URL/head data in TanStack's `meta`, `links` and `scripts` shape. `seo-machine.ts` produces robots text and sitemap XML for server route handlers.

A live configured tenant uses its own domain for canonical and social-image URLs. Hreflang connects equivalent pages on known live tenant domains; articles are matched by logical post key, not by copying another language's slug. Bosnian supplies x-default only when its configured live URL exists.

Preview requests are noindex. An explicit preview-origin context can generate equivalent prefixed preview URLs without guessing production domains. Without a configured domain or explicit preview origin, helpers omit absolute URLs. Preview/non-live machine responses disallow crawling and expose an empty sitemap.

Each live tenant sitemap contains six content URLs: worker home, employer support, blog index and three articles. Across three configured live tenant domains this is 18 URLs. Enquiry, privacy and administrator routes stay outside the sitemap. Article publication dates come from source records; rendering does not invent a new modification date.

Article JSON-LD lives in the route head. It uses the real post, source citations and tenant publisher identity, with escaped script content. It adds no invented author credentials.

## Configuration and secrets

Public tenant domains, live flags, preview hosts and public contact destinations use `VITE_` build-time variables. They can be present in browser bundles and must never contain secrets.

Supabase service credentials are read only inside server modules/functions. In particular, `SUPABASE_SERVICE_ROLE_KEY` belongs in Worker runtime secrets and must never be given a `VITE_` prefix. New project credentials, account provisioning and domain ownership are external setup work; they are not included in source.

The repository contains a Supabase migration and independent Worker configuration. It does not copy or deploy the reference project's infrastructure. A locally passing unit or browser test does not establish that a remote project, RLS migration, Worker secret or DNS route has been configured.

## Maintenance

Update static content in the typed locale registries, keep equivalent article keys aligned, and verify any procedural changes against the official sources. Add routes through the router and tenant path helpers so public links, canonical URLs and machine responses stay consistent. Preserve native disclosure controls, keyboard access, local message review and reduced-motion behavior when changing presentation.

TanStack Start, Router, router-core and history versions are intentionally aligned in the lockfile. Upgrade them together and verify browser hydration as well as TypeScript and server rendering. The Vite test servers use separate optimizer caches so differing test configurations cannot replace each other's generated dependencies.
