# Portfolio visual QA sprint

## Approved direction

- [x] Keep the portfolio routes and four selected projects.
- [x] Keep the three named N0ctane palettes with light/dark appearance.
- [x] Use the original centered "I [character] AM / N0ctane" home hero, not a redesigned two-column hero.
- [x] Use native Starlight-N0ct navigation; remove the custom navbar override.
- [x] Use a CSS `cursor: url()` SVG pack, never a cursor follower component or script.
- [x] Make the footer full viewport width.

## Implementation

- [x] Restore the original responsive hero measurement/layout logic.
- [x] Restore original GlitchText component and animation CSS.
- [x] Restore original animated canvas Hexagons component.
- [x] Preserve original 20px mouse parallax and character artwork.
- [x] Reuse original GlitchText for page-title heroes.
- [x] Move Home, About, Contact, and Projects index into Starlight content routes.
- [x] Remove custom navbar, search, theme-picker, and layout components; use native N0ct header.
- [x] Replace Dotify runtime with static CSS cursor artwork and MIT attribution.
- [x] Remove obsolete Vite/React entry points, Dotify runtime assets, and old cursor script.
- [x] Rebuild supporting page/card/footer styling and mobile layouts.
- [x] Preserve all project summaries and the real blog integration.

## Validation

- [x] Run dependency installation.
- [x] Run Biome lint.
- [x] Run Astro typecheck.
- [x] Run static production build.
- [x] Run Playwright for all routes, native header, palettes, cursor URLs, touch fallback, reduced motion, mobile menu, and footer width.
- [x] Open the review PR and report the exact CI result.


## Visual QA sprint

- [x] Recalculate hero title sizing after Circuit Forem and character artwork finish loading.
- [x] Disable mouse parallax when reduced motion is enabled.
- [x] Stop the static hex grid from running a continuous animation-frame loop.
- [x] Reduce long page-title sizing on narrow screens.
- [x] Add hero font/image readiness and reduced-motion regression tests.
- [x] Add idle-canvas animation-frame regression test.
- [x] Add full-route viewport checks at 320px, breakpoint edges, tablet, desktop, and wide desktop.
- [x] Run lint, typecheck, production build, and the expanded Playwright suite in CI (18 Playwright tests passed; 108 route/viewport combinations).
- [x] Merge after every required check passes.


## Portfolio experience pass

- [x] Remove the duplicate Starlight page-title hero from the homepage.
- [x] Add a three-lane clickable showcase between the original hero/intro and project grid.
- [x] Switch the city background between the existing dark and light artwork with the native appearance toggle.
- [x] Make Overdrive the default theme.
- [x] Normalize project, focus, and about card grid sizing.
- [x] Add a bounded loading screen and page/scroll entry transitions.
- [x] Add reduced-motion-safe reveals and subtle pointer spotlights.
- [x] Replace cursor artwork with filled dark/light SVG variants.
- [x] Style native dropdown options for the light appearance.
- [x] Reduce the final content-to-footer gap.
- [x] Run lint, typecheck, production build, and expanded Playwright tests in CI (22 passed, 0 failed; includes 108 route/viewport combinations).
- [x] Merge after the final PR head passes every required check.


## Brand and homepage composition refresh

- [x] Add visible purple/violet brand accents and make N0ctane more neon-forward.
- [x] Convert the three hero artwork assets to WebP during dev/build and update browser references.
- [x] Lock scroll at the top while the loader is active; wait for hero image decoding and fonts with a bounded safety limit.
- [x] Replace the hero's neutral dark wash with palette-tinted light/dark backdrops.
- [x] Remove excess main-frame top and footer gaps.
- [x] Smoothly interpolate card spotlight coordinates on pointer movement and leave.
- [x] Zoom the hero artwork enough to cover the full parallax travel.
- [x] Replace the old selected-work title block with a data-driven Activity preview and Blogs link.
- [x] Add public GitHub profile stats directly below Activity.
- [x] Move projects into a horizontal looping auto-scroll carousel with arrow controls.
- [x] Give each non-hero homepage section a 90svh minimum and distinct slanted surface treatment.
- [x] Validate lint, typecheck, production build, image conversion, and expanded Playwright coverage in CI (26 passed, 0 failed).
- [x] Merge after the latest PR head passes all required checks.
