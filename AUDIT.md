# Full-site audit and remediation log

**Audit date:** 2026-12-26  
**Target:** https://n0ctanedev.github.io/  
**Source:** `n0ctanedev/n0ctanedev.github.io`

## Scope

Reviewed the Astro and Starlight configuration, React components, Astro components and scripts, Markdown/MDX routes, shared CSS, asset conversion/pruning scripts, GitHub Actions workflow, existing Playwright suite, and the generated GitHub Pages artifact. The deployed artifact was also inspected for generated routes, local assets, page metadata, duplicate IDs, heading semantics, and same-page fragment targets.

## Defects corrected in this branch

| Area | Finding | Remediation |
|---|---|---|
| Progressive enhancement | The full-screen loader remained visible with JavaScript disabled, and the React hero hid its title until hydration. | Added a no-script loader escape and an SSR-visible, responsive hero title. |
| Document semantics | The homepage had no level-one heading. | Promoted the visible N0ctane wordmark to the homepage H1. |
| Navigation | Starlight's top/skip links pointed to `#_top`, which did not exist on the homepage. | Added the target to the hero container and a regression test for fragment links. |
| Missing routes | Starlight's 404 injection was disabled, and the deployed artifact contained no `404.html`. | Re-enabled the built-in route and added a branded `404.mdx` page. |
| Loader deadline | The fallback timeout was restarted inside the completion function and could extend the nominal nine-second bound to nearly eighteen seconds. | Made the safety timeout use one absolute deadline measured from loader start. |
| Browser history | The loader forced `history.scrollRestoration = "manual"` and never restored the prior value. | Restore the original setting after the loader releases the page. |
| Carousel interaction | Pointer-leave could resume autoplay while keyboard focus remained in the carousel; the external controls were outside the old focus boundary. | Track hover, focus, and manual navigation independently across the whole featured-work section. |
| Activity chronology | Blog previews were sorted by slug rather than publication date. | Sort by the blog schema's `date` field, with title as a deterministic tie-breaker. |
| Accessibility | The decorative canvas was exposed to assistive technology, and the arrow controls lacked a named group role. | Mark the canvas decorative and label the controls group and scrollable region. |
| Theme consistency | The hero's optional hex overlay applied a hard-coded black vignette over both dark and light art. | Removed that fixed dark overlay from the portfolio hero; the theme-aware hero layers remain. |
| Light-theme contrast | Soft and N0ctane light palettes used accent/muted tokens below WCAG AA contrast on the main and elevated surfaces. | Darkened the light-mode accent, secondary, warm, and muted text tokens while preserving the palette hue; added per-palette contrast regression checks against all three site surfaces. |
| External dependency | The GitHub stats image had no graceful failure state. | Hide a failed image and expose a concise profile-link fallback. |
| CI isolation | Every branch shared one Actions concurrency group, so a PR run could cancel a production deployment. | Scope concurrency to the Git ref. |
| CI permissions | Pages deployment permissions were granted to the entire validation workflow. | Keep validation read-only and grant Pages/id-token permissions only to the deployment job. |
| Actions runtime | The workflow used checkout/setup-node v4, which emitted Node 20 deprecation warnings on the current runner runtime. | Upgrade both actions to their current Node 24-compatible major releases. |
| Documentation | The design guide still described a three-lane home showcase that no longer exists. | Align the homepage architecture description with the live carousel/activity composition. |
| Social previews | Generated pages had title/description metadata but no Open Graph or Twitter image URL. | Add global share-preview image and alternative text using the site's existing hero artwork; verify the asset resolves. |

## Regression coverage added

- JavaScript-disabled rendering (loader hidden, homepage H1 and introduction visible).
- Homepage H1 and top-anchor presence.
- Exactly one page-level H1 on each of the nine content routes, with no images missing an `alt` attribute and no unnamed links.
- Restoration of a pre-existing manual scroll-restoration preference, not just the browser default.
- Branded 404 response and working return-home link.
- Same-origin navigation destinations across all defined routes.
- Carousel remains paused while keyboard focus is in its external controls.
- Graceful fallback when the GitHub stats provider fails.
- Loader's fixed deadline with a deliberately stalled hero image.
- Scroll-restoration setting is returned to its previous value.
- Accent, secondary, warm, and muted text tokens meet the 4.5:1 WCAG AA threshold on background, surface, and raised surface for all three light palettes.

The existing route/viewport checks remain in place: nine portfolio routes across twelve widths from 320px through 1920px, including heading bounds, document overflow, navigation bounds, and full-bleed footer edges.

## Baseline evidence

The current `main` deployment artifact inspected for this audit was produced from commit `b58d34503735aed310b7f579e510b478fb37cb44`. Its latest CI run (`51859181065`) completed successfully, including lint, Astro type checking, static build, Chromium Playwright tests, and GitHub Pages deployment. That baseline suite reported 26 passing tests. The artifact contained nine HTML routes, but no `404.html`; the homepage had no H1 and the top fragment target was missing.

The checks above describe the baseline only. The new branch's added regressions must pass in its own CI run before this remediation can be considered validated.

## Remaining risks / limits

1. **Dependency reproducibility:** the repository has no committed `package-lock.json`, while CI runs `npm install` against caret-ranged dependencies. A clean build can therefore resolve different dependency versions over time. Generate and commit a lockfile from the project's supported dependency environment, then use `npm ci`.
2. **Visual regression depth:** Playwright currently runs Chromium and checks responsive geometry and selected interaction states, not pixel-diff snapshots or a full Safari/Firefox matrix. The build artifact and CSS were inspected, but cross-browser rendering and color judgement still need human review on real browsers/displays.
3. **Third-party stats:** the remote GitHub stats image remains an external service and can be rate-limited or unavailable; this branch adds a failure state, not a self-hosted data source.

No claim of exhaustive browser/device coverage is made. The new CI run is the gate for merging the verified fixes.
