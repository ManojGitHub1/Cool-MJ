# Cool-MJ - Project Context

> **Last Updated:** 2026-12-31 (Cool-MJ `v2.0.0` deployed & tagged on `master` at `e13044e`; `v2.0.1` discoverability & UI polish release candidate prepared on `develop` - not yet pushed, merged, tagged, or deployed)  
> **Baseline Commit:** `f019dab1213a2c4923053499fb77338a4cb31b14` (archived at tag `legacy-v1`)  
> **Production Branch:** `master` (`e13044ec0103a705016a0020907c504e57493b13`, tag `v2.0.0`)  
> **Active Branch:** `develop` (cleaned base commit `18d7bac`, backup branch `backup/develop-pre-cleanup` at `9a6f910`)  
> **External Baseline Archive (Last Verified 2026-12-30):** `C:\Users\MANOJ\Cool-MJ-Baseline-Archive\baseline-screenshots` (30 files, 7,014,260 bytes, 0 SHA-256 mismatches) *(directory not found at this path on 2026-12-31)*  
> **Pre-Cleanup Git Bundle (Last Verified 2026-12-30):** `C:\Users\MANOJ\Cool-MJ-Baseline-Archive\cool-mj-develop-pre-cleanup.bundle` (`git bundle verify` passed) *(directory not found at this path on 2026-12-31)*

## Overview

**Cool-MJ** is the personal portfolio website of **Manoj Jivanagi** (**Software Engineer I at Deloitte**), hosted on GitHub Pages at `https://manojgithub1.github.io/Cool-MJ/` from repository `https://github.com/ManojGitHub1/Cool-MJ`.

In **Phase 4**, unpublished `develop` history was cleaned of previously committed screenshot artifacts (identical tree `67b3f3e`), the minimal GA4 consent banner UI was wired (`js/analytics/analytics-consent.js` + `css/components/consent-banner.css`), and all 4 portfolio pages were updated with repo-verified facts, role **Software Engineer I at Deloitte**, approved tagline `"A Programmer with Purpose."` (preserving `<span class="pro">Pro</span>`), 4 featured projects + verified secondary projects, and copyright `© 2023–2026`. No homepage redesign, no blog restoration, no extra telemetry, and no push/merge to `master`.

## Technology Stack

- **Markup / Styling / Scripting:** Vanilla HTML5, CSS3 (CSS custom properties + `@import` via `css/shared.css`), ES6+ JavaScript (no framework, bundler, or `package.json`)
- **Hosting:** GitHub Pages (project subpath `/Cool-MJ/`)
- **Contact Form:** Formspree (`https://formspree.io/f/xkgqgwoj`)
- **Analytics:** Google Analytics 4 (`G-LR1FCJTJD0`)
- **External CDNs:**
  - AOS `2.3.1` (`unpkg.com`) - scroll animations
  - Boxicons `2.1.4` (`unpkg.com`) - icons
  - Google Fonts - `Merienda`, `Sacramento`, `Orbitron`, `Neonderthaw`, `Fira Code`
  - Flaticon (`cdn-icons-png.flaticon.com`) - homepage skill icons
  - GitHub User Attachments (`github.com/user-attachments/assets`) - verified architecture/workflow diagram PNGs on `pages/projects.html` (Bingflix, Vehicle Insurance MLOps)
  - JioSaavn CDN (`aac.saavncdn.com`, `c.saavncdn.com`) - 9 audio streams & album art hotlinks (risk flagged for Phase 5 decision)

## Current Repository Structure (Post-Phase 4 on `develop`)

| Layer | Files |
|---|---|
| **HTML Pages (10)** | `index.html`, `pages/developer.html`, `pages/projects.html`, `pages/about.html`, `pages/journey.html`, `pages/case-study-{bingflix,insurance-mlops,fitness-tracker,sku-profitability}.html`, `404.html` |
| **CSS (15)** | `css/shared.css`, `css/base/{reset,variables}.css`, `css/layout/{header,navigation,footer}.css`, `css/components/{theme-toggle,music-widget,consent-banner}.css`, `css/pages/{home,developer,projects,about,case-study,journey}.css` |
| **JS (13)** | `service-worker.js` *(retirement kill-switch)*, `js/{script,pages,music,case-study}.js`, `js/core/{theme-manager,pjax-nav}.js`, `js/config/constants.js`, `js/utils/{dom,logger,validators}.js`, `js/analytics/{analytics-consent,project-tracker}.js` |
| **SEO / Config** | `robots.txt` *(project-subpath note)*, `sitemap.xml` *(9 canonical URLs)*, `.gitignore` |
| **Images (11)** | `Cloud.png`, `Mountain.webp`, `Manoj.png` (`711×1280`), `ShareCard.png` (`1881×963`), `Shri_Krishna.jpeg` (`640×800`), `Sky.png` (`981 KB`, README only), `favicon.ico`, `images/projects/{bingflix-v2-architecture,insurance-mlops-workflow,sku-sales-analysis,sku-top-selling}.png` |
| **Historical Docs** | `README.md`, `TODO.md`, `DEVELOPMENT.md` *(Phase 2 notice)*, `AUDIT-REPORT.md`, `CHANGELOG.md` *(finalized at v2.0.0; historical entries untouched)*, `LICENSE` |
| **Project Docs** | `AGENTS.md`, `docs/{PROJECT_CONTEXT,ROADMAP,DECISIONS,HANDOFF}.md` *(no generated artifacts stored in repo)* |

## Current Features (Post-Phase 4)

1. **Homepage (`index.html`)** - Preserved original hero, clouds, mountain, profile (`Shri_Krishna.jpeg`), passions/skills (with verified karate black belt & national gold medalist touch), Developer Zone CTA, hardened Formspree contact form (`novalidate`, accessible inline errors, duplicate-submit guard, timeout, recovery, repeat submit), footer (`© 2023–2026`). Updated title/meta/JSON-LD to `Software Engineer I at Deloitte` and hero subtitle to `A <span class="pro">Pro</span>grammer with Purpose.` (original `<span class="pro">` preserved verbatim).
2. **Global Theme Toggle** - Hardened `ThemeManager` (`siteTheme`, `'light'`/`'neon'`, strict validation, `try/catch` storage guards, single `destroy()`, duplicate-listener guard, independent of AOS CDN).
3. **Global Music Widget & Continuous Playback** - Refined in Phase 5, hardened in Phase 6, polished in Phase 8A.1, and made immediately visible at `scrollY=0` on `index.html` in Phase 8A.2 (`js/music.js`, `js/core/pjax-nav.js`, `css/components/music-widget.css`, `css/components/theme-toggle.css`): unified DPR-scaled 44-bar rounded Canvas visualization (SoundCloud-style teal bars in light mode; neon cyan-to-aqua rounded bars in dark mode), **dual-element Web Audio fallback** (`corsAudio` + lazy untainted `nativeAudio`), transition-immune mobile playlist bounds clearing `#cool-mj-consent-banner`, accessible seek/volume/state/a11y, reduced-motion support, and **progressive same-document navigation** (`pjax-nav.js`) keeping playback uninterrupted across all 9 allowlisted pages with graceful full-page fallback. Audio licensing and diagram redistribution items recorded as resolved by owner confirmation (`ADR-023`, `ADR-029`).
4. **Developer Zone (`pages/developer.html`)** - Curated 4-category Digital Toolkit (16 core skills in a symmetric 2×2 grid), 2 Signature Projects (Bingflix, Vehicle Insurance MLOps) with clickable `<h3>` case-study links, link to full `projects.html` showcase, Experience & Leadership / Certifications / Personal Achievements, `ProfilePage` JSON-LD, `© 2023–2026`.
5. **Primary Navigation (8 Subpages + `404.html`)** - Consistent 5-item order: `Home | Developer Zone | Engineering Journey | Projects | About Me` (single row at `768px`, `aria-current="true"` clickable parent state on case studies; homepage intentionally unchanged with no navbar).
5. **Projects Showcase & 4 Case Studies (`pages/projects.html`, `pages/case-study-*.html`)** - 4 featured projects with separate `.btn-case-study` links (avoiding unintended GA4 `project-tracker.js` events), local verified diagrams and cropped PII-free SKU Power BI report canvases (`images/projects/*.png`), honest Fitness Tracker architecture card, 4 secondary projects, zero `via.placeholder.com` or disabled demo buttons. Each case study provides static no-JS-readable content plus lightweight zero-dependency native SVG + HTML interactive architecture/data-flow explorers (`css/pages/case-study.css`, `js/case-study.js`).
6. **Engineering Journey (`pages/journey.html`, `css/pages/journey.css`)** - Pure HTML/CSS chronological vertical timeline (11 milestones spanning 2015–2026 & onward) linking to all 4 case studies, `SQL-Python-Ecommerce-Project`, and `Cool-MJ`. Integrated naturally from `pages/developer.html` and `pages/about.html`; zero extra JS, zero new analytics events, 100% readable without JavaScript. **All 3 approved advanced portfolio features are now implemented.**
6. **About Page (`pages/about.html`)** - Preserved `Manoj.png` and philosophy cards; updated personal narrative (Deloitte role, Jun 2023 Cool-MJ origin, `B.Tech CSE (Core), VIT Vellore (2022–2026)`, karate highlights); added `Background & Beyond` section (Experience Snapshot, Beyond the Keyboard, Languages), `AboutPage` JSON-LD, `© 2023–2026`.
7. **Service Worker Retirement Script (`service-worker.js`)** - Self-unregistering, `cool-mj-`-scoped cache-clearing kill-switch (no `fetch` handler, no forced reload).
8. **Custom `404.html`** - `noindex, nofollow`, environment-aware paths working from both root and `/Cool-MJ/` (shallow and deep URLs), no inline `onclick`, reduced-motion support.
9. **Consent-Gated GA4 & Minimal UI (`js/analytics/analytics-consent.js` + `css/components/consent-banner.css`)** - Fail-closed Basic Consent Mode (default disabled; zero GA4 requests before explicit consent), non-modal accessible dialog with equal-weight `Reject`/`Accept` buttons, subtle footer `Privacy` trigger (`Escape` closes & restores focus), dynamic stylesheet loading via `import.meta.url`, full light/dark theming, `prefers-reduced-motion` support, zero extra telemetry restored.

## Verified Project Inventory & Ownership (`ManojGitHub1`)

| Tier | Project / Repo | Verified Stack & Facts | Ownership / Attribution & Notes |
|---|---|---|---|
| **Featured 1** | **Bingflix** (`Movie-Recommendation-Bingflix`, Nov 2024–Sep 2025) | V1: Flask, GCP Cloud Run, Artifact Registry, MongoDB Atlas, Vercel. V2: Node.js, Express 5 (`serverless-http`), AWS Lambda (Node + Python 3.11 Docker), API Gateway, SQS, DynamoDB, SSM, CodePipeline/CodeBuild, ECR, JWT, `bcryptjs`, TMDB API, Python `scikit-learn` (`TfidfVectorizer`, `cosine_similarity`), Pandas, NumPy. | Non-fork, sole contributor `ManojGitHub1`. **Credits Abhilash Sarangi (`dev1abhi`, `dev1abhi/Bingflix-Website`)** as original creator. No TensorFlow in code; no standalone V2 live demo (`bingflix2.vercel.app` belongs to `dev1abhi`). Verified arch diagram PNG hosted on GitHub user attachments. |
| **Featured 2** | **Vehicle Insurance Fraud Detection** (`Vehicle-Insurance-MLOPS-Project`) | Python, `scikit-learn` (`RandomForestClassifier`), `imblearn`, Pandas, NumPy, Matplotlib/Plotly/Seaborn, MongoDB (`pymongo`), AWS S3 (`boto3`), FastAPI, Uvicorn, Jinja2, Docker, GitHub Actions → AWS ECR/EC2. | Non-fork, sole contributor `ManojGitHub1`. **No MLflow** in repo (`MLflow-Learning` is separate). No published accuracy/F1 metrics (threshold `0.6` only). Verified workflow diagram PNG hosted on GitHub user attachments. |
| **Featured 3** | **Full-Stack Healthcare / Fitness Tracker** (`FitnessTracker`, May–Sep 2024) | Angular 17.3 (`@angular/ssr`, `ng-zorro-antd`, Chart.js), Spring Boot 3.3.5 (Java 23, Lombok, Web, **Spring Data JPA/Hibernate** - not raw JDBC), MySQL (`mysql-connector-j`). | Non-fork, sole contributor `ManojGitHub1`. `render.yaml` is empty. **Security flag (redacted):** plaintext local MySQL password committed in `fitnessTracker/src/main/resources/application.properties` (never repeat value; owner reminded to rotate/remove). Honest `.project-preview-card` fallback used. |
| **Featured 4** | **SKU-Level Profitability Analysis** (`SKU-Profitability-Insights-PowerBI`) | Power BI Desktop (`pizza_sales.pbix`), Power Query, DAX. **Pizza sales dataset** (`21,350` orders): `$817.86K` total dataset sales, `74.0%` dataset profit margin, **`$64K–$73K` monthly range** (May `$71K`, Jul `$73K`; NOT `$64K–$70K`). | Non-fork, sole contributor `ManojGitHub1`. **Privacy note:** raw GitHub Power BI PNGs expose `Manoj Jivanagi 22BCE2311` in the title bar - intentionally NOT embedded uncropped; `.project-preview-card` fallback used until cropped. |
| **Secondary** | **Cool-MJ** (`Cool-MJ`, Jun 2023) | HTML5, CSS3, Vanilla ES6+ JS static site. | First software project; live at `https://manojgithub1.github.io/Cool-MJ/`. |
| **Secondary** | **E-Commerce Sales Analysis** (`SQL-Python-Ecommerce-Project`, Aug–Sep 2024) | MySQL, Python 3, `mysql-connector-python`, Pandas, Seaborn, Matplotlib, Jupyter. | `>1M transaction records` claim is **unverified** (notebook prints `135,303` orders in 2017, no total count). |
| **Secondary** | **FitKitty** (`FitKitty`) | Flutter / Dart BMI calculator. | Credits Angela Yu's course; 2 real JPEGs exist on GitHub. |
| **Secondary** | **Dart Frog Backend Prototype** (`DartFrogApp`) | `dart_frog`, `dart_frog_auth`, `dart_frog_web_socket`, `firedart`, `mongo_dart`, `postgres`, `redis`. | **Backend API prototype only** - no Flutter frontend / full-stack Task Manager repo exists. |

## Verified Social Links

- **GitHub** (`https://github.com/ManojGitHub1`): HTTP 200 - verified live.
- **Kaggle** (`https://www.kaggle.com/manojjivanagi`): HTTP 200 on GET - verified real profile (earlier `404` was HEAD-request rejection).
- **LeetCode** (`https://leetcode.com/u/manojjivanagi/`): Verified public profile (Manoj Jivanagi, VIT Vellore) replacing inactive Medium account in `index.html` footer & JSON-LD `sameAs`.
- **LinkedIn** (`https://www.linkedin.com/in/manoj-jivanagi-073179267/`): HTTP 999 to curl (anti-bot), indexed slug matches Manoj Jivanagi.

## Known Remaining Items (For Phases 5–8)

- **Phase 4 QA / Approval:** Browser verification, visual comparison against `C:\Users\MANOJ\Cool-MJ-Baseline-Archive\baseline-screenshots`, and owner sign-off (before any commit/push).
- **Résumé PDF (pending public-safe version):** Existing résumé PDF contains private contact info and omits the Deloitte role - do **not** publish until a sanitized, updated PDF is supplied.
- **External Security Hygiene:** Owner action to remove/rotate the redacted plaintext local MySQL password committed in `FitnessTracker/fitnessTracker/src/main/resources/application.properties` (outside Cool-MJ repo).
- **Cropped SKU Power BI Screenshots (optional):** Re-export/crop raw PNGs to remove `22BCE2311` before embedding in Phase 6 case studies.
- **GA4 & Formspree Dashboards:** Product owner manual configuration items documented in `docs/HANDOFF.md`.
- **Phase 5 (Music Player):** Waveform refinement, dark visualization, seek bar, volume UX, keyboard a11y, mobile overlap fix (`#themeToggle` vs `#music-widget` at `390×844`), audio-source licensing resolution (JioSaavn hotlinks).
- **Robots.txt limitation:** GitHub Pages serves `/Cool-MJ/robots.txt`, which crawlers ignore in favor of root `https://manojgithub1.github.io/robots.txt`.

## Historical Documentation Note

`AUDIT-REPORT.md`, `TODO.md`, `DEVELOPMENT.md`, and `CHANGELOG.md` are **preserved as historical records** from November 2025. Several statements in those docs are outdated relative to the actual codebase (e.g., they reference deleted `js/utils/storage.js`, `js/utils/analytics.js`, and missing `GA4-IMPLEMENTATION-GUIDE.md`, and `AUDIT-REPORT.md` lists SW `v1.0.7` and `Sky.png` as ~50 KB when actual values are `v1.0.12` and `981 KB`). Refer to `docs/` for current truth.
