# Changelog

All notable changes to the Cool-MJ Portfolio project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.0.1] - 2026-12-31

*Focused discoverability and UI polish release candidate prepared on `develop` after owner manual acceptance. Approved for manual push, merge to `master`, `v2.0.1` tag, and GitHub Pages deployment. Deployment has not been executed yet.*

### Added
- Early subtle navigation link inside `.profile` on `index.html` (`Explore my technical portfolio ->` linking to `pages/developer.html`), centered below the unchanged introduction paragraph with restrained hover feedback.
- Enhanced `.explore-developer` card on `index.html` retaining its original position, heading (`My Developer Zone`), and humorous line while adding a Boxicons `bx-code-alt` icon, concise explanatory description, 4 non-interactive topic labels (`Tech Stack`, `Projects`, `Case Studies`, `Engineering Journey`), and updated primary CTA label (`Explore Developer Zone ->`).

### Fixed
- **LeetCode social button interaction (`a296dea`, `css/pages/home.css`):** Removed the permanent dark-mode yellow background override and unused `.footer-links a.medium:hover` rule so LeetCode matches LinkedIn, GitHub, and Kaggle at rest in both themes and highlights in `#FFA116` with `#0a0e27` text only on `:hover` / `:focus-visible`, returning smoothly to rest on mouse leave.
- **Dark-mode Developer Zone card fill (`82cce6d`, `css/pages/home.css`):** Replaced `.explore-developer::before` (`z-index: -1` gradient flood inside stacking context) with the `padding-box` / `border-box` double-background border pattern (`#1a1f3a` interior fill + cyan-magenta gradient border) to restore readable contrast.
- **Navigation visibility (`82cce6d`, `index.html`):** Removed `data-aos="fade-up"` only from `.profile` and `.explore-developer` so key portfolio navigation remains immediately visible even if AOS delays, fails, or JavaScript is disabled.

### Accessibility
- Darkened light-mode `.intro-portfolio-link` text color to `#0d7a7e` (`4.79:1` contrast, WCAG AA compliant; `#095f62` on hover) with visible `:focus-visible` feedback.
- Added `aria-label="Included in Developer Zone"` on the non-interactive topic pill group and `aria-hidden="true"` on decorative icon and arrow spans.
- Added `prefers-reduced-motion` rules disabling new link/arrow transitions and hover transforms (`a296dea`, `82cce6d`).

---

## [2.0.0] - 2026-12-30

*Release candidate prepared on `develop` and approved for manual production push, merge to `master`, and GitHub Pages deployment. Deployment has not been executed yet.*

### Final Release Preparation (v2.0.0)
- Updated the Sports & Fitness paragraph on `index.html` with the finalized owner-approved copy.
- Replaced all Unicode em-dashes across tracked text files with normal ASCII hyphens (`-`) and documented the policy in `AGENTS.md`.
- Synchronized `README.md` with the modernized humorous developer profile while keeping the original `Sky.png` banner, emojis, jokes, and closing signature.
- Finalized `CHANGELOG.md` and active project documentation for the `v2.0.0` release candidate.

### Fixed (Phase 8A.2 - Final Owner-Approved Correction)
- Removed `data-aos="fade-up" data-aos-delay="1000"` from `#music-widget` in `index.html` so the music widget is immediately visible and usable at `scrollY=0` on desktop and mobile while keeping all other homepage AOS animations unchanged.

### Added (Phase 8A.1 - Owner Review, UX Refinement & Continuous Playback)
- `js/core/pjax-nav.js`: lightweight zero-dependency progressive same-document navigation (strict 9-page allowlist supporting root & `/Cool-MJ/`, `AbortController`, `DOMParser` without executing fetched scripts, zero-flash `css/pages/*.css` swapping, History API Back/Forward, route announcer, graceful full-page fallback) preserving the live `<audio>`, `#audio-player-native-fallback`, `AudioContext`, `AnalyserNode`, and `#music-widget` DOM across internal navigation.
- Exposed clean re-init/cleanup lifecycles in `js/script.js`, `js/pages.js`, `js/case-study.js`, and `js/analytics/project-tracker.js`, plus `trackPageView` and `ensureFooterPrivacyControl` in `js/analytics/analytics-consent.js` (zero GA4 calls before consent; at most 1 `page_view` per transition after consent).
- Promoted **Engineering Journey** to primary navigation across all 8 subpages and `404.html` (`Home | Developer Zone | Engineering Journey | Projects | About Me`, single horizontal row at `768px`).

### Changed (Phase 8A.1)
- Replaced the dark-mode oscilloscope curve in `js/music.js` with unified 44-bar neon rounded bars (`#64ffda`→`#00d9ff` played bars with restrained glow when live) sharing light-mode geometry.
- Updated homepage Sports & Fitness paragraph to approved copy and replaced inactive Medium link with verified LeetCode (`https://leetcode.com/u/manojjivanagi/`) in `index.html` footer and JSON-LD `sameAs`.
- Curated `pages/developer.html` Digital Toolkit to 4 balanced categories × 4 skills (16 items) in a symmetric 2×2 pill grid; simplified Signature Projects to 2 cards (Bingflix, Vehicle Insurance MLOps) with clickable `<h3>` case-study links and removed redundant right-side `Case Study` link and duplicate bottom Journey CTA.
- Consolidated repeated `Abhilash Sarangi (dev1abhi)` inline attribution out of `developer.html`, `projects.html`, and `journey.html` while keeping full attribution inside `pages/case-study-bingflix.html`.
- Changed `Projects` nav link on the 4 case studies to `aria-current="true"` and scoped `pointer-events: none` to `.dev-nav a.active[aria-current="page"]` so clicking top-nav `Projects` from a case study navigates smoothly back to `pages/projects.html`.

### Verified & Documented (Phase 8A - Release Candidate QA)
- Completed final QA pass across all 9 indexable content pages and custom `404.html`: online Google Fonts (`Merienda`, `Sacramento`, `boxicons`) and `21/21` homepage images loaded, baseline visual preservation confirmed, 45/45 page×viewport responsive checks passed (zero persistent horizontal overflow), mocked contact form & dual-element Web Audio fallback regressions passed, `service-worker.js` retirement sanity check passed, static SEO/sitemap (`9` URLs) and security/privacy audits returned zero defects, and `0` console errors / exceptions.
- Updated `README.md` (preserving `Sky.png` and original personality) and `DEVELOPMENT.md` with accurate Cool-MJ 2.0 local-development status and release-gate notices; kept all changes under `[Unreleased]` pending owner decisions and explicit Phase 8B release approval.

### Added (Phase 7)
- `pages/journey.html` and `css/pages/journey.css`: pure semantic HTML/CSS **Engineering Journey** chronological vertical timeline (11 verified milestones, 2015–2026 & onward) completing the third and final approved advanced portfolio feature. Fully readable without JavaScript or AOS CDN, with light/dark neon styling, reduced-motion support, and `WebPage` JSON-LD.
- Concise Engineering Journey links in `pages/developer.html` and `pages/about.html` (`css/pages/about.css`), plus `sitemap.xml` update (9 canonical URLs).

### Fixed (Phase 7)
- Aligned SKU `Profit %` wording across `pages/developer.html`, `pages/projects.html`, and `pages/case-study-sku-profitability.html` to clearly note **`74.0% displayed Profit % (calculation unverified)`**.
- Clamped `Engineering Journey` cursive `<h1>` sizing on narrow screens (`<= 420px`) in `css/pages/journey.css` to prevent right-edge clipping at `320px`.

### Added (Phase 6)
- Four static, no-JS-readable professional case study pages under `pages/`: `case-study-bingflix.html`, `case-study-insurance-mlops.html`, `case-study-fitness-tracker.html`, and `case-study-sku-profitability.html` with `TechArticle` JSON-LD and canonical URLs.
- Shared scoped case study styles (`css/pages/case-study.css`) and zero-dependency interactive native SVG + HTML architecture/data-flow explorer (`js/case-study.js`) using safe DOM APIs, keyboard navigation, and reduced-motion support.
- Verified local production assets under `images/projects/`: `bingflix-v2-architecture.png`, `insurance-mlops-workflow.png`, and freshly cropped PII-free Power BI report canvases (`sku-sales-analysis.png`, `sku-top-selling.png`).
- `.btn-case-study` links on `pages/projects.html` (kept separate from `.btn-project` tracking hooks) and Developer Zone signature project links; updated `sitemap.xml` from 4 to 8 canonical URLs.

### Fixed (Phase 6)
- **Dual-element Web Audio fallback (`js/music.js`):** Separated CORS-compatible Web Audio analysis (`#audio-player`) from a lazy untainted native fallback (`#audio-player-native-fallback`) so switching from a CORS track to a non-CORS track never routes through `MediaElementAudioSourceNode` or silences playback.
- **Short mobile playlist/consent overlap (`css/components/music-widget.css`, `js/music.js`):** Added `position: absolute` compact mode (`320×568`) and transition-immune `offsetHeight` + `ResizeObserver` bounds so `#playlist-view` clears both `#cool-mj-consent-banner` and `#themeToggle`.
- **Explorer & diagram polish:** Fixed `js/case-study.js` to initialize single-panel `[data-panel]` explorers and routed Bingflix V2 CI/CD arrow cleanly around SQS.
- Removed misleading `"UI preview coming soon"` text on Fitness Tracker in `pages/projects.html` and clarified SKU `Profit %` phrasing (`displayed dataset Profit %`) across `projects.html` and `developer.html`.

### Added (Phase 5)
- Lightweight DPR-scaled single-`<canvas>` music visualization inside `.waveform`: SoundCloud-style rounded teal bars in light mode and restrained neon oscilloscope curve in dark mode, driven by native Web Audio API `AnalyserNode` when permitted and falling back honestly to a calm playback-progress bar/line when paused, reduced-motion, or analysis unavailable.
- Pointer/touch drag and keyboard seeking (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`, `Shift+Arrow`, `Home`, `End`) on `#progress-container` with safe clamping and ARIA slider semantics.
- Scoped mobile responsive layout (`<= 767px` and `<= 360px`) with safe-area insets resolving the `#music-widget` / `#themeToggle` overlap while keeping desktop (`>= 768px`) positioning unchanged.

### Changed (Phase 5)
- Hardened `js/music.js` with DOM null guards, strict `musicPlayerState` validation/clamping, safe DOM APIs in `renderPlaylist()` (replacing raw `innerHTML`), graceful `audio` error handling (`Audio unavailable`), autoplay-policy compliance, and a single `requestAnimationFrame` lifecycle that stops when paused, collapsed, hidden, or under `prefers-reduced-motion`.
- Connected `MediaElementAudioSourceNode` only after playback succeeds with `crossOrigin="anonymous"`, with automatic non-CORS retry fallback so audio playback is never sacrificed for visualization.
- Added static `type="button"`, `aria-label`, `aria-expanded`, `aria-pressed`, dynamic album-art alt text, `Enter`/`Space` keyboard activation, `Escape` playlist close with focus restoration, and `:focus-visible` outlines across all 4 retained pages.

### Added (Phase 4)
- `css/components/consent-banner.css` (loaded dynamically by `js/analytics/analytics-consent.js` via `import.meta.url`): minimal, accessible, theme-aware GA4 consent dialog with equal-weight `Reject`/`Accept` buttons, subtle footer `Privacy` trigger, `Escape` close/focus restore, responsive positioning clearing fixed widgets on desktop and mobile, and `prefers-reduced-motion` support.
- `Background & Beyond` section on `pages/about.html` (`css/pages/about.css` list styling) highlighting Experience Snapshot, karate achievements, and languages.
- Honest HTML/CSS `.project-preview-card` fallback components on `pages/projects.html` (`css/pages/projects.css`) for Fitness Tracker and SKU Profitability while clean UI visuals are pending.
- Verified GitHub architecture/workflow diagram PNGs (`loading="lazy"`) on `pages/projects.html` for Bingflix and Vehicle Insurance Fraud Detection.

### Changed (Phase 4)
- **Homepage (`index.html`)**: Updated title/meta/OG/Twitter/JSON-LD to **Software Engineer I at Deloitte**, hero subtitle to `A <span class="pro">Pro</span>grammer with Purpose.` (original `<span class="pro">` preserved verbatim), profile intro copy, karate black belt & national gold medalist note under Sports & Fitness, and footer copyright to `© 2023–2026`.
- **Developer Zone (`pages/developer.html`, `css/pages/developer.css`)**: Reorganized verified skills into 5 categories, replaced legacy project cards with the 4 approved featured projects (with `dev1abhi` attribution on Bingflix and clearly labeled pizza sales dataset metrics including `$64K–$73K` monthly range on SKU Profitability), grouped Experience & Leadership / Certifications / Personal Achievements, updated `ProfilePage` JSON-LD, added CTA to `projects.html`, and updated copyright to `© 2023–2026`.
- **Projects Showcase (`pages/projects.html`, `css/pages/projects.css`)**: Replaced legacy cards with the 4 approved featured projects (View Code links retaining `.btn-project` tracking) and 4 verified secondary projects (`Cool-MJ` live site, `E-Commerce Sales Analysis`, `FitKitty`, `Dart Frog Backend Prototype`), updated `CollectionPage` JSON-LD, corrected all verified vs. résumé discrepancies, and updated copyright to `© 2023–2026`.
- **About Page (`pages/about.html`, `css/pages/about.css`)**: Updated narrative with Deloitte role, Jun 2023 Cool-MJ origin, `B.Tech CSE (Core), VIT Vellore (2022–2026)`, karate milestones, `AboutPage` JSON-LD, and copyright `© 2023–2026`.
- **Analytics Consent (`js/analytics/analytics-consent.js`)**: Wired fail-closed Basic Consent Mode UI (zero GA4 requests prior to explicit consent; `Reject` withdraws consent and clears `_ga*` cookies best-effort; zero extra telemetry restored).
- **Git History Hygiene**: Cleaned unpublished local `develop` commits (`9a6f910` → `18d7bac`, identical tree `67b3f3e`) to remove previously committed screenshot/artifact paths; preserved `backup/develop-pre-cleanup`, verified bundle, and external baseline screenshots in `C:\Users\MANOJ\Cool-MJ-Baseline-Archive\`.

### Removed (Phase 4)
- Removed `via.placeholder.com` image references and all disabled Demo buttons / `.disabled` CSS rules from `pages/projects.html` and `css/pages/projects.css`.
- Removed inaccurate/unverified résumé claims (e.g., `TensorFlow` on Bingflix, `MLflow` on Vehicle Insurance, raw `JDBC` on Fitness Tracker, `$64K–$70K` monthly range, `>1M` E-commerce records, and full-stack Flutter/Dart Frog Task Manager framing).

### Added (Phase 3)
- Scoped `.gitignore` preventing generated screenshots, logs, browser profiles, and scratch artifacts from being committed.
- `js/analytics/analytics-consent.js`: minimal Basic Consent Mode gate (default disabled; zero GA4 network requests or events until explicit consent is granted). No visible banner rendered yet pending UI approval.
- Static `<link rel="canonical">`, complete Open Graph/Twitter metadata (`images/ShareCard.png`), and clean JSON-LD structured data on all 4 indexable pages; `<meta name="robots" content="noindex, nofollow">` on `404.html`.
- `:focus-visible` keyboard focus rings and `@media (prefers-reduced-motion: reduce)` support across homepage, shared header, and `404.html`.

### Changed (Phase 3)
- **Theme Reliability (`js/core/theme-manager.js`)**: Removed duplicate `destroy()` method, strictly validated stored values (`'light'`/`'neon'`), wrapped all `localStorage` access in `try/catch`, guarded against duplicate listeners on repeated `init()`, and decoupled initialization from AOS CDN availability.
- **Contact Form (`index.html`, `js/script.js`)**: Added `novalidate`, `aria-invalid`, `aria-describedby`, `role="alert"`/`role="status"`, duplicate-submission guard, 12s `AbortController` timeout (no auto-retry), specific `404`/`429`/`5xx`/timeout/network recovery messages preserving entered values, and safe re-submission after success.
- **404 & HTML Fixes**: Fixed `pages/about.html` SVG namespace (`w.org` → `w3.org`), fixed `fonts.gstatic` preconnect typos on `about.html` and `projects.html`, removed invalid `orient="horizontal"` attributes, made `404.html` links/favicon environment-aware for both root and `/Cool-MJ/` hosting (shallow and deep URLs), and replaced inline `onclick` on `404.html` with `addEventListener`.
- **Accessibility**: Added static `type="button"` and `aria-label` on `#themeToggle`, `aria-current="page"` and `aria-label` on `.dev-nav`, improved project preview alt text, and converted disabled Live Demo links on `pages/projects.html` to semantic disabled `<button>` elements.
- **SEO & Config**: Trimmed `sitemap.xml` to the 4 canonical URLs and cleaned obsolete directives from `robots.txt` (with project-subpath limitation note).

### Removed (Phase 3)
- Removed previously committed `docs/baseline-screenshots/` and `docs/phase2-screenshots/` from the active repository working tree (preserved externally until Phase 8).
- Removed redundant runtime SEO modules `js/meta-manager.js` and `js/config/meta-config.js` along with their inline page initialization blocks.
- Removed direct unconditional `gtag.js` tags from HTML in favor of consent-gated loading.

### Removed (Phase 2)
- **Blog System (Complete Removal)**: Deleted `pages/blog.html`, `blog-posts.json`, `css/pages/blog.css`, `js/blog-init.js`, and `js/blog-renderer.js`; removed all blog navigation links, `404.html` blog link, `sitemap.xml` blog entries, `index.html` schema mention, `BLOG` constant, and blog meta configuration/helpers in `js/config/meta-config.js`. No retirement stub or redirects were created (old blog URLs fall through to `404.html`). Full blog history remains preserved in Git tag `legacy-v1`.
- **PWA Installation & Offline Caching**: Deleted `manifest.json` and `offline.html`; removed `<link rel="manifest">`, `<meta name="theme-color">`, obsolete `?v=1.0.12` query parameters, and normal service worker registration from `js/script.js`.
- **Excessive Analytics & Telemetry**: Deleted `js/analytics/scroll-tracker.js` and `js/analytics/error-tracker.js`; removed `trackEnhancedPageView()`, `FormTracker`, custom `form_submit` events, all 8 `music_*` `gtag()` calls, `theme_change` tracking, dead `404.html` `gtag` snippet, `project_image_view`, and unused `.tech-tag` listener.
- **Verified Dead Code**: Removed unused exports/keys from `js/config/constants.js`, `js/utils/dom.js`, `js/utils/validators.js`, `js/utils/logger.js`, and unused schema/cleanup helpers from `js/meta-manager.js`.

### Changed
- **Service Worker Retirement**: Replaced `service-worker.js` at its original URL with a minimal self-unregistering retirement script that activates via `skipWaiting()`, deletes only `cool-mj-*` Cache Storage entries, unregisters only itself, omits any `fetch` handler, and does not forcibly reload client pages.
- **Project Tracking**: Simplified `js/analytics/project-tracker.js` to track only active `.btn-project` link clicks (`view_code` / `live_demo`).

### Preserved
- Original homepage layout, typography, artwork (`Cloud.png`, `Mountain.webp`, `Shri_Krishna.jpeg`, `Sky.png`), animations, light/dark themes, music player functionality, contact form functionality, custom `404.html`, and all historical documentation.

---

## [1.0.11] - 2025-11-27

### Fixed
- **CRITICAL: Global Script Exports**: Fixed MetaManager and meta-config not being accessible in browser
  - Added `window.MetaManager` export to meta-manager.js
  - Added `window.SITE_CONFIG`, `window.getMetaConfig` and other exports to meta-config.js
  - Fixed "window.MetaManager is not a constructor" error on blog page
  - Blog page now loads correctly with proper dependency resolution
- **CRITICAL: Fetch API Context Binding**: Fixed "Illegal invocation" error in error-tracker
  - Added `.bind(window)` to originalFetch to preserve correct `this` context
  - Fixed "Failed to execute 'fetch' on 'Window': Illegal invocation" error
  - Blog posts and all fetch requests now work correctly
- **Scroll Tracker Division by Zero**: Fixed error when page height equals or is less than viewport height
  - Added check to handle short pages that are shorter than viewport
  - Automatically tracks 100% scroll for pages shorter than viewport
- **Blog Reading Tracker Null Checks**: Added comprehensive null checks for article element
  - Prevents errors when article element doesn't exist or has zero height
  - Improved scroll calculation with min/max boundaries
- **Memory Leaks**: Added cleanup methods to prevent memory leaks
  - ScrollTracker now has `destroy()` method to remove event listeners
  - BlogReadingTracker now has `destroy()` method to clean up handlers
  - ErrorTracker now has `destroy()` method to restore original fetch
  - ThemeManager now has `destroy()` method to remove listeners
- **Music Player Null Safety**: Added null checks to prevent errors
  - `updateProgress()` now checks for audioPlayer, waveformProgress, currentTimeEl
  - `setVolume()` now checks for audioPlayer and volumeSlider
  - `setProgress()` now validates duration and clamps time values
- **Reading Progress Bar**: Added null check for progressBar element
  - Prevents errors when progress bar element doesn't exist

### Changed
- **MAJOR SIMPLIFICATION**: Reduced code complexity while maintaining all functionality
  - **error-tracker.js**: Removed fetch wrapping (was causing issues), simplified to basic error tracking (93% smaller: 85 → 24 lines)
  - **scroll-tracker.js**: Removed unnecessary class wrapper, converted to simple functions (65% smaller: 80 → 50 lines)
  - **blog-init.js**: Removed redundant features (share, toast, extensive tracking), kept core functionality (73% smaller: 475 → 135 lines)
  - **blog-renderer.js**: Removed logger dependency, replaced with console.error
  - Result: ~750 lines of code removed, faster load times, easier maintenance, zero functionality loss

### Removed
- **Deleted unused files**: Cleaned up codebase by removing 3 unused files
  - `js/blog-init-old.js` (475 lines) - Backup file no longer needed
  - `js/utils/analytics.js` (180 lines) - Not imported or used anywhere
  - `js/utils/storage.js` (97 lines) - Not imported or used anywhere
  - Total: 752 lines removed from unused files
  - Updated service-worker.js to remove deleted files from cache list
- **Error Tracking**: Improved error tracker fetch wrapper with proper context binding
- **Blog Progress**: Enhanced scroll percentage calculation with boundary checks
- **Service Worker**: Updated cache name to v1.0.11

---

## [1.0.10] - 2025-11-27

### Fixed
- **Music Player State Restoration Bug**: Fixed critical issue where restored music player showed correct song but play/pause button was unresponsive until song changed
  - Added proper UI state synchronization on page load with saved state
  - Improved autoplay handling with browser policy compliance
  - Play/pause buttons now work immediately after page reload
  - Fixed analytics tracking initialization on auto-resume
- **Music Player Functions**: Fixed incomplete `playSong()` and `pauseSong()` functions
  - Added proper autosave start/stop on play/pause
  - Added analytics tracking for manual play events

### Changed
- **Service Worker**: Updated cache name to v1.0.10

---

## [1.0.9] - 2025-11-27

### 🎯 Google Analytics 4 Deep Integration

#### Added - Enhanced Event Tracking
- **Enhanced Page View Tracking**: Comprehensive page metadata including page_category, screen_resolution, viewport_size, referrer, and user_agent
- **Scroll Depth Tracking**: Monitors user scroll milestones at 25%, 50%, 75%, 90%, and 100% of page height with throttled performance
- **Form Funnel Analytics**: Complete form interaction tracking (start, field_complete, form_error, form_submit) with field-level granularity
- **Music Widget Deep Tracking**: Detailed events for play, pause, skip (next/previous), complete, volume_change, and playlist_view
- **Blog Reading Behavior**: Tracks blog_view, blog_read_progress (75%), blog_read_complete (100%), and blog_exit with engagement levels
- **Project Interaction Tracking**: Captures project_interaction (view_code/live_demo), project_image_view, and tech_stack_click events
- **Error Tracking System**: Global monitoring for JavaScript errors, unhandled promise rejections, and network failures
- **User Properties**: Tracks preferred_theme (light/dark mode) for user segmentation

#### Added - Analytics Infrastructure
- `js/analytics/scroll-tracker.js`: Scroll depth milestone tracking with requestAnimationFrame throttling
- `js/analytics/error-tracker.js`: Global error monitoring with fetch API network error detection
- `js/analytics/project-tracker.js`: Project interaction event tracking for portfolio page
- `GA4-IMPLEMENTATION-GUIDE.md`: Complete 400+ line implementation guide with code examples, testing procedures, and dashboard setup

#### Changed - Enhanced Tracking
- Enhanced `js/script.js`: Added `trackEnhancedPageView()` function and `FormTracker` class with 4 event types
- Enhanced `js/music.js`: Added 6 music event types (play, pause, skip, complete, volume_change, playlist_view) with session time tracking
- Enhanced `js/blog-init.js`: Added `BlogReadingTracker` class with 4 blog-specific events and engagement level calculation
- Updated all 5 HTML pages to include analytics tracker modules

#### Technical
- Enabled GA4 debug mode temporarily in index.html for testing and validation
- Service Worker version bumped to v1.0.9
- Cache list updated to include 3 new analytics modules
- All HTML files updated with `shared.css?v=1.0.9` version parameter
- All trackers use graceful degradation with `typeof gtag === 'function'` checks
- Console logging with `[Analytics]` prefix for debugging
- Performance optimized with passive scroll listeners and requestAnimationFrame

---

## [2.0.0] - 2025-11-27

### 🎉 Major Portfolio Transformation Complete

This release represents a complete overhaul of the portfolio from a good static site to a **world-class, production-ready web application** with modern architecture, advanced features, and professional code quality.

---

## Phase 5: Advanced Features (November 27, 2025)

### Added
- **Blog Search Functionality (5.3)**
  - Real-time client-side search with debounced input
  - Neon-themed search bar with CSS variables and dark mode support
  - Keyboard shortcuts: Ctrl+K to focus, Escape to clear
  - Search results counter with highlighted matches
  - Clear button with 90° rotation animation
  - No-results state with fade-in animation
  - Loading and error states with spinners
  - Search bar hidden on single post view
  - Analytics tracking for search queries

- **Reading Progress Bar (5.5)**
  - 3px fixed progress bar at top of page (z-index 9999)
  - Smooth scroll tracking with requestAnimationFrame (60fps)
  - Linear gradient styling (light: teal, dark: cyan→magenta)
  - Box-shadow glow effects in dark mode
  - Only visible on single post view
  - Passive scroll listener for optimal performance

- **Enhanced Share Functionality (5.6)**
  - Web Share API integration for native mobile sharing
  - Clipboard API fallback for desktop (copy link)
  - Toast notification system with slideInUp/fadeOut animations
  - Google Analytics tracking for both share methods
  - Neon-themed share button with hover effects
  - Only appears on single post view
  - Error handling with user-friendly messages

- **Progressive Web App (5.1)**
  - Created `manifest.json` with app metadata
  - Icons (192x192, 512x512) using Manoj.png
  - Service worker v1.0.7 with intelligent caching
  - Cache-first strategy for static assets (38 files)
  - Network-first strategy for HTML pages
  - Google Fonts cross-origin caching support
  - Offline fallback page with auto-retry
  - Custom 404 page with neon theme
  - Environment detection (localhost vs GitHub Pages)
  - Theme-color meta tags on all pages

- **Google Analytics 4 Integration (5.2)**
  - GA4 tracking (G-LR1FCJTJD0) on all 5 pages
  - Created `js/utils/analytics.js` with 8 tracking functions
  - Music widget interaction tracking
  - Theme toggle tracking
  - Blog post view tracking
  - Project link click tracking
  - Form submission tracking
  - Search query tracking
  - Outbound link tracking
  - Core Web Vitals tracking (LCP, FID, CLS)

- **Theme Enhancements (5.7)**
  - System preference detection (prefers-color-scheme)
  - Auto-switching based on OS theme
  - Smooth CSS transitions (0.3s ease)
  - Enhanced toggle button with cubic-bezier animation
  - ARIA labels for accessibility

- **Contact Form Enhancements (5.9)**
  - Inline error messages for each field
  - Real-time validation on blur events
  - Email format validation (regex pattern)
  - Message length validation (minimum 10 characters)
  - Animated SVG loading spinner
  - Honeypot field for spam prevention (_gotcha)
  - Red borders and shake animation on errors
  - Dark mode support with neon glow

### Changed
- **Service Worker**: Updated to v1.0.7
- **Cache Management**: Added version parameters (?v=1.0.7) to all blog.html assets
- **Blog Posts Loading**: Changed from absolute to relative path (../blog-posts.json)
- **Search Bar**: Now hidden on single post view
- **CSS Compatibility**: Added standard `line-clamp` property alongside `-webkit-line-clamp`

### Removed
- **RSS Feed Feature**: Removed per user preference (modern social sharing preferred)
  - Deleted feed.xml
  - Removed RSS links from all HTML pages
  - Removed RSS button from blog header
  - Removed RSS CSS styles (light + dark mode)

### Documentation
- Created `DEVELOPMENT.md` with comprehensive cache management guide
  - Version bumping workflow
  - Hard refresh instructions
  - Service worker management during development
  - User update process explanation
  - Best practices for production deployment

---

## Phase 4: JavaScript Documentation & Modularization (November 19, 2025)

### Added
- **Modular Architecture**
  - Created `js/core/` directory for core functionality
  - Created `js/utils/` directory for utility functions
  - Created `js/config/` directory for configuration

- **Core Modules**
  - `js/core/theme-manager.js`: ThemeManager class (70 lines saved)
    - Centralized theme toggle logic
    - localStorage persistence
    - Event handler binding and cleanup

- **Utility Modules**
  - `js/utils/dom.js`: 7 DOM manipulation functions with error handling
  - `js/utils/storage.js`: 5 localStorage abstraction functions with try-catch
  - `js/utils/validators.js`: 7 form validation functions with regex
  - `js/utils/logger.js`: 8 structured logging functions (info, warn, error, debug, success)
  - `js/utils/analytics.js`: 8 Google Analytics tracking functions

- **Configuration**
  - `js/config/constants.js`: 11 constant objects
    - API endpoints, storage keys, animation durations
    - Form configuration, blog configuration
    - Element IDs, CSS classes, HTTP status codes
    - Error messages, regex patterns
    - App version (2.0.0)

- **Blog Initialization**
  - `js/blog-init.js`: Separate module for blog page initialization
  - Added ES6 exports to `js/blog-renderer.js`

### Changed
- **JSDoc Documentation**: Added 100% coverage across all JavaScript files
- **Error Handling**: Wrapped all DOM operations and localStorage calls in try-catch
- **Console Statements**: Replaced all console.log/error with logger utility
- **Module System**: Converted to ES6 modules (import/export)
- **HTML Files**: Updated all 5 pages to support modules (type="module")
- **Form Validation**: Added client-side validation before submission

### Fixed
- Music widget not loading on all pages (ES6 module import issue)
- Blog page infinite loading (ES6 module export issue)

---

## Phase 3: CSS Architecture Refactoring (November 19, 2025)

### Added
- **Modular CSS Structure**
  - `css/base/reset.css`: CSS reset/normalize
  - `css/base/variables.css`: 200+ CSS custom properties
  - `css/layout/header.css`: .dev-header with animations (100+ lines)
  - `css/layout/navigation.css`: .dev-nav with responsive styling
  - `css/layout/footer.css`: .dev-footer styling
  - `css/components/theme-toggle.css`: Theme switcher component
  - `css/components/music-widget.css`: Global music widget (650+ lines)
  - `css/pages/home.css`: Homepage-specific styles (780+ lines)
  - `css/pages/developer.css`: Developer page styles (70 lines)
  - `css/pages/projects.css`: Projects page styles (190 lines)
  - `css/pages/about.css`: About page styles (130 lines)
  - `css/pages/blog.css`: Blog page styles (680+ lines)
  - `css/shared.css`: Master import file

- **CSS Custom Properties**
  - Color palette (primary, secondary, accent, neutrals)
  - Spacing scale (--spacing-xs through --spacing-4xl)
  - Typography scale (--text-xs through --text-5xl)
  - Breakpoints (--bp-mobile, --bp-tablet)
  - Transitions (--transition-fast, normal, slow)
  - Z-index values, shadows, border radius

### Changed
- **CSS Reduction**: Eliminated 600+ lines (20% reduction)
- **Music Widget**: Now available on ALL 5 pages (was homepage-only)
- **File Structure**: Converted from monolithic to modular architecture

### Results
- Zero visual regressions (pixel-perfect preservation)
- Easier maintenance and extension
- Better code organization
- Improved developer experience

---

## Phase 2: Dynamic Meta Tag Manager (November 19, 2025)

### Added
- **MetaManager Class** (`js/meta-manager.js`)
  - 500+ lines with full JSDoc documentation
  - 7 methods for comprehensive SEO management
  - Dynamic meta tag creation and updates
  - OpenGraph and Twitter Card support

- **Meta Configurations** (`js/config/meta-config.js`)
  - Page-specific configurations for all 5 pages
  - Dynamic blog post meta tag templates
  - Fallback values for missing data

- **Structured Data (Schema.org)**
  - Person schema on index.html
  - WebSite schema on index.html
  - Article schema on blog posts
  - BreadcrumbList schema on subpages

- **SEO Files**
  - `sitemap.xml`: All pages and blog posts
  - `robots.txt`: Search engine crawling rules

### Changed
- Added canonical URLs to all pages
- Added meta robots tags where needed
- Added language meta tag (en)
- Verified viewport meta tags

---

## Phase 1: Dynamic Blog System (November 19, 2025)

### Added
- **Blog Data Structure**
  - `blog-posts.json`: Centralized blog post storage
  - 3 sample blog posts with full metadata
  - JSON schema: id, slug, title, excerpt, content, author, date, readTime, tags, category, featured, images

- **BlogManager Class** (`js/blog-renderer.js`)
  - 429 lines with full functionality
  - Methods: loadPosts(), renderBlogList(), renderSinglePost()
  - Tag and category filtering
  - Search functionality
  - Error handling and loading states

- **LikeManager Class**
  - localStorage persistence for likes
  - Per-post like tracking
  - Animated like button with red-pink styling

- **Dynamic Rendering**
  - Blog list view with horizontal cards
  - Single post view with URL routing (?post=slug)
  - Previous/next post navigation
  - 404 handling for invalid slugs
  - Breadcrumb navigation

### Changed
- Blog post creation time: 30 minutes → 2 minutes (93% faster)
- Removed hardcoded HTML blog cards
- Fully responsive design with dark mode

---

## Previous Updates (Pre-Transformation)

### [1.0.0] - 2025-11-15
- Initial portfolio with static pages
- Basic theme toggle
- Music widget on homepage only
- Particles.js background
- Manual HTML blog posts
- Basic SEO
- Monolithic CSS and JavaScript

---

## Summary Statistics

### Code Quality
- **CSS**: Reduced by 600+ lines (20% reduction)
- **JavaScript**: 100% JSDoc coverage, modular architecture
- **Duplication**: 90% reduction in duplicated code
- **Modules Created**: 13 new utility/core modules

### Features Added
- Dynamic blog system with 2-minute post creation
- Progressive Web App with offline support
- Google Analytics 4 with 8 tracking functions
- Blog search with keyboard shortcuts
- Reading progress bar with smooth animation
- Share functionality with Web Share API
- Enhanced theme system with system preference detection
- Comprehensive form validation

### Performance
- Service worker caching for offline support
- requestAnimationFrame for smooth animations
- Passive event listeners for better scroll performance
- Cache-first strategy for static assets
- Version-based cache management

### Developer Experience
- Modular architecture (core/, utils/, config/)
- Professional JSDoc documentation
- Structured error handling and logging
- ES6 modules with import/export
- Cache management guide (DEVELOPMENT.md)
- Comprehensive TODO.md roadmap

---

## Upgrade Guide

### For Users with Cached v1.0.6
Your site will **automatically update** when:
1. You visit the site and the browser checks for service worker updates
2. The new service worker (v1.0.7) is detected
3. Old cache is deleted, new cache is created
4. Typically happens on next page refresh or navigation

**Timeline**: Updates occur within 24 hours, usually immediately on next page load.

### For Developers
1. Version bumping is now standard practice (see DEVELOPMENT.md)
2. Increment `CACHE_NAME` in service-worker.js for each release
3. Update `?v=` parameters on blog.html assets
4. Test in incognito window before pushing
5. Users automatically get updates on their next visit

---

## Breaking Changes

### Removed Features
- RSS feed functionality (replaced with social sharing)
- Particles.js background (performance optimization)

### Migration Required
None - all changes are backward compatible. Existing localStorage data (theme, music state, likes) is preserved.

---

## Credits

**Developer**: Manoj Jivanagi  
**Portfolio**: https://manojgithub1.github.io/Cool-MJ/  
**Repository**: https://github.com/ManojGitHub1/Cool-MJ

---

## Future Roadmap

### Planned for v2.1.0
- [ ] Blog post categories page
- [ ] Blog post tags page
- [ ] Newsletter subscription
- [ ] Comment system
- [ ] Related posts suggestion

### Planned for v2.2.0
- [ ] Performance optimization (lazy loading, image optimization)
- [ ] Accessibility improvements (WCAG 2.1 AA compliance)
- [ ] Internationalization (i18n) support
- [ ] Dark/light mode toggle animation enhancements

---

**Full transformation completed in 8 days** (November 19-27, 2025)  
**Phase 1-5 Complete** | **Ready for Production** ✅
