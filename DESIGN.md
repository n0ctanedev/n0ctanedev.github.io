# Portfolio design system

## Direction

A polished developer portfolio with an editorial, technical, cyber-inspired character. It must feel like a personal portfolio rather than a documentation portal. Use Starlight-N0ct's native header, theme controls, search, share integration, footer slot, and semantic theme system.

## Information architecture

- `/`: landing page with the original centered "I [character] AM / N0ctane" hero, builder introduction, looping featured-project carousel, published-activity preview with public GitHub stats, and contact CTA.
- `/about/`: concise biography and public profile links.
- `/projects/`: selected work index.
- `/projects/starlight-n0ct/`, `/projects/n0metry/`, `/projects/memory-n0tes/`, `/projects/n0ctos/`: one concise summary page per selected project.
- `/blog/`: blog listing and individual posts.
- `/contact/`: minimal public contact routes.

## Shared components

- Native Starlight-N0ct header; do not override it with a custom site navbar.
- `PortfolioHero`: source-preserved original hero component with its exact layout-measurement logic, original glitch/flicker, pointer parallax, and animated canvas hex field. Its city artwork switches between the paired dark and light backgrounds.
- `GlitchText`: source-preserved reusable original text effect, reused for the landing hero and every page title.
- `PageHero`: shared Starlight page-heading wrapper around the original GlitchText.
- `SiteFooter`: full-viewport-width footer; inner content aligns to the page grid.

## Palette system

Palettes are derived from the N0ctane character artwork: teal/cyan, vivid violet/purple, deep navy, and a restrained warm accent. Purple must be visibly present in the brand language. Every palette defines its own light and dark colors.

- **Soft**: muted, low-stimulation, Catppuccin-adjacent feel; softer surfaces and restrained accents.
- **N0ctane**: bright, neon-forward brand palette with electric teal, saturated ultraviolet, and pink-violet edge lighting; it should visibly pop without becoming as aggressive as Overdrive.
- **Overdrive**: high-saturation neon teal/violet with stronger accent contrast and selective glow. This is the default palette.

Palette and appearance mode are independent. Persist the pair through Starlight-N0ct's theme preference contract: `data-theme`, `data-n0ct-theme`, and `data-n0ct-code-theme`.

## Cursor

Use locally vendored Pixelarticons SVG artwork through CSS `cursor: url()` rules for default, pointer/hand, text, and move states. Include the source license and attribution. Never create a DOM follower or a script that tracks pointer position. Keep native fallbacks for coarse/touch input and unsupported cursor states.

## Visual language

- Keep the original hero's exact original layout and image placement; do not substitute a two-column hero.
- Preserve `N0ctane-sitting.png`, `hero-dark.png`, and the Circuit Forem font.
- Use a restrained surface/border system, careful spacing, clear type hierarchy, and generous whitespace.
- Cards should have strong hierarchy and subtle depth, not excessive glow.
- Keep layouts responsive from narrow mobile screens through wide desktop screens.
- The site footer spans the viewport edge-to-edge.

## Motion and input

- Preserve original glitch animation, neon flicker, and mouse parallax in the default experience.
- Honor `prefers-reduced-motion` without hiding or shifting the content; JavaScript-disabled pages must remain fully visible.
- Cursor artwork is static CSS imagery; no cursor-following animation.
- Preserve normal native behavior on touch/coarse-pointer devices.

## Content rules

- About content stays minimal and draws only from public profile information and verified project context.
- Project entries use the selected repository README or official project site. Include status and links; do not imply unfinished work is complete.
- Blog has no seeded or fabricated posts.
- Contact links must point to real public destinations. Do not invent an email address or social account.


## Homepage experience

The homepage keeps the original character/title composition as its visual anchor and provides the page-level H1. The shared Starlight page title must not appear above it. The first content section introduces the builder; section two is a horizontal looping project carousel with manual arrow controls; section three previews real published blog posts, links to the blog index, and displays public GitHub stats beneath it; the final section is a contact CTA. The homepage top anchor must resolve for skip navigation. All card collections use consistent tracks and equal sizing.

A short branded loader covers the initial asset/font hand-off and is bounded by a fallback. Interior pages use compact footer spacing; short pages must not be stretched by large viewport-based minimum heights.


## Homepage composition

- The hero uses WebP city/character assets, a parallax-safe image scale, and a palette-tinted translucent backdrop between artwork, hex field, and title.
- Every non-hero homepage section targets 90svh minimum height, with alternating background planes and diagonal clip-path transitions.
- N0ctane's teal/violet identity must be visible in both the header/theme tokens and hero glow.
- The loader locks scrolling at the top until hero image decoding and font readiness complete; a safety timeout prevents permanent blocking.
- The featured project carousel auto-scrolls continuously, loops without a dead end, pauses on hover/focus, and exposes previous/next controls. Reduced-motion disables autoplay.
- The Activity preview reads only real published blog collection entries. Empty blog state is an honest, useful empty state, never seeded content.
- GitHub stats are sourced from the public `n0ctanedev` profile and remain a link to the canonical profile.
- PNG masters are retained only as conversion inputs; browser-facing assets are generated as WebP before dev/build.
