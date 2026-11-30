# Mobile design refinement

The visual decisions and measurements below describe the design baseline created before the TanStack/Supabase/Cloudflare migration. Historical browser-test counts are not current integration or deployment results. See [README.md](README.md) and [ARCHITECTURE.md](ARCHITECTURE.md) for the current stack and configuration. Design-session artifacts are retained outside the repository; the documentation does not depend on machine-local file links.

The phone design uses the existing forest/lime palette, Outfit typography, real photography and worker-focused content. Its layout has been reworked separately from the established desktop composition. No language selector, employer homepage section, new contact destination or public editing control is introduced.

## Decisions

- **Navigation:** a 68px header gives the wordmark, a short localized contact action and a 44px menu toggle their own space. The native disclosure menu restores direct services/process navigation alongside Blog. It closes on Escape, outside interaction, link activation and desktop resizing when JavaScript is available. The links and disclosure remain native controls without JavaScript. The panel scrolls within short viewports.
- **Hero:** full-width Lake Bled photography, a responsive 34–42px headline, 15–16px body copy, one 52px lime action and a quieter underlined permit action. Desktop still uses its existing two-button composition. Short landscape gets a shorter introduction so the primary action remains reachable in the first screen.
- **Rhythm:** left-aligned headings and restrained line/text labels replace repeated centered lime chips on phones. Shared gutters are 24px, narrowing to 20px at 360px and below. Sections use a consistent 68px combined separation.
- **Process:** three open rows replace the filled boxes. Numbered circles join a fine vertical line, with scroll emphasis applied to the circle. All step text remains present and readable without animation or JavaScript. The desktop 660px diagram is retained.
- **Support choices:** landscape photo panels retain topic labels, clear enquiry actions and stronger shading beneath the text. Explicit width limits prevent a minimum-height/aspect-ratio combination from widening a card on narrow phones.
- **Services and FAQ:** larger phone reading text, a more compact layered illustration and generous native FAQ controls retain the existing content while reducing the height of decorative material.
- **Blog:** the homepage preview becomes a concise list of titles, categories and reading times. The blog index keeps one featured story and uses thumbnail/text rows for the other articles. Article contents start collapsed on phones; desktop enhancement opens the sticky list. Early native phone toggles are preserved during hydration.
- **Enquiries:** the outer card border and second set of gutters are removed on phones. Labels use 14px text, fields use 16px text and 54px minimum heights, consent has a 20px checkbox, and the prepared review uses 14px text. Form validation, local review, consent and contact-draft behaviour are unchanged.
- **Closing and footer:** the contact section follows the same left alignment and reading scale. The footer gives the wordmark and links separate rows, retaining exactly one quiet employer link.

The mobile breakpoints distinguish small phones, wider phones, tablets and short landscape. The native menu is used through 640px; desktop navigation remains visible above that width. Article contents open automatically from 801px, with user toggles left native between breakpoint changes.

## Implementation

Shared responsive styling is in `src/app/globals.css`. `src/components/mobile-navigation.tsx` adds optional close behaviour to native details; localized short labels are in `src/lib/navigation-copy.ts`. `src/components/article-contents.tsx` controls only the initial wide-screen/default breakpoint state. No new dependencies, generated photos or message-sending service are added.

The review now focuses without the browser's automatic centering, then scrolls to its start using the shared header offset. This keeps the confirmation heading below the sticky header on narrow Slovenian pages and short landscape screens. Footer links have a 44px minimum width as well as height. Employer/privacy body text follows the new 15–16px phone reading scale, and every public route inherits the existing SVG site icon.

The smaller service-graphic values use a lighter phone foreground so the text remains readable where the translucent panel extends over white. The desktop artwork remains unchanged.

## Historical verification

All 38 browser tests, TypeScript checking and the optimized production build pass. The production audit covers 21 viewport/market combinations: 320, 360, 390, 430, 600 and 768px, plus 844 × 390px landscape, in Bosnian, Serbian and Slovenian. It follows the homepage, topic enquiry, local message review and return to editing, with another 36 employer/blog/article/privacy checks. This initial 120-state review found the footer's narrow Blog target and prepared-review scrolling behind the header; both were fixed.

The final targeted recheck passes all 44 affected states and a resource sweep across 21 public routes. No overflow, clipped selections, broken photographs, runtime errors, missing resources, lost form data or unintended outbound requests remain. Fields retain 16px text; employer/privacy phone body text is at least 15px. A separate 390 × 320px keyboard check confirms the menu's last action can scroll into view and Escape restores focus.

The pixel contrast audit covers 372 text measurements across 18 viewport/market cases. All pass. The service overhang's weakest small text improved from 3.54:1 to 4.65:1 after its targeted correction; unchanged tablet/landscape artwork stays at least 4.56:1. Photo text, the transparent hero action, header and menu also pass. Fifteen additional geometry checks confirm photo cards stay within their gutters and service layers neither collide nor clip at all five phone widths in all markets.

At 390px, the homepage is 4,593px tall versus 5,153px before, and the blog index is 2,025px versus 2,633px. These reductions come from the new component proportions and more concise preview rows while phone reading text is larger. The desktop homepage remains 4,397px tall with its existing 46px headline and connected 660px diagram.

- Mobile homepage
- 24-second mobile walkthrough
- Menu
- Blog
- Article
- Enquiry
- Prepared review
- Employer page
- Privacy
- Short landscape
- Final browser checks
- Final production recheck
- Pixel contrast report
- Geometry report

## Portable review previews

The following previews are captured from the migrated application; they document appearance, not external service provisioning.

- [Mobile homepage](docs/previews/home-mobile.png)
- [Mobile article](docs/previews/article-mobile.png)
- [Desktop baseline](docs/previews/home-desktop.png)
