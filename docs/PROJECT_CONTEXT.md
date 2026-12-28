# Cool-MJ — Project Context

> **Last Updated:** 2026-12-28 (Phase 1 — Preservation & Engineering Foundation)  
> **Baseline Commit:** `f019dab1213a2c4923053499fb77338a4cb31b14` (archived at tag `legacy-v1`)  
> **Active Branch:** `develop`

## Overview

**Cool-MJ** is the personal portfolio website of **Manoj Jivanagi** (**Software Engineer I at Deloitte**), hosted on GitHub Pages at `https://manojgithub1.github.io/Cool-MJ/` from repository `https://github.com/ManojGitHub1/Cool-MJ`.

The current codebase on `develop` is still the **unmodified v1 baseline** (`legacy-v1`) — Phase 1 establishes Git preservation, visual baselines, shared documentation, and the Phase 2 cleanup inventory before any application code changes begin.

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

## Current Repository Structure (Baseline `legacy-v1`)

| Layer | Files |
|---|---|
| **HTML Pages (7)** | `index.html`, `pages/developer.html`, `pages/projects.html`, `pages/about.html`, `pages/blog.html`, `404.html`, `offline.html` |
| **CSS (13)** | `css/shared.css`, `css/base/{reset,variables}.css`, `css/layout/{header,navigation,footer}.css`, `css/components/{theme-toggle,music-widget}.css`, `css/pages/{home,developer,projects,about,blog}.css` |
| **JS (16)** | `service-worker.js`, `js/{script,pages,music,blog-init,blog-renderer,meta-manager}.js`, `js/core/theme-manager.js`, `js/config/{constants,meta-config}.js`, `js/utils/{dom,logger,validators}.js`, `js/analytics/{error-tracker,project-tracker,scroll-tracker}.js` |
| **Data / SEO / PWA** | `blog-posts.json`, `manifest.json`, `robots.txt`, `sitemap.xml` |
| **Images (7)** | `Cloud.png` (108.4 KB), `Mountain.webp` (110 KB), `Manoj.png` (56.3 KB, `711×1280`), `ShareCard.png` (460.6 KB, `1881×963`), `Shri_Krishna.jpeg` (27.7 KB, `640×800`), `Sky.png` (981 KB, README only), `favicon.ico` (0.3 KB) |
| **Historical Docs** | `README.md`, `TODO.md`, `DEVELOPMENT.md`, `AUDIT-REPORT.md`, `CHANGELOG.md`, `LICENSE` |
| **Phase 1 Docs** | `AGENTS.md`, `docs/{PROJECT_CONTEXT,ROADMAP,DECISIONS,HANDOFF}.md`, `docs/baseline-screenshots/` |

## Current Features (Unmodified Baseline)

1. **Homepage (`index.html`)** — Hero with floating clouds & mountain, profile section, passions/skills cards, Developer Zone CTA, Formspree contact form with inline validation + `_gotcha` honeypot, footer social links.
2. **Global Theme Toggle** — Light mode (`body.light-mode`) and Dark/Neon mode with `localStorage` persistence (`siteTheme`) and `prefers-color-scheme` support via `ThemeManager`.
3. **Global Music Widget** — Fixed bottom-left player with collapsed, expanded, and playlist views, waveform CSS animation, volume slider, and 1-hour `localStorage` state persistence (`musicPlayerState`).
4. **Developer Zone (`pages/developer.html`)** — Tech stack badges, 3 signature project cards, recognitions.
5. **Projects (`pages/projects.html`)** — 3 alternating project showcases with GitHub links, placeholder screenshots, and disabled Live Demo links.
6. **About Me (`pages/about.html`)** — Portrait (`Manoj.png`), bio, 3 philosophy cards.
7. **Legacy Blog (`pages/blog.html`, scheduled for Phase 2 removal)** — JSON-driven 3-post listing, search, `Ctrl+K`, single post view, reading progress bar, local-only likes, dead Share button.
8. **Legacy PWA (scheduled for Phase 2 retirement)** — `manifest.json`, `service-worker.js` (`cool-mj-v1.0.12`), `offline.html`, homepage-only registration.
9. **Custom `404.html`** — Neon-styled error page (hardcoded `/Cool-MJ/` links, missing `gtag.js`).
10. **GA4 & Trackers** — Basic `gtag.js` plus scroll-depth, error, form-funnel, music-interaction, blog, and project trackers (to be simplified in Phase 2).

## Known Baseline Bugs & Issues (Inherited from Phase 0)

- Dead `#share-post-btn` button in blog single post view (removed in v1.0.11 without removing markup).
- Live `404` OG/Twitter/Schema image URLs: `share-card.png` (wrong case vs. `ShareCard.png`) and nonexistent `og-*.jpg`, `profile.jpg`, `logo.png` in `js/config/meta-config.js`.
- `pages/about.html:121` SVG namespace typo (`http://www.w.org/2000/svg` → should be `w3.org`).
- `pages/about.html:52`, `pages/blog.html:43`, `pages/projects.html:47` preconnect typo (`https://fonts.gstatic` → missing `.com`).
- `js/core/theme-manager.js` defines `destroy()` twice (lines 67–76 overwritten by 188–193), leaking the `matchMedia` listener; two `localStorage.getItem` calls lack `try/catch`.
- `js/script.js` fires premature/duplicate `form_submit` events and permanently disables form inputs after success.
- `js/meta-manager.js` `setStructuredData()` removes only the first JSON-LD script, leaving duplicate `WebSite` schema on `index.html`.
- `sitemap.xml` lists 3 outdated 2024 blog slugs; `robots.txt` blocks `/*.json$`.
- `404.html` hardcodes `/Cool-MJ/` paths and references `gtag` without loading `gtag.js`.
- `pages/about.html` omits `?v=1.0.12` on `scroll-tracker.js` and `error-tracker.js`.
- `https://www.kaggle.com/manojjivanagi` returned `404` on `HEAD`; `https://medium.com/@manojjivanagi` returned `403` on `HEAD` (verify both manually in a normal browser).
- Outdated `© 2025` copyright notices and pre-Deloitte role titles.

## Historical Documentation Note

`AUDIT-REPORT.md`, `TODO.md`, `DEVELOPMENT.md`, and `CHANGELOG.md` are **preserved as historical records** from November 2025. Several statements in those docs are outdated relative to the actual codebase (e.g., they reference deleted `js/utils/storage.js`, `js/utils/analytics.js`, and missing `GA4-IMPLEMENTATION-GUIDE.md`, and `AUDIT-REPORT.md` lists SW `v1.0.7` and `Sky.png` as ~50 KB when actual values are `v1.0.12` and `981 KB`). Refer to `docs/` for current truth.
