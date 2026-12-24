# N0ctane Portfolio

Portfolio-first personal site for N0ctane, built with Astro, Starlight, and Starlight-N0ct.

## Routes

- `/` — original N0ctane hero and selected work
- `/about/` — short bio
- `/projects/` — selected work
- `/projects/<project>/` — concise project summaries
- `/blog/` — blog
- `/contact/` — public contact routes

## Stack

- Astro static output and native Starlight-N0ct navigation
- Starlight-N0ct themes, components, search, and Markdown rendering
- Three palettes: Soft, N0ctane, and Overdrive, each with light/dark modes
- Original responsive React hero: measured type layout, canvas hex grid, mouse parallax, and original GlitchText animation
- Locally vendored Pixelarticons SVG cursor artwork, applied with CSS `cursor: url()` declarations (no follower component or cursor JavaScript)
- Codeblocks and Mermaid enabled; Quiz, KaTeX, PWA/notifications, basePath, and versioning disabled
- Full-bleed Starlight footer

## Development

Requires Node.js 22.22 or newer.

```sh
npm install
npm run dev
```

Checks and production build:

```sh
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

See [AGENTS.md](./AGENTS.md), [DESIGN.md](./DESIGN.md), and [TODO.md](./TODO.md) for project rules, visual direction, and implementation checks.
