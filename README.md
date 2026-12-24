# N0ctane Portfolio

Personal portfolio for N0ctane, built with Astro, Astro Starlight, and Starlight-N0ct.

## Routes

- `/` — portfolio home
- `/about/` — short bio
- `/projects/` — selected work
- `/projects/<project>/` — individual project summaries
- `/blog/` — blog
- `/contact/` — public contact routes

## Stack

- Astro static output
- Astro Starlight with Starlight-N0ct design tokens, components, and search
- Soft, N0ctane, and Overdrive theme palettes with separate light/dark modes
- Reusable Astro/CSS GlitchText component
- Locally vendored, MIT-licensed Dotify cursor pack
- GitHub Pages deployment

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

See [AGENTS.md](./AGENTS.md), [DESIGN.md](./DESIGN.md), and [TODO.md](./TODO.md) for project-specific rules, design direction, and migration checks.
