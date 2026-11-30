# Localized practical guides

Each market has a blog index and three equivalent articles about preparing for work in Slovenia, understanding permits with an employer, and preparing a first enquiry. The homepage uses compact editorial links. Navigation, the native phone menu and the footer make the blog discoverable without adding a public language selector.

## Source model and routes

`src/lib/blog.ts` exports typed post keys, localized content, section IDs, related articles and public-path helpers. Logical post keys remain shared across languages while slugs and prose are localized. `src/lib/blog-sources.ts` records the supporting official Slovenian government and Employment Service pages and their review date.

The shared preview index paths are `/ba/blog`, `/rs/blog` and `/si/blog`; a configured tenant domain uses `/blog`. The article path appends the correct localized slug. Unknown or another market's unmatched slug returns a not-found response.

`buildBlogMetadata` provides TanStack head data: title, description, canonical URL, equivalent-language links, real-image social previews and production article JSON-LD. It uses tenant-domain configuration and explicit preview context; no production hostname is guessed. JSON-LD contains actual publication dates, source citations and the publisher identity, without fabricated author credentials. There are six sitemap pages per live tenant, including its blog index and three articles.

## Content maintenance

The current three source pages were reviewed on 29 November 2026. Before changing procedural guidance, check the official source again, update affected translations and source IDs, and use a truthful publication/update date. The articles give practical general guidance, not a promise of employment, approval or a fixed processing time.

Content stays in source. Adding a post means updating the typed registry, localized slugs, related keys, source IDs and route/static-parameter coverage. Keep equivalent logical keys aligned so language alternatives and sitemap clusters connect the same article topic across tenant domains. The private administration catalogue remains view-only.

## Reading and enquiry behavior

Articles include reading time, native contents links, source citations, related guides and a relevant enquiry action. Contents start closed on phones and open as an enhancement on larger screens. Keyboard anchors account for the sticky header, and reduced motion retains readable content.

The planning guide passes `tema=work`; the permit guide passes `tema=permit`; the preparation guide opens the ordinary enquiry. A visitor reviews a locally prepared message before opening a configured contact app. Contact destinations remain deliberately unconfigured placeholders until real business details are supplied. No article action creates a stored lead or sends a message automatically.

Blog imagery reuses the licensed workshop, blank-paperwork and Lake Bled photographs. See [PHOTO_SOURCES.md](PHOTO_SOURCES.md), [MOBILE_DESIGN.md](MOBILE_DESIGN.md), and [ARCHITECTURE.md](ARCHITECTURE.md).

Historical browser and visual audits were performed before the framework migration. Current verification must use the TanStack/Supabase test configuration; those older counts do not establish the state of a remote Supabase or Cloudflare deployment.
