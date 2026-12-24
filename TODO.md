# Portfolio migration checklist

## Phase 1 — approved scope

- [x] Confirm portfolio routes and global navigation.
- [x] Confirm project selection and ordering.
- [x] Confirm adaptive hero art and palette direction.
- [x] Confirm shared GlitchText hero requirement.
- [x] Confirm replacement of legacy project guidance.

## Phase 2 — framework and foundation

- [x] Replace the Vite entry point with Astro + Starlight-N0ct.
- [x] Configure root-domain static output and GitHub Pages deployment.
- [x] Add the new content collections and project routes.
- [x] Add shared portfolio layout, header, footer, search, share, and theme controls.
- [x] Replace the legacy repository guidance with this guide and DESIGN.md.

## Phase 3 — portfolio experience

- [x] Build the responsive home hero with adaptive background art and custom hexagon field.
- [x] Extract GlitchText as a reusable component and use it on every page hero.
- [x] Build About/Bio and Contact pages using only verified public details.
- [x] Build project index and four project summary pages from their source READMEs.
- [x] Enable the Blog integration without fabricated posts.
- [x] Add Dotify locally with theme-token CSS overrides and reduced-motion/touch fallbacks.
- [ ] Remove unused NeonBlade UI code and the red debug outline.

## Phase 4 — validation

- [ ] Run lint and typecheck.
- [ ] Run the static production build.
- [ ] Run browser smoke tests on Home, About, Projects, Blog, and Contact.
- [ ] Verify all three palettes in light and dark modes.
- [ ] Verify keyboard navigation, reduced motion, and native cursor fallbacks.
- [ ] Confirm GitHub Pages workflow and deployment artifact.
- [ ] Open a pull request with an accurate implementation and validation summary.
