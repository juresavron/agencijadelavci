# Final design audit and polish

The visual decisions and measurements below describe the design baseline created before the TanStack/Supabase/Cloudflare migration. Historical browser-test counts are not current integration or deployment results. See [README.md](README.md) and [ARCHITECTURE.md](ARCHITECTURE.md) for the current stack and configuration. Design-session artifacts are retained outside the repository; the documentation does not depend on machine-local file links.

This pass reviews the accepted design as one system. The six homepage sections, their order, photographs, curved journey, forest-green service illustration, and lime closing remain the foundation. No language selector or additional content section is introduced.

## Component review

| Component | Finding | Polish |
| --- | --- | --- |
| Header and navigation | Desktop links were only about 21px tall; the mobile contact button was 38px. | Give navigation, brand, back/privacy links and mobile contact controls 44px hit areas. Preserve the 70px desktop and 64px phone header. |
| Hero | At 641–800px, support copy crossed the bright part of the photograph. The two buttons could wrap accidentally. | Narrow tablet support copy, extend the left overlay, and use compact tablet button widths/gaps. Keep the accepted photo composition and desktop dimensions. |
| Major headings | The journey retained a fixed 38px heading while the other major headings shrank at tablet widths. | Use one responsive major-heading scale; retain smaller side-feature and closing headings as intentional editorial roles. |
| Journey | Secondary text and stage numbers were too faint, especially on the active pale-green note. | Apply the shared readable muted color while preserving the connected route, node positions and scroll emphasis. |
| Visitor cards | Crops, captions and title alignment already worked. | Preserve those choices; make focus and hover states consistent, and keep the static crop under reduced motion. |
| Service explanation | The foreground panel left only about 11–16px before the copy at tablet widths. | Increase tablet column clearance to about 32px after the panel overhang. Preserve its 430 × 400px desktop composition and intentional glass colors. |
| FAQ | Native keyboard interaction and one-open-at-a-time behavior worked. | Add coherent forest hover/open emphasis and the shared focus treatment. Keep the quiet dividers and concise answers. |
| Closing CTA | The centered composition and diffuse lime background worked. | Retain the composition and align button/radius/text roles with the rest of the page. |
| Footer | Copyright was 9–10px; legal copy had only about 2.8:1 contrast. | Use 11px copyright and 12px fine print with readable muted text and a larger privacy-link target. |
| Enquiry form | Options were truncated, selected controls used 13px text on phones/tablets, and helper text was faint. | Shorten localized topic labels; use 16px touch-screen field text, inherited placeholder size, readable helper copy and stronger field boundaries. |
| Message review | The disabled icon selector pushed single icons right. Instructions asked users to choose a channel even when neither existed. | Give only actual trailing arrows automatic right alignment. Keep disabled icons left. Show the unavailable-contact explanation once when both destinations are placeholders. |
| Privacy page | Prose was wide and its back-link target small. | Limit reading width to 72ch, align title/secondary text with the site system, enlarge navigation targets and add a skip link. |
| Not-found page | The existing fallback already uses the site's basic heading/button components. | Retain behavior and let it inherit the shared palette, focus and control treatment. |

## Color roles

The primary forest (`#285b4b`), forest hover (`#1e473b`) and lime (`#ddebab`) remain. A shared readable muted color (`#5f6d62`) replaces scattered faint UI greens. White, warm neutral, pale active green, input paper, dividers, control boundaries, focus, error and disabled colors have explicit roles.

The service illustration's dark base, translucent panel, light text and lighting remain separate art roles. Flattening them into generic UI surfaces would lose the reference's depth.

Measured baseline and verified final values:

| Text role | Before | After |
| --- | ---: | ---: |
| Footer fine print | 2.80:1 | 4.80:1 |
| Placeholder text | 2.86:1 | 5.39:1 |
| Journey index | 2.96:1 | 4.66:1 |
| Optional form label | 3.10:1 | 5.45:1 |
| Form footnote | 3.12:1 | 5.45:1 |
| Consent | 3.56:1 | 5.45:1 |
| Body text on active journey note | 4.31:1 | 4.66:1 |

Small normal text is checked against a 4.5:1 target at its actual background. Disabled controls are checked separately for readable inactive styling. The existing service illustration already passed at its actual text positions and is not darkened indiscriminately.

Focus uses a dark forest ring with a white halo so both light surfaces and photography have a visible boundary. A single mid-green ring had measured only about 2.41:1 on one hero-photo sample.

## Sizing and structural principles

- Keep the 960px main content measure and the almost full-width hero.
- Preserve meaningful differences between the open journey, photographic cards, dense service illustration, text-only FAQ and glowing closing.
- Keep the established 64px desktop and 42px phone section padding rather than reducing every section to the same compact card.
- Keep hero typography distinct from main section headings, side-feature headings, note titles and UI text.
- Use 4px controls, 6px panels, small label corners and fully rounded pills consistently.
- Keep form text readable at 16px on phone/tablet widths; short topic choices avoid native-select truncation.
- Native FAQ, anchors, ordinary enquiry links and reduced-motion behavior remain intact.

## Enquiry content details

Topic values remain `work`, `permit`, and `other`; only their visible labels are shortened. The selected value still appears in the locally prepared message. No job placement, filing, representation, approval or delivery claim is added.

The standalone contact notice is localized. The pre-submit helper explains that the visitor reviews the enquiry before anything is sent. When contact destinations are absent, the review clearly says sending is unavailable and shows non-actionable channel placeholders. Existing configured WhatsApp/email links still open drafts for the visitor to send themselves.

## Historical verification

The baseline audit covered all three markets on homepage, enquiry and privacy pages at 320, 390, 641, 768, 1024 and 1440px, plus locally prepared review states. It found no page overflow, failed images or lost review focus.

Final validation checks the same routes and states, key palette contrasts, field and target sizes, tablet hero/button geometry, service-panel clearance, ordinary links, native keyboard behavior, placeholder safety and reduced motion. It also includes the existing browser suite and a production build.

These are Chromium and computed-style/pixel checks, not a claim of exhaustive certification across every browser. The hero remains a still photograph; business identity and actual contact destinations remain the authorized placeholders.

## Historical result and previews

The 17 existing automated tests and production build pass. The production audit passed 54 page/viewport combinations and 18 locally prepared message reviews across all three markets. All 108 option-label measurements fit; fields use 16px text through 1024px. No overflow, broken images, client errors, lost review focus or actionable placeholder contacts were found.

A further 36 focused home/enquiry checks passed after refining the minimum navigation width and consent-label height. Inline privacy links remain part of running consent text; they are not standalone controls. Service-illustration text remains at least 4.57:1 at its actual rendered positions, and the field boundary measures at least 3.09:1.

- Theme, type and state sheet
- Desktop homepage
- Tablet homepage
- Mobile homepage
- Mobile enquiry form
- Mobile message review
- Privacy page
- Layout and interaction checks
- Contrast measurements

## Latest photography direction

Real photography is implemented without prominent faces: a Lake Bled landscape for the hero, workshop tools for the work-path card, and a pen, eyeglasses and blank paper for the permit-path card. The specific sources and permissions were verified on 29 November 2026. Lake Bled is marked CC0 and credited to the Pixabay uploader; the detail photographs by Anna Shvets and cottonbro studio are free under the Pexels License for commercial website use. Ordinary responsive cropping, resizing and WebP encoding preserve the real images; no generative editing is used. The detail cards keep their existing geometry, with uncropped 1120 × 1680 local photographs positioned at `50% 30%` for the workshop and `50% 35%` for the paperwork. Earlier generated photographic files were removed from public delivery. These are illustrative subjects, not the agency's actual premises, staff or clients. [PHOTO_SOURCES.md](PHOTO_SOURCES.md) records the source pages, credits, licenses, download URLs and publication/camera evidence. The hero remains a still photograph, so it does not reproduce the reference's live footage.

After replacement, the 17 existing browser tests, typecheck and production build pass. All 18 production homepage/viewport combinations pass: 54 photographs load, the portrait source is selected only on phones, topic-card links remain correct, and no overflow or runtime errors occur. All six retired photographic URLs return 404.

The final card gradient reaches higher behind wrapped copy. All 108 rendered photograph/text contrast checks across the same 18 combinations pass: the minimum hero-text ratio is 7.25:1 and the minimum card-text ratio is 11.71:1. The final production build includes this gradient adjustment.

- Current desktop preview
- Current mobile preview
- Current tablet preview
- Photograph and responsive checks
- Rendered photograph/text contrast

## Worker-focused refinement

The homepage and default enquiry remain focused on workers. Its six sections, header links, two worker situations, real photographs and connected 660px journey are retained. Employers have one quiet footer link to a separate localized page; no audience selector or employer section is added to the homepage.

The primary hero action now uses pale lime with forest text, making it distinct against the photograph. Wide-screen card shading reveals more of the real photos while retaining dark backing behind copy. At 740px and below, photo choices stack to avoid narrow columns. Existing smaller-screen shading, touch targets, focus treatment and reduced-motion behavior are retained.

Employer pages use an open photographic introduction, practical support/preparation columns, two native FAQs and a contact action. Only `za=employer` enables the company enquiry; the ordinary worker form and topic links retain their behavior. Company and contact name are required, candidate nationality is optional, and messages remain local drafts until a visitor sends through a configured channel. Contact placeholders remain unconfigured.

Shared canonical/hreflang and social preview metadata now covers the three worker homepages and three employer pages. The share image is an ordinary crop of the licensed real Lake Bled photograph. No business ranking, testimonials, approval rates or other unsupported proof is added.

The 22 browser tests, typecheck and production build pass. All 108 photograph/text contrast checks across 18 market/viewport combinations pass. Minimum hero-text contrast is 7.25:1; the primary action measures 8.19:1 normally and 8.88:1 on hover. Valid employer pages return 200; unsupported or wrong-locale audience slugs return 404.

The production layout audit also passed all 54 page/viewport cases and six locally prepared employer reviews. Each homepage contains exactly one employer link, in the footer. No overflow, broken images, runtime errors, truncated options or clipped buttons were found; controls use 16px text through 1024px. The screenshots below were reviewed in addition to the automated checks.

- Worker-focused contrast audit
- Localized route checks
- Production layout and enquiry checks
- Current worker homepage, desktop
- Current worker homepage, mobile
- Employer page, desktop
- Employer page, mobile

## Motion refinement

The later motion pass preserves this layout and adds finite hero/section entrances, a decorative first-entry journey trace, layered service artwork, restrained hover/focus feedback, supported native question transitions and a local-review entrance. [MOTION_DESIGN.md](MOTION_DESIGN.md) distinguishes observed reference behavior from the proposed choreography, records the oversized-upload limitation, and documents reduced-motion and progressive-enhancement safeguards. The 25 browser tests, TypeScript check and production build pass. A production walkthrough shows the completed interactions.

All 36 production page/viewport cases and six local message reviews also pass, including final content visibility and native FAQ opening/closing states. See motion-production-checks.json.

## Customer-facing polish and blog

The current refinement preserves the established hero, connected 660px journey, worker choices, service visual, FAQ and closing callout. Photo-card topic labels increase from 10px to 12px. The footer uses one divider and keeps Blog, the single employer link and privacy together. Desktop navigation adds Blog; the phone header places a direct 44px Blog link between the wordmark and enquiry action without adding a menu or language selector.

The requested seventh homepage section is a compact editorial blog preview. Three text links lead to practical guides, with short summaries, categories and reading times. The blog index uses one featured photograph/article and two smaller articles. Article pages use a readable text column with a restrained sticky desktop contents list; on smaller screens the native collapsible contents list moves above the text. Source links, related guides and a relevant enquiry action complete the reading path. [BLOG.md](BLOG.md) records the source-based content and maintenance workflow.

The blog shares the forest/lime palette and existing finite entrance motion. Article copy uses 17px text with 1.8 line height on desktop and 16px on phones. Muted text measures 5.45:1 on white, with a minimum of 4.64:1 in the closing lime glow; green links/categories measure 7.81:1. The visible keyboard ring retains a 3px forest ring and 3px white halo. Header controls, contents links and source links have 44px minimum targets. The real photographs retain their source dimensions, with explicit CSS crops for each placement.

All 35 browser tests, TypeScript checking and the optimized production build pass. Blog coverage includes all three market reading/enquiry journeys, 320px navigation and keyboard anchors, localized 404s, official sources, related links, canonical/hreflang URLs, article structured data and all 18 sitemap entries. Private admin authentication and the absence of editing controls remain covered. The production build traces contain no private database or credential files and retain only the sign-in/sign-out server actions.

The final production audit passes all 66 page/viewport cases: home, blog index and the first guide in each market at 320, 390, 641, 768, 1024 and 1440px, plus the other guides at 390 and 1440px. No overflow, broken images, incorrect photo dimensions, overlapping header controls, unfinished entrance visibility or runtime errors remain after the finite effects settle. Every page retains exactly one employer link in its footer. Unconfigured contact destinations remain non-actionable, and indexing stays disabled without the public origin. The three localized production article 404s and four additional view-only admin catalogue/SEO checks also pass.

- Current homepage, desktop
- Current homepage, mobile
- Blog, desktop
- Blog, mobile
- Article, desktop
- Article, mobile
- Production layout and visibility report
- Browser test report

## Mobile redesign

The subsequent mobile pass replaces the previous stacked treatment with a full-width hero and a quieter secondary action, an accessible native menu, left-aligned section headings, open numbered process rows, shorter photo choices, compact blog rows and wider enquiry fields. Article contents start collapsed on phones. The contact/footer layout and employer/privacy reading scale follow the same mobile system; the established desktop composition remains in place. Prepared-review scrolling now keeps its heading below the sticky header, and the service-panel overhang text has corrected contrast.

[MOBILE_DESIGN.md](MOBILE_DESIGN.md) records the decisions, current previews and verification: all 38 browser tests and the production build pass, alongside a final 44-state production recheck, 21-route resource sweep and 372 passing text-contrast measurements. The initial 120-state mobile review and additional geometry/short-menu checks are documented separately there.
