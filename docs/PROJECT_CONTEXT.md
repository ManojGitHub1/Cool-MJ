# Cool-MJ — Project Context

> **Last Updated:** 2026-12-28 (Phase 2 — Simplification & Cleanup complete, awaiting review)  
> **Baseline Commit:** `f019dab1213a2c4923053499fb77338a4cb31b14` (archived at tag `legacy-v1`)  
> **Active Branch:** `develop`

## Overview

**Cool-MJ** is the personal portfolio website of **Manoj Jivanagi** (**Software Engineer I at Deloitte**), hosted on GitHub Pages at `https://manojgithub1.github.io/Cool-MJ/` from repository `https://github.com/ManojGitHub1/Cool-MJ`.

In **Phase 2**, the blog system, PWA installation/offline caching, excessive GA4 telemetry, and verified dead code were removed cleanly on `develop` while preserving the original homepage, artwork, light/dark themes, music player, contact form, and custom `404.html`. Content modernization and feature improvements begin in Phases 3–7.

## Technology Stack

- **Markup / Styling / Scripting:** Vanilla HTML5, CSS3 (CSS custom properties + `@import` via `css/shared.css`), ES6+ JavaScript (no framework, bundler, or `package.json`)
- **Hosting:** GitHub Pages (project subpath `/Cool-MJ/`)
- **Contact Form:** Formspree (`https://formspree.io/f/xkgqgwoj`)
- **Analytics:** Google Analytics 4 (`G-LR1FCJTJD0`)
- **External CDNs:**
  - AOS `2.3.1` (`unpkg.com`) — scroll animations
  - Boxicons `2.1.4` (`unpkg.com`) — icons
  - Google Fonts — `Merienda`, `Sacramento`, `Orbitron`, `Neonderthaw`, `Fira Code`
  - Flaticon (`cdn-icons-png.flaticon.com`) — homepage skill icons
  - Unsplash (`images.unsplash.com`) — legacy blog post thumbnails (to be removed in Phase 2)
  - `via.placeholder.com` — legacy project screenshots (to be replaced in Phase 4)
  - JioSaavn CDN (`aac.saavncdn.com`, `c.saavncdn.com`) — 9 audio streams & album art hotlinks (risk flagged for Phase 5 decision)

## Current Repository Structure (Post-Phase 2 on `develop`)

| Layer | Files |
|---|---|
| **HTML Pages (5)** | `index.html`, `pages/developer.html`, `pages/projects.html`, `pages/about.html`, `404.html` |
| **CSS (12)** | `css/shared.css`, `css/base/{reset,variables}.css`, `css/layout/{header,navigation,footer}.css`, `css/components/{theme-toggle,music-widget}.css`, `css/pages/{home,developer,projects,about}.css` |
| **JS (12)** | `service-worker.js` *(retirement kill-switch)*, `js/{script,pages,music,meta-manager}.js`, `js/core/theme-manager.js`, `js/config/{constants,meta-config}.js`, `js/utils/{dom,logger,validators}.js`, `js/analytics/project-tracker.js` |
| **SEO (2)** | `robots.txt`, `sitemap.xml` |
| **Images (7)** | `Cloud.png` (108.4 KB), `Mountain.webp` (110 KB), `Manoj.png` (56.3 KB, `711×1280`), `ShareCard.png` (460.6 KB, `1881×963`), `Shri_Krishna.jpeg` (27.7 KB, `640×800`), `Sky.png` (981 KB, README only), `favicon.ico` (0.3 KB) |
| **Historical Docs** | `README.md`, `TODO.md`, `DEVELOPMENT.md` *(updated with Phase 2 notice)*, `AUDIT-REPORT.md`, `CHANGELOG.md` *(new Unreleased section)*, `LICENSE` |
| **Project Docs** | `AGENTS.md`, `docs/{PROJECT_CONTEXT,ROADMAP,DECISIONS,HANDOFF}.md`, `docs/baseline-screenshots/`, `docs/phase2-screenshots/` |

## Current Features (Post-Phase 2)

1. **Homepage (`index.html`)** — Hero with floating clouds & mountain, profile section (`Shri_Krishna.jpeg`), passions/skills cards, Developer Zone CTA, Formspree contact form with inline validation + `_gotcha` honeypot, footer social links.
2. **Global Theme Toggle** — Light mode (`body.light-mode`) and Dark/Neon mode with `localStorage` persistence (`siteTheme`) and `prefers-color-scheme` support via `ThemeManager`.
3. **Global Music Widget** — Fixed bottom-left player with collapsed, expanded, and playlist views, waveform CSS animation, volume slider, and 1-hour `localStorage` state persistence (`musicPlayerState`).
4. **Developer Zone (`pages/developer.html`)** — Tech stack badges, 3 signature project cards, recognitions.
5. **Projects (`pages/projects.html`)** — 3 alternating project showcases with GitHub links, placeholder screenshots, and disabled Live Demo links.
6. **About Me (`pages/about.html`)** — Portrait (`Manoj.png`), bio, 3 philosophy cards.
7. **Service Worker Retirement Script (`service-worker.js`)** — Self-unregistering, `cool-mj-`-scoped cache-clearing kill-switch (no `fetch` handler, no forced reload). No normal SW registration or PWA manifest.
8. **Custom `404.html`** — Neon-styled error page (handles old blog URLs; hardcoded `/Cool-MJ/` links queued for Phase 3 fix).
9. **Simplified GA4** — Standard `gtag.js` (`G-LR1FCJTJD0`) page views plus active project link click tracking (`project_interaction` in `js/analytics/project-tracker.js`).

## Known Remaining Bugs & Deferred Issues (For Phases 3–5)

- Live `404` OG/Twitter/Schema image URLs: `share-card.png` (wrong case vs. `ShareCard.png`) and nonexistent `og-*.jpg`, `profile.jpg` in `js/config/meta-config.js`.
- `pages/about.html` SVG namespace typo (`http://www.w.org/2000/svg` → should be `w3.org`).
- `pages/about.html` and `pages/projects.html` preconnect typo (`https://fonts.gstatic` → missing `.com`).
- `js/core/theme-manager.js` defines `destroy()` twice, leaking the `matchMedia` listener; two `localStorage.getItem` calls lack `try/catch`.
- `js/script.js` permanently disables contact form inputs after success.
- `js/meta-manager.js` `setStructuredData()` removes only the first JSON-LD script, leaving duplicate `WebSite` schema on `index.html`.
- `robots.txt` blocks `/*.json$`.
- `404.html` hardcodes `/Cool-MJ/` paths (relative/environment-safe links queued for Phase 3).
- `index.html` GA4 snippet has `cookie_flags: 'SameSite=None;Secure'` while subpages omit it; review GA4 Enhanced Measurement & consent in Phase 3.
- Mobile fixed-widget overlap at `390×844` (`#themeToggle` overlaps `#music-widget`) — deferred to Phase 5.
- JioSaavn hotlinked copyrighted audio in `js/music.js` — deferred to Phase 5.
- `https://www.kaggle.com/manojjivanagi` (`404` on HEAD) and `https://medium.com/@manojjivanagi` (`403` on HEAD) — verify manually before Phase 4.
- Outdated `© 2025` copyright notices and pre-Deloitte role titles — deferred to Phase 4.

## Historical Documentation Note

`AUDIT-REPORT.md`, `TODO.md`, `DEVELOPMENT.md`, and `CHANGELOG.md` are **preserved as historical records** from November 2025. Several statements in those docs are outdated relative to the actual codebase (e.g., they reference deleted `js/utils/storage.js`, `js/utils/analytics.js`, and missing `GA4-IMPLEMENTATION-GUIDE.md`, and `AUDIT-REPORT.md` lists SW `v1.0.7` and `Sky.png` as ~50 KB when actual values are `v1.0.12` and `981 KB`). Refer to `docs/` for current truth.
