# Project guidance

This application uses TanStack Start/Router, React, Vite, Supabase and Cloudflare Workers. It does not use Next.js. Check the installed package versions and their current APIs before changing route loaders, head metadata, server functions or the Worker entry point.

## Boundaries

- Preserve the worker-first public site, its localized content and single quiet employer footer link. The private administrator interface is view-only.
- Use the tenant registry and path helpers for market resolution, production domains and localized links. Do not guess a hostname or let an unknown production host silently select a tenant.
- Keep Supabase service credentials inside server modules/functions and runtime secrets. A `VITE_` variable is public; never put a service-role key or password there.
- Use a project and domains owned for this application. Do not copy reference-project infrastructure, keys, accounts or business data.
- Public enquiries prepare a local review and external contact draft. Do not introduce automatic sending, lead storage or analytics as part of presentation changes.
- Keep real-photo credits, native keyboard/disclosure behavior, no-JavaScript public navigation and reduced-motion support intact.

## Validation

Use the repository's `typecheck`, `test:unit`, `test:e2e` and `build` scripts as appropriate to the change. External Supabase/Cloudflare provisioning is separate from a local build or test result. Do not claim a remote project, owner account, migration, secret or domain has been configured without verifying it.

See README.md, ARCHITECTURE.md and ADMIN_PANEL.md for portable setup and deployment requirements. Do not add local credentials, databases, environment files or generated test/build artifacts to source control.
