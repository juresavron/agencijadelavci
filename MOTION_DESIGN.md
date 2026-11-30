# Motion reference and implementation

The visual decisions and measurements below describe the design baseline created before the TanStack/Supabase/Cloudflare migration. Historical browser-test counts are not current integration or deployment results. See [README.md](README.md) and [ARCHITECTURE.md](ARCHITECTURE.md) for the current stack and configuration. Design-session artifacts are retained outside the repository; the documentation does not depend on machine-local file links.

## Reference and scope

The newest upload of `Screen Recording 2026-11-29 at 17.21.05.mov` exceeds the tool's 32 MiB transfer limit. This review uses the earlier retained copy with the same filename: 26.2 seconds, 640 × 416 pixels, 60 fps, SHA-256 `d26ce5f413e76e11176575eaff875a3858ab65cde19c3e74f77a08395e08ea51`. The latest upload has not been inspected or verified as identical.

The review sampled the retained recording at 10 fps and compared short sequences around visible changes. It distinguishes viewport scrolling, independent visual movement, loading and operating-system overlays. Estimates of timing are bounded by the recording's resolution and sampling rate.

## What the reference actually shows

| Time | Evidence | Design implication |
| --- | --- | --- |
| 0–0.6 s | People move independently behind stationary hero copy and buttons. | Live footage supplies much of the opening movement. Our real Lake Bled photograph can receive a finite settling movement. |
| 2–4.4 s | The journey's lime emphasis changes during scrolling and holds its color through a pause. Pills and route remain registered to the page. | Retain scroll-driven stage emphasis. An entrance trace is an additional interpretation. |
| 6.2–6.9 s | Audience-photo crops stay fixed after compensating for page movement. | Photo zoom on interaction is a proposed refinement, rather than a verified reference effect. |
| 7.3–7.9 s | Service foreground/base vertical offset stays within 53–54 pixels while the whole composition moves. | Preserve the substantial layered composition. Its added entrance can be short and finite. |
| 14.5–16.9 s | White menu panels open, replace one another and close within adjacent 100 ms samples. | Favor quick feedback and stable navigation geometry. Our compact header keeps its existing links. |
| 20–22.5 s | Similar menu exchanges recur; some imagery arrives later. | Separate loading from intentional animation when interpreting the recording. |
| About 24.9 s onward | A gray recording-selection interface appears. | This is operating-system UI and supplies no website motion requirement. |

Detailed evidence is in the body-motion analysis, navigation analysis and visual choreography review.

## Applied choreography

The worker-focused six-section structure, real photography, established palette, full-size journey and quiet employer footer link remain intact. The new entrances, path drawing and hover responses are interpretations intended to make those existing components feel more alive.

| Component | Implemented movement |
| --- | --- |
| Hero | Photograph settles from scale 1.035 to 1 over 1600 ms. Copy/actions settle by 12 px over 700 ms with at most 180 ms of stagger; starting text opacity remains 0.85. |
| Section headings and supporting content | One-time 20 px upward reveal, 700 ms, as the element approaches the viewport. Content already visible at initial load stays in place. |
| Worker photo choices | Each card enters independently; desktop neighbors stagger by 80 ms. Fine-pointer hover and keyboard focus add a small lift, photo zoom and directional-arrow response. |
| Journey | A decorative 1100 ms line trace and short pill fades on first entry. Existing scroll-driven emphasis continues to follow the nearest explanatory note. |
| Service illustration | Forest base settles by 16 px over 800 ms; the foreground panel follows after 100 ms with an 850 ms diagonal settle. |
| Navigation and actions | Consistent 180/280 ms color, underline and arrow feedback. Form submit controls retain their position. |
| Questions | Native disclosure size transitions over 280 ms when the browser supports intrinsic-size interpolation and `::details-content`. Native keyboard and exclusive-open behavior are retained. |
| Enquiry review | A finite 250 ms fade and 6 px settle when the local message review becomes visible. |

## Reliability and accessibility

`MotionSurface` uses one IntersectionObserver and finite Web Animations API effects. The server renders all content visibly; there is no CSS pending state that can leave content hidden when JavaScript, observation or animation APIs are unavailable. Completed effects are removed so the stylesheet regains control. Entries are remembered for the current visit and do not repeat when scrolling back.

Hash targets, focused content and restored views bypass or cancel related entrance effects. Existing hero and journey positioning transforms are preserved. A live reduced-motion change cancels tracked effects, disconnects observation and restores static first-stage emphasis. CSS interaction and disclosure motion also stops under that preference. Without supported disclosure interpolation, the native questions still work immediately.

The implementation adds no animation dependency, page content, lead storage or contact destination. Original worker enquiries remain the default; employer enquiries remain behind their single footer link.

## Historical verification and preview

All 25 browser tests, TypeScript checking and the optimized production build pass. The motion tests cover finite entry and cleanup, scrolling back without replay, missing IntersectionObserver, readable no-JavaScript content, deep-link focus, native FAQ keyboard behavior, and enabling reduced motion during active service animation. Existing worker and employer journeys remain covered.

The 32-second production walkthrough records the actual Bosnian homepage at 1440 × 1000 with normal motion. It covers the hero, journey, card interaction, service artwork, question disclosure and closing action. The contact sheet shows the principal states. No external contact channel was opened while recording.

The production audit passed all 36 homepage/employer-page viewport cases and six local enquiry reviews across all three markets. Finished content remains readable, effects finish cleanly, native questions open without clipping and close to their hidden end state, and no overflow, broken images or runtime errors were found. The worker focus and single employer footer link are retained.

- Production checks
- Finished desktop page
- Finished mobile page
