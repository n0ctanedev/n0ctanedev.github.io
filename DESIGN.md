# Portfolio design system

## Direction

A personal developer portfolio with an editorial, technical, cyber-inspired character. It must read as a polished portfolio rather than a documentation portal. Use Starlight-N0ct for the visual/token system, search, Markdown content, code frames, and Mermaid rendering where relevant; do not expose a documentation-style sidebar as the primary navigation.

## Information architecture

- `/`: landing page and introduction.
- `/about/`: concise biography and public profile links.
- `/projects/`: selected work index.
- `/projects/starlight-n0ct/`, `/projects/n0metry/`, `/projects/memory-n0tes/`, `/projects/n0ctos/`: one concise summary page per selected project.
- `/blog/`: blog listing and individual posts.
- `/contact/`: minimal contact and public profile links.

Global navigation: Home, About, Projects, Blog, Contact. Search, appearance/theme controls, and Share sit together at the right.

## Shared components

- `GlitchText`: framework-light, reusable text effect with active and hover modes, configurable channel colors, intensity, and speed.
- `PageHero`: shared page introduction. Use it on the landing page, About, Projects, Blog, Contact, and project detail pages.
- `SiteHeader`: one responsive global header shared by Astro and Starlight routes.
- `ThemeControls`: palette selector plus independent light/dark toggle.
- `ShareButton`: Web Share API with clipboard fallback.
- `SiteFooter`: consistent footer and profile link.

## Palette system

Palettes are derived from the supplied N0ctane character artwork: teal/cyan, violet, deep navy, and a restrained warm accent. Every palette defines its own light and dark colors.

- **Soft**: muted, low-stimulation, Catppuccin-adjacent feel; softer surfaces and restrained accents. Maintain readable text contrast.
- **N0ctane**: balanced brand palette; teal and violet are visible but not constantly glowing.
- **Overdrive**: high-saturation neon teal/violet with stronger accent contrast and selective glow.

Palette and appearance mode are independent. Persist the pair using the Starlight-N0ct theme preference contract: `data-theme`, `data-n0ct-theme`, and `data-n0ct-code-theme`.

## Visual language

- Use the supplied `hero-dark.png` and `hero-light.png` as mode-specific hero backdrops.
- Keep `N0ctane-sitting.png` and the Circuit Forem font.
- Build the hexagon field locally; do not import NeonBlade's Hexagons component.
- Cards use layered surfaces, thin tokenized borders, and restrained accent details.
- Use generous whitespace, clear hierarchy, and readable line lengths.
- Keep layouts responsive from narrow mobile screens through wide desktop screens.

## Motion and input

- Use the glitch effect sparingly: subtle by default on page heroes, more expressive only when requested by a component prop or the active Overdrive palette.
- Do not use continuous flicker as a default.
- Respect reduced-motion preferences and keep all content legible when animation is disabled.
- Dotify cursor visuals are locally vendored and recolored through CSS variables. Preserve the native cursor on touch/coarse-pointer devices and reduced-motion settings.

## Content rules

- About content should stay minimal and draw only from public profile information and verified project context.
- Project entries use the selected repository README or official project site. Include status and links; do not imply unfinished work is complete.
- Blog has no seeded or fabricated posts. It should be ready for real posts.
- Contact links must point to real public destinations. Do not invent an email address or social account.
