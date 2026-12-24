# Portfolio repository guide

This repository is the personal portfolio for N0ctane. It is a portfolio first; Starlight-N0ct provides the content foundation and design system, not a documentation-portal identity.

## Project shape

- Runtime: Astro + native Starlight-N0ct, with React islands only for the original animated hero/GlitchText/hex canvas.
- Canonical site: https://n0ctanedev.github.io/
- Routes: `/`, `/about/`, `/projects/`, `/blog/`, and `/contact/`.
- Project details live under `/projects/<slug>/` and are concise portfolio summaries, not technical documentation.
- Keep the native Starlight-N0ct header. Do not introduce a custom replacement navbar.
- Use shared `GlitchText` / `PageHero` treatment for Starlight page heroes.
- Preserve the original `PortfolioHero` component's measured type layout, cyan neon-flicker glitch animation, mouse parallax, and animated canvas hex grid. Do not recreate it as a lookalike.

## Contribution rules

1. Make changes on a feature branch and open a pull request. Do not push directly to `main`.
2. Keep project descriptions factual. Use the linked repository README or official project site as the source of truth. State project maturity honestly.
3. Keep shared UI reusable. Avoid page-specific copies of the footer, page hero, or theme treatment.
4. Use semantic Starlight-N0ct theme tokens for supporting UI. Do not hardcode palette colors in individual components when a token exists.
5. Support all named palettes and both light/dark appearance modes.
6. Cursor artwork must be static files applied through CSS `cursor: url()`. Do not add a cursor follower, cursor component, pointer-tracking JavaScript, or cursor animation. Keep native fallbacks for coarse/touch pointers and unsupported cursor states.
7. Respect `prefers-reduced-motion`; do not change the default original glitch/parallax behavior.
8. Preserve the Circuit Forem font and original hero artwork. Do not reintroduce NeonBlade UI components.
9. The footer must span the full viewport width, with its content aligned to the site's main grid.
10. Keep all generated output static and deployable at the GitHub Pages domain root.
11. Do not add fake project entries, fabricated blog posts, dummy links, or placeholder cards.
12. Keep third-party cursor artwork's original license and attribution with the vendored assets.
13. Complete the pull-request lifecycle by default: monitor the PR through CI, fix failing checks, and merge it into its target branch once the latest head has all required checks passing and GitHub reports it as mergeable. Do not leave a completed PR open. Never merge while required checks are pending or failing. Leave a PR open only when the user explicitly requests it or a repository policy/permission prevents merging; report the blocker clearly.
14. Treat visual QA as a route-and-viewport matrix, not a single desktop screenshot. Cover narrow phones, breakpoint edges, tablets, standard desktop, and wide desktop; verify page-title text, navigation, cards, and the full-bleed footer stay inside the viewport.
15. Wait for custom fonts and image assets before asserting measured layouts. Keep regression checks for the original hero, reduced-motion behavior, and static canvas performance.

## Checks

Run the checks available in the project before requesting review:

- `npm install`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Playwright smoke tests for the main routes, native header, hero, palettes, reduced motion, cursor fallbacks, and responsive layout.
- Visual regression coverage for all portfolio routes at critical viewport widths (320px through 1920px), including heading bounds, document overflow, and full-width footer edges.
- Hero asset/font measurement readiness, reduced-motion parallax, and no idle animation loop for the static hex grid.

The pull request must state which checks actually ran and disclose any checks that could not be run.
