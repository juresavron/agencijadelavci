# Design reference: step-by-step analysis

The visual decisions and measurements below describe the design baseline created before the TanStack/Supabase/Cloudflare migration. Historical browser-test counts are not current integration or deployment results. See [README.md](README.md) and [ARCHITECTURE.md](ARCHITECTURE.md) for the current stack and configuration. Design-session artifacts are retained outside the repository; the documentation does not depend on machine-local file links.

Reference: the uploaded `Screen Recording 2026-11-29 at 17.21.05.mov`, 26.2 seconds, 640 × 416 pixels. The website viewport begins about 78 pixels below the top of the recording. The recording contains homepage scrolling, navigation menus and separate pages; it is not a single homepage with every visible component.

Timestamped visual overview

## The main mistake

We confused two different design systems in the recording. The chronological journey at approximately 2–4.5 seconds uses a winding line and floating white labels. The alternating green illustrations at approximately 7.5–10.5 seconds explain capabilities: Strategy, Execution and Experience. They are different sections with different jobs.

Our three chronological contact steps were rendered as miniature versions of the capability illustrations. The pale paper cards also changed the reference's materials, scale and visual weight. Alternating columns alone did not reproduce its design.

Simplifying the site should remove irrelevant sections while preserving the composition and scale of the sections that remain.

## The recording in order

| Recording time | What is shown | What makes the design work | Adaptation for this website |
| --- | --- | --- | --- |
| 0–0.7 s | Hero | Almost full-width live-action footage; close, candid collaboration around a screen; warm natural light; a short regular-weight headline, two lines of support copy and two clear actions. | Keep the layout and concise offer about working in Slovenia. The replacement photo follows the closer framing and warmth. It remains a still image. |
| 0.7–2 s | Evidence and outcomes | Compact neutral tiles create a transition from the large hero into the service story. Specific client logos and figures provide credibility. | Omit logos and KPIs until real evidence exists. Preserve an intentional transition into the journey. |
| 2–4.5 s | The actual service journey | One tall, connected composition: a thin forest-green curve, alternating floating white pills, small icons, restrained shadows and pale side notes. One note receives a lime accent as the page scrolls. | Use one connected journey for the three actual stages: enquiry, conversation and agreement. Notes use the existing short descriptions. No approval or application-status claims. |
| 4.5–6.5 s | Product explanation | A large software visual provides a change of scale and shows the product rather than adding more generic text cards. | Omit the software dashboard because this service has no client portal. Do not replace it with fake product screens. |
| 6.5–7.3 s | Audience choice | Two substantial photographic cards; face-led images; white capsule labels; short copy aligned near the bottom; directional links. | Keep two choices: looking for work, or already having an employer and needing permit support. |
| 7.5–10.5 s | Capability deep dives | Three alternating editorial rows. Each has a nearly square forest-green illustration and a large translucent green panel overlapping it. Copy sits openly on white. | Use one properly sized service-explanation split after the visitor choices, covering work/residence guidance and document preparation. Omit the full three-feature stack. The previous three paper illustrations were an incorrect substitute for the actual journey. |
| About 10–11 s | Visa catalogue | A photograph balances grouped service categories and many small links. | Omit the US-specific visa taxonomy. The two visitor choices already explain the relevant service paths. |
| About 11–12.3 s | Consultation and testimonials | A neutral consultation band has a real visual on the right. Separate quotes add another change of rhythm. | Do not invent testimonials. Use a single closing call to action instead of accumulating multiple consultation components. |
| About 12.1–12.5 s | Closing call to action | Centered typography and buttons over a soft, diffuse lime glow. It is an open visual ending rather than a bordered gray text box. | Use this composition for the final invitation to ask for help. |
| About 12.5–15 s | Footer | A quiet neutral field, strong wordmark, organized links, copyright and separated fine print. | Keep a compact brand/privacy/copyright/service-note footer. Do not fill it with unsupported pages. |
| About 15–26 s | Menus and other pages | Desktop hover menus use wide, structured columns; the recording then visits lawyer and pricing pages. | Keep navigation proportional to the real site: section links and contact. No language selector, empty dropdowns, invented staff pages, prices, login or search. |

## Two patterns that must remain distinct

### Connected journey

The source's pills are approximately 180–248 × 45–50 pixels when normalized to a 1440px viewport. Labels are approximately 13–14px, with small forest-green icons. The route is about 2px wide. The complete source journey has five stages and is roughly 800px tall. A three-stage adaptation can retain the same visual scale in a composition around 600–700px tall.

This pattern suits our actual content: send an enquiry, discuss the situation, agree the support. On desktop, the winding route and its labels sit beside three concise notes. On mobile, the notes form a connected vertical timeline so the same information is not presented in two separate stacks.

### Capability illustrations

The source's green bases measure approximately 189 × 178 pixels in the recording, equivalent to roughly 425 × 400px at 1440px. The foreground panel is almost as wide as the base, is translucent dark green and extends about 29px beyond it. It is not a small white card contained inside a pastel rectangle.

Our former figures were 430 × 265px, with a roughly 300px white panel inside. Two were pale and one was dark. That reduced their height by about a third and introduced a color hierarchy absent from the source. Those figures should not be used to claim a faithful match.

## Motion: observed versus inferred

- The hero contains actual human movement in a video. A still photo does not reproduce that.
- Much of the apparent movement in the recording comes from page scrolling.
- The journey's lime emphasis changes during scrolling.
- Navigation menus appear when hovered; their content and scale are part of the design.
- The frames do not establish continuous floating panels, looping route drawing or independent animated application progress. Do not add those as if they were observed reference behavior.
- Reduced motion keeps the journey readable and uses a static initial emphasis.

## Simplified page structure

1. Hero: work in Slovenia and the two main actions.
2. Connected three-stage journey: explain how help starts.
3. Two photographic visitor choices.
4. One service-explanation split with a forest-green illustration and three short scope points.
5. Three concise practical FAQs.
6. Centered call to action with the diffuse lime background.
7. Compact footer.

The three market routes remain available directly. No visible language selector is reintroduced. Contact details remain the authorized placeholders.

## What visual review must establish

Compare retained compositions against the recording at equivalent viewport proportions. Check scale, silhouette, contrast, spacing, cropping, hierarchy and content order before checking small surface details. A lack of clipping and passing browser tests establish functional reliability; they do not establish visual fidelity.

Typography and dimensions are estimates from a small recording. Outfit is a practical approximation, not a verified identification of the reference font. The later photography direction replaces the collaboration scene with a real Lake Bled panorama, preserving the hero's scale, copy placement and two actions. It remains a still image.

## Applied changes from this analysis

- Replaced the three miniature paper illustrations with one connected journey.
- Moved the journey before the photographic visitor choices.
- Kept three short, factual explanations beside the route; mobile uses one connected timeline.
- Replaced the staged round-table hero with a tighter, warmer shared-screen composition using fictional people.
- Replaced the bordered gray contact box with the open, centered lime-glow ending.
- Added one approved service-explanation block between visitor choices and FAQ, bringing the homepage to six main sections. Its generic enquiry link does not assume an employer or preselect a permit topic.
- Preserved direct market routes, the enquiry flow and the removed language selector.

## Later photography update

The generated photographs described in the earlier design pass have been replaced with real, commercially usable photographs: Lake Bled, workshop tools and blank paperwork. The current imagery has no prominent faces. Responsive crops and forest overlays preserve legibility and the existing component geometry. See [PHOTO_SOURCES.md](PHOTO_SOURCES.md) for the selected sources, credits and permissions.
