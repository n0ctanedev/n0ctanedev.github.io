# Portfolio visual-fidelity pass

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
