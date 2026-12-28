# Cool-MJ — Project Context

> **Last Updated:** 2026-12-28 (Phase 3 — Core Functionality Improvements complete, awaiting review)  
> **Baseline Commit:** `f019dab1213a2c4923053499fb77338a4cb31b14` (archived at tag `legacy-v1`)  
> **Active Branch:** `develop`

## Overview

**Cool-MJ** is the personal portfolio website of **Manoj Jivanagi** (**Software Engineer I at Deloitte**), hosted on GitHub Pages at `https://manojgithub1.github.io/Cool-MJ/` from repository `https://github.com/ManojGitHub1/Cool-MJ`.

In **Phase 3**, previously committed screenshot artifacts were removed from the tracked working tree (preserved externally), `ThemeManager` and the contact form were hardened, redundant runtime SEO modules were replaced with clean static HTML metadata, HTML/404 deployment path bugs were fixed, GA4 was placed behind a Basic Consent Mode gate (default disabled, no UI rendered yet pending approval), and baseline accessibility fixes were applied without redesigning any page.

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

## Current Repository Structure (Post-Phase 3 on `develop`)

| Layer | Files |
|---|---|
| **HTML Pages (5)** | `index.html`, `pages/developer.html`, `pages/projects.html`, `pages/about.html`, `404.html` |
| **CSS (12)** | `css/shared.css`, `css/base/{reset,variables}.css`, `css/layout/{header,navigation,footer}.css`, `css/components/{theme-toggle,music-widget}.css`, `css/pages/{home,developer,projects,about}.css` |
| **JS (11)** | `service-worker.js` *(retirement kill-switch)*, `js/{script,pages,music}.js`, `js/core/theme-manager.js`, `js/config/constants.js`, `js/utils/{dom,logger,validators}.js`, `js/analytics/{analytics-consent,project-tracker}.js` |
| **SEO / Config** | `robots.txt` *(project-subpath note)*, `sitemap.xml` *(4 canonical URLs)*, `.gitignore` |
| **Images (7)** | `Cloud.png`, `Mountain.webp`, `Manoj.png` (`711×1280`), `ShareCard.png` (`1881×963`), `Shri_Krishna.jpeg` (`640×800`), `Sky.png` (`981 KB`, README only), `favicon.ico` |
| **Historical Docs** | `README.md`, `TODO.md`, `DEVELOPMENT.md` *(Phase 2 notice)*, `AUDIT-REPORT.md`, `CHANGELOG.md` *(Unreleased section)*, `LICENSE` |
| **Project Docs** | `AGENTS.md`, `docs/{PROJECT_CONTEXT,ROADMAP,DECISIONS,HANDOFF}.md` *(no generated artifacts stored in repo)* |

## Current Features (Post-Phase 3)

1. **Homepage (`index.html`)** — Preserved original hero, clouds, mountain, profile (`Shri_Krishna.jpeg`), passions/skills, Developer Zone CTA, hardened Formspree contact form (`novalidate`, accessible inline errors, duplicate-submit guard, timeout, recovery, repeat submit), footer social links.
2. **Global Theme Toggle** — Hardened `ThemeManager` (`siteTheme`, `'light'`/`'neon'`, strict validation, `try/catch` storage guards, single `destroy()`, duplicate-listener guard, independent of AOS CDN).
3. **Global Music Widget** — Preserved baseline player (refinement & mobile overlap fix scheduled for Phase 5).
4. **Developer Zone, Projects & About** — Preserved layouts with static SEO metadata, `aria-current="page"`, semantic disabled Live Demo `<button>` controls, keyboard `:focus-visible`, and `prefers-reduced-motion`.
5. **Service Worker Retirement Script (`service-worker.js`)** — Self-unregistering, `cool-mj-`-scoped cache-clearing kill-switch (no `fetch` handler, no forced reload).
6. **Custom `404.html`** — `noindex, nofollow`, environment-aware paths working from both root and `/Cool-MJ/` (shallow and deep URLs), no inline `onclick`, reduced-motion support.
7. **Consent-Gated GA4 (`js/analytics/analytics-consent.js`)** — Basic Consent Mode; default **disabled** (zero GA4 requests or tracking events until explicit consent is granted). No visible banner rendered yet pending owner approval.

## Known Remaining Items (For Phases 4–5)

- **Consent UI:** Wire approved lightweight banner & withdrawal control to `window.coolMjAnalytics` once design is approved.
- **GA4 & Formspree Dashboards:** Product owner manual configuration items documented in `docs/HANDOFF.md`.
- **Phase 4 (Content):** Update role to **Software Engineer I at Deloitte**, bio, skills, achievements, résumé, real project screenshots, meaningful demo actions, `© 2026`, verify Kaggle (`404` on HEAD) and Medium (`403` on HEAD).
- **Phase 5 (Music Player):** Waveform refinement, dark visualization, seek bar, volume UX, keyboard a11y, mobile overlap fix (`#themeToggle` vs `#music-widget` at `390×844`), audio-source licensing resolution (JioSaavn hotlinks).
- **Robots.txt limitation:** GitHub Pages serves `/Cool-MJ/robots.txt`, which crawlers ignore in favor of root `https://manojgithub1.github.io/robots.txt`.

## Historical Documentation Note

`AUDIT-REPORT.md`, `TODO.md`, `DEVELOPMENT.md`, and `CHANGELOG.md` are **preserved as historical records** from November 2025. Several statements in those docs are outdated relative to the actual codebase (e.g., they reference deleted `js/utils/storage.js`, `js/utils/analytics.js`, and missing `GA4-IMPLEMENTATION-GUIDE.md`, and `AUDIT-REPORT.md` lists SW `v1.0.7` and `Sky.png` as ~50 KB when actual values are `v1.0.12` and `981 KB`). Refer to `docs/` for current truth.
