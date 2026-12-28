# Cool-MJ 2.0 — Handoff & Phase 2 Cleanup Inventory

> **Current Phase:** Phase 1 — Preservation & Engineering Foundation (Complete, Awaiting Review)  
> **Active Branch:** `develop`  
> **Baseline Commit:** `f019dab1213a2c4923053499fb77338a4cb31b14`  
> **Archival Tag:** `legacy-v1` → `f019dab1213a2c4923053499fb77338a4cb31b14`  
> **Production Branch:** `master` (untouched, synced with `origin/master`)  
> **Last Updated:** 2026-12-28

---

## 1. Completed in Phase 1

- Verified `master` clean and synced with `origin/master` (`f019dab1213a2c4923053499fb77338a4cb31b14`).
- Created annotated archival tag `legacy-v1` pointing to `f019dab1213a2c4923053499fb77338a4cb31b14`.
- Created and switched to development branch `develop` (not pushed, nothing deployed).
- Captured **29 baseline screenshots + `baseline-metrics.json`** in `docs/baseline-screenshots/` using isolated headless `Chrome/159.0.8154.113` bound strictly to `127.0.0.1:9222` (normal Chrome profile untouched):
  - **Desktop (`1280×800`)** and **Mobile (`390×844`)**
  - **Light** and **Dark** themes on `home`, `developer`, `projects`, `about`, `blog`, and `blog-post`
  - **Music widget:** collapsed (all pages) + expanded (desktop/mobile light & dark on `home`) + playlist (desktop dark on `home`)
- Verified zero console errors, zero JS exceptions, zero failed network requests, and zero broken images on baseline load.
- Visually & programmatically confirmed **mobile overlap bug**: on `390×844`, `#themeToggle` (`left: 296, right: 360`) overlaps `#music-widget` in both collapsed (`left: 30, right: 388`) and expanded (`left: 30, right: 370`) states.
- Created shared documentation: `AGENTS.md`, `docs/PROJECT_CONTEXT.md`, `docs/ROADMAP.md`, `docs/DECISIONS.md`, and this `docs/HANDOFF.md`.
- Left **all original application files and historical docs completely untouched**.

---

## 2. Phase 2 Cleanup Inventory (For Architectural Review — DO NOT Execute Yet)

### A. Blog System (Remove)

| Category | Item | Action in Phase 2 |
|---|---|---|
| **Data file** | `blog-posts.json` | Delete |
| **HTML page** | `pages/blog.html` | Replace with tiny static retirement/redirect stub (if Option A approved — see §4) OR delete (Option B) |
| **Stylesheet** | `css/pages/blog.css` (1,041 lines) | Delete |
| **Scripts** | `js/blog-init.js`, `js/blog-renderer.js` | Delete |
| **Nav links** | `pages/developer.html:76`, `pages/projects.html:67`, `pages/about.html:72`, `404.html:296` (`<a href="...blog.html">Blog</a>`) | Remove |
| **Copy / Schema** | `index.html:72` (`"blog posts"` in WebSite schema description) | Update wording (e.g., `"projects, case studies, and technical expertise"`) |
| **Meta config** | `js/config/meta-config.js` (`BLOG_META`, `blog:` key, `createBlogPostSchema`, `getBlogPostOpenGraph`, `getBlogPostTwitterCard`, their exports/globals) | Remove |
| **Constants** | `js/config/constants.js` (`BLOG` object) | Remove |
| **Sitemap** | `sitemap.xml:48-78` (listing + 3 stale 2024 post URLs) | Remove |
| **Robots** | `robots.txt:10` (`Disallow: /*.json$`) | Re-evaluate once `blog-posts.json` & `manifest.json` are retired (keep only if still desired for any future JSON) |
| **SW precache** | `service-worker.js` (`/pages/blog.html`, `/blog-posts.json`, `/css/pages/blog.css`, `/js/blog-renderer.js`, `/js/blog-init.js`) | Replaced entirely by kill-switch SW (see §3) |
| **Offline page** | `offline.html:143` (`"Liked blog posts are remembered"`) | Deleted with `offline.html` |
| **Client storage** | `blog_like_*` keys in visitors' `localStorage` | No code needed (harmlessly orphaned); optionally ignore |

### B. PWA & Service Worker (Retire Safely)

| Category | Item | Action in Phase 2 |
|---|---|---|
| **Service Worker** | `service-worker.js` | **Replace with minimal self-unregistering kill-switch** (DO NOT delete yet — see §3) |
| **SW Registration** | `js/script.js:406-435` | Replace with one-time cleanup call `navigator.serviceWorker.getRegistrations()` → `reg.unregister()` + `caches.delete(...)` OR let kill-switch handle update via a single `register()`? **Recommended:** leave registration removed AFTER keeping `register()` pointed at the kill-switch, OR better: browsers automatically check existing registered `/service-worker.js` URL on navigation and update to the kill-switch! Confirming in §3. |
| **Manifest file** | `manifest.json` | Delete |
| **Offline page** | `offline.html` | Delete |
| **Manifest links** | `index.html:32`, `pages/developer.html:20`, `pages/projects.html:19`, `pages/about.html:19`, `pages/blog.html:15` | Remove `<link rel="manifest" ...>` |
| **Theme-color meta** | `index.html:33`, `pages/developer.html:21`, `pages/projects.html:20`, `pages/about.html:20`, `pages/blog.html:16` | Remove if retiring PWA chrome (optional to retain for mobile address bar tint) |

### C. Analytics Trackers & Events (Simplify)

| File / Location | Current Event(s) | Phase 2 Action |
|---|---|---|
| `js/analytics/scroll-tracker.js` | `scroll` (25/50/75/90/100%) | **Delete file** & remove `<script>` tags from all 5 HTML pages |
| `js/analytics/error-tracker.js` | `exception` (`error`, `unhandledrejection`) | **Delete file** & remove `<script>` tags from all 5 HTML pages *(keep normal `try/catch` error handling in app code)* |
| `js/analytics/project-tracker.js` | `project_interaction` (keep), `project_image_view` (review/remove), `tech_stack_click` (unused selector `.tech-tag` — remove) | **Simplify** to track project link clicks (`view_code`, `live_demo`, future `case_study` / `resume_download`) only |
| `js/script.js:23-56` | `trackEnhancedPageView()` (duplicate manual `page_view`, sends `user_agent` & `screen_resolution`, sets `preferred_theme` user prop) | **Remove** (GA4 `gtag('config', ...)` already tracks pageviews automatically) |
| `js/script.js:100-195` | `FormTracker` (`form_start`, `form_field_complete`, `form_error`, premature `form_submit`) | **Remove** form funnel tracking entirely |
| `js/script.js:352-360` | `form_submit` event after Formspree success | **Remove** (or confirm whether product owner wants zero form tracking — scope says remove form funnel tracking) |
| `js/music.js:202-209, 224-235, 244-252, 261-269, 364-372, 455-461, 470-477, 485-492` | `music_play`, `music_pause`, `music_skip`, `music_playlist_view`, `music_complete`, `music_volume_change` | **Remove all 8** music `gtag()` calls |
| `js/core/theme-manager.js:171-176` | `theme_change` | **Remove** (or confirm with owner — not in simplified GA4 scope) |
| `js/blog-init.js:50-56, 116-118` | `blog_view`, `search` | **Removed with blog** |
| `404.html:303-308` | `page_not_found` (`gtag` never loaded on `404.html`) | **Remove** dead snippet |
| `index.html:36-44` & subpages `<head>` | Core `gtag.js` (`G-LR1FCJTJD0`) | **Keep** (remove `cookie_flags: 'SameSite=None;Secure'` mismatch or harmonize; privacy/consent reviewed in Phase 3) |

### D. Verified Unused Constants, Functions & Assets

- **`js/config/constants.js`:**
  - **Unused exports:** `APP_VERSION`, `STORAGE_KEYS`, `THEME`, `FORM`, `BLOG`, `CSS_CLASSES`, `HTTP_STATUS`, `PATTERNS`
  - **Unused/wrong `ELEMENTS` keys:** `THEME_TOGGLE` (unused), `FORM_STATUS` (`'formStatus'` vs HTML `id="form-status"`), `MUSIC_PLAYER` (`'musicPlayer'` vs HTML `music-widget`/`audio-player`)
  - **Used (keep):** `API`, `ANIMATION`, `MESSAGES`, `ELEMENTS.CONTACT_FORM`
- **`js/utils/dom.js`:**
  - **Unused exports:** `getElements`, `createElement`, `toggleClass`, `addClass`, `removeClass`, `hasClass`
  - **Used (keep):** `getElement`
- **`js/utils/validators.js`:**
  - **Unused exports:** `isValidLength`, `sanitizeHTML`, `isValidURL`, `isValidPhone`, `validateForm`
  - **Used (keep):** `isValidEmail`, `isNotEmpty`
- **`js/utils/logger.js`:**
  - **Unused exports:** `warn`, `debug`, `success`, `enableDebug`, `disableDebug`, `setPrefix`, `group`
  - **Used (keep):** `info`, `error` (by `js/music.js`)
- **Nonexistent image references to clean in Phase 2/3:**
  - `images/share-card.png` (case bug on `developer.html`, `projects.html`, `about.html` → fix to `ShareCard.png`)
  - `images/og-default.jpg`, `og-home.jpg`, `og-developer.jpg`, `og-projects.jpg`, `og-about.jpg`, `og-blog.jpg`, `profile.jpg`, `logo.png` in `js/config/meta-config.js` → point to `ShareCard.png` (or real future images)
- **Images to keep:** `Cloud.png`, `Mountain.webp`, `Manoj.png`, `ShareCard.png`, `Shri_Krishna.jpeg`, `favicon.ico`.
- **Image to review:** `Sky.png` (`981 KB` — used only in `README.md`, not on the website).
- **Selectors / misc bugs queued for cleanup:**
  - `.tech-tag` in `js/analytics/project-tracker.js` (no element uses this class)
  - `onclick="location.reload()"` in `blog-renderer.js` (deleted with blog)
  - `pages/about.html:121` SVG namespace typo (`w.org` → `w3.org`)
  - `pages/about.html:52`, `pages/blog.html:43`, `pages/projects.html:47` preconnect typo (`fonts.gstatic` → `fonts.gstatic.com`)
  - `pages/about.html` missing `?v=` query params on remaining JS scripts (remove obsolete `?v=` strategy once SW is retired, or standardize consistently)
  - `js/core/theme-manager.js` duplicate `destroy()` method (lines 67–76 vs 188–193)

### E. Dependencies & Files That Must Remain

- **HTML:** `index.html`, `pages/developer.html`, `pages/projects.html`, `pages/about.html`, `404.html` (+ optional stub `pages/blog.html`)
- **CSS:** `css/shared.css`, `css/base/{reset,variables}.css`, `css/layout/{header,navigation,footer}.css`, `css/components/{theme-toggle,music-widget}.css`, `css/pages/{home,developer,projects,about}.css`
- **JS:** `js/script.js`, `js/pages.js`, `js/music.js`, `js/core/theme-manager.js`, `js/meta-manager.js`, `js/config/{constants,meta-config}.js` (trimmed), `js/utils/{dom,logger,validators}.js` (trimmed or kept minimal), `js/analytics/project-tracker.js` (simplified)
- **External Integrations/CDNs:** AOS `2.3.1`, Boxicons `2.1.4`, Google Fonts, Flaticon icons (or local replacements later), Formspree (`xkgqgwoj`), simplified GA4 (`G-LR1FCJTJD0`)
- **SEO / Legal / Docs:** `robots.txt`, `sitemap.xml`, `LICENSE`, historical docs (`README.md`, `TODO.md`, `DEVELOPMENT.md`, `AUDIT-REPORT.md`, `CHANGELOG.md`), Phase 1+ docs (`AGENTS.md`, `docs/*`)

---

## 3. Safe Service Worker Retirement Strategy (Phase 2)

**Why not simply delete `service-worker.js`?**
Returning visitors have `cool-mj-v1.0.12` active in their browser. If `service-worker.js` returns `404`, browsers keep the old active SW running for days/weeks serving stale cached assets (including the deleted blog links and old CSS/JS!).

**Kill-switch retirement plan:**
1. **Replace `service-worker.js` with a minimal self-unregistering worker:**
   ```js
   self.addEventListener('install', () => {
     self.skipWaiting();
   });

   self.addEventListener('activate', (event) => {
     event.waitUntil(
       caches.keys()
         .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
         .then(() => self.registration.unregister())
         .then(() => self.clients.matchAll({ type: 'window' }))
         .then((clients) => {
           clients.forEach((client) => {
             client.navigate(client.url);
           });
         })
     );
   });
   ```
   - **Step 1 (`install`):** `skipWaiting()` forces immediate takeover.
   - **Step 2 (`activate`):** Deletes **every** cache entry created by `cool-mj-v1.0.x`, unregisters the service worker, and reloads open controlled tabs onto live network responses.
   - **No `fetch` listener** is attached, so it never intercepts or breaks network requests.
2. **In `js/script.js`:** Remove `navigator.serviceWorker.register(...)`. Optionally run a harmless one-time cleanup snippet (`if ('serviceWorker' in navigator) { ... }`) for visitors landing on subpages that didn't hit the kill-switch yet (or simply rely on the browser's automatic SW update check against `service-worker.js` — keeping the kill-switch registered only if needed, though browsers auto-check existing registrations on every navigation within scope).
   - *Safer detail:* Also explicitly clear caches on page load? Optional belt-and-suspenders: if `window.caches` exists and any key starts with `'cool-mj-'`, delete it.
3. **Remove `manifest.json`, `offline.html`, and all `<link rel="manifest">` tags.**
4. **Test transition locally:** Register old v1.0.12 SW on `127.0.0.1:8000` (from `legacy-v1`), swap in the kill-switch `service-worker.js`, reload, and verify in DevTools/CDP that:
   - `caches.keys()` is empty (`[]`)
   - `navigator.serviceWorker.getRegistrations()` is empty (`[]`)
   - All pages load cleanly from network with zero errors.
5. **Retention window:** Keep the kill-switch `service-worker.js` deployed on `master` for **at least 60–90 days** after v2.0 ships, then remove in a future maintenance commit.

---

## 4. Graceful Old Blog URL Handling (Options for Approval)

GitHub Pages does not support server-side HTTP 301 redirects. Two options for old URLs (`/Cool-MJ/pages/blog.html` and `/Cool-MJ/pages/blog.html?post=<slug>`):

- **Option A (Recommended): Minimal static retirement stub at `pages/blog.html`**
  - Lightweight themed page stating the blog has been retired in favor of engineering project case studies & journey.
  - Includes `<meta name="robots" content="noindex">`, canonical/refresh redirect (e.g., 3–5 seconds or instant link) to `projects.html`, matching light/dark theme styling.
  - Handles both `blog.html` and `blog.html?post=...` cleanly without showing a 404.
- **Option B: Delete `pages/blog.html` entirely**
  - Old links fall through to `404.html` (which lists active pages).

---

## 5. Risks & Unresolved Decisions

- **JioSaavn audio hotlinks (`js/music.js`):** 9 copyrighted commercial songs — legal & reliability risk. Must resolve licensing/source before Phase 5.
- **Mobile fixed-widget overlap (verified visually in Phase 1):** `#themeToggle` covers `#music-widget` at `390×844` in both collapsed & expanded states. Fix scheduled for Phase 5 (or pull minimal overlap fix earlier if approved).
- **GA4 privacy/consent:** Decide before Phase 3 whether to keep basic GA4, add Consent Mode v2 / banner, or switch to cookie-less analytics.
- **External profile links:** Verify `https://www.kaggle.com/manojjivanagi` (`404` on HEAD) and `https://medium.com/@manojjivanagi` (`403` on HEAD) manually in a normal browser before Phase 4.
- **`blog.html?post=...` mobile zoom-out (`innerWidth: 558` at `390px`):** Moot once blog is retired in Phase 2.
- **Pending approvals:** Old blog URL strategy (Option A vs. B), SW kill-switch retention window, `Sky.png` disposition, `theme_change` / `form_submit` GA4 events keep/remove.

---

## 6. Next Step

Await **ChatGPT and product owner review & approval** of this Phase 1 report and the pending decisions in `docs/DECISIONS.md`. **Do not start Phase 2 edits until approved.**
