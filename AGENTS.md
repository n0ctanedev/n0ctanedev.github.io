# Portfolio repository guide

This repository is the personal portfolio for N0ctane. It is a portfolio first; Starlight-N0ct is the content and presentation foundation, not the site's identity.

## Project shape

- Runtime: Astro static output with Astro Starlight and Starlight-N0ct.
- Canonical site: https://n0ctanedev.github.io/
- Public routes: `/`, `/about/`, `/projects/`, `/blog/`, and `/contact/`.
- Project details live under `/projects/<slug>/` and are concise portfolio summaries, not technical documentation.
- Use the shared `GlitchText` and `PageHero` components for page-level headings.
- The shared site header, theme controls, search, share action, and footer must work on both Astro pages and Starlight pages.

## Contribution rules

1. Make changes on a feature branch and open a pull request. Do not push directly to `main`.
2. Keep project descriptions factual. Use the linked repository README or official project site as the source of truth. State project maturity honestly; do not present planned work as shipped.
3. Keep shared UI reusable. Avoid page-specific copies of the navbar, theme controls, hero, or footer.
4. Use the semantic theme tokens. Do not hardcode theme colors in individual components when a token exists.
5. Support both light and dark appearance and every named palette. Keep text contrast readable in the Soft palette.
6. Respect `prefers-reduced-motion`. The custom cursor is an enhancement only: retain native cursors on touch/coarse-pointer devices and when motion is reduced.
7. Preserve the Circuit Forem display font and supplied hero artwork. Do not reintroduce NeonBlade UI components.
8. Keep all generated output static and deployable at the GitHub Pages domain root.
9. Do not add fake project entries, fake blog posts, dummy links, or placeholder cards.
10. Remove debug styles and temporary visual instrumentation before a pull request is ready.

## Checks

Run the checks available in the project before requesting review:

- `npm install`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Playwright smoke tests for the primary routes and responsive navigation.

The pull request must state which checks actually ran and disclose any checks that could not be run locally.
