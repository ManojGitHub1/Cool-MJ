# AGENTS.md - AI Development Rules for Cool-MJ

Cool-MJ is Manoj Jivanagi's first software project and holds significant sentimental value. Follow these rules in every session and phase.

## 1. Non-Negotiable Preservation Rules

- **Strictly preserve the original homepage and light-mode visual identity** (`index.html`, `css/pages/home.css`).
- **Preserve existing layout, typography, colors, artwork, clouds, animations, and personal touches.**
- **Retain both light and dark ("neon") themes** and smooth theme switching.
- **Do not redesign the homepage.** Only factual content updates (approved in Phase 4) and bug/reliability/accessibility fixes are allowed.
- **Approved homepage tagline:** `"A Programmer with Purpose."` - MUST keep the original `<span class="pro">Pro</span>` styling unchanged.
- **Preserve the custom `404.html` page** (path/analytics fixes only).
- **Preserve original image assets** (including `Sky.png`, referenced by `README.md`, and `Shri_Krishna.jpeg` on `index.html`).
- **Preserve existing useful code.** Remove only verified dead, obsolete, or explicitly approved unnecessary code.
- **Do not migrate frameworks** or introduce a CMS, database, backend, or bundler.
- **Do not add production dependencies** without explicit justification and product owner approval.

## 2. Scope Guardrails

- **In scope (add ONLY these 3 advanced features):**
  1. Professional project case studies (for the 4 featured projects below)
  2. Engineering journey
  3. Interactive system architecture integrated into project case studies
- **Curated portfolio lineup (approved in Phase 4):**
  - **4 Featured Projects:** Bingflix (`Movie-Recommendation-Bingflix`), Vehicle Insurance Fraud Detection (`Vehicle-Insurance-MLOPS-Project`), Full-Stack Healthcare/Fitness Tracker (`FitnessTracker`), SKU-Level Profitability Analysis (`SKU-Profitability-Insights-PowerBI`).
  - **Secondary Projects:** Cool-MJ (first project, live site), plus verified secondary repos (`SQL-Python-Ecommerce-Project`, `FitKitty`, `DartFrogApp` backend prototype).
- **Explicitly out of scope (do NOT build):**
  - Developer terminal
  - AI chatbot
  - Developer playground
  - CMS, database, or dedicated backend
  - Framework migration
  - Any additional unapproved features

## 3. Git & Release Workflow

- **Production branch:** `master` (deployed to GitHub Pages).
- **Archival baseline:** Annotated tag `legacy-v1` points to baseline commit `f019dab1213a2c4923053499fb77338a4cb31b14`.
- **Active development branch:** `develop`.
- **Explicit product owner approval is required before ANY `git push`, merge to `master`, or production deployment.**
- Never force-push, rewrite published history, delete `legacy-v1`, delete `backup/develop-pre-cleanup` without approval, or push/deploy directly to `master` without explicit product owner approval.
- Do not modify historical docs (`AUDIT-REPORT.md`, `CHANGELOG.md`, `TODO.md`, `DEVELOPMENT.md`) to retroactively rewrite past findings as current facts.

## 4. Engineering Standards

- Stack: HTML5, CSS3 (custom properties), Vanilla ES6+ JavaScript, GitHub Pages, Formspree, simplified GA4.
- Prefer small, targeted edits over broad refactors.
- Always guard `localStorage` access with `try/catch` and DOM element queries with null checks.
- Avoid introducing raw `innerHTML` with untrusted data and avoid inline event handlers (`onclick=...`).
- Respect `prefers-reduced-motion` and maintain keyboard accessibility & ARIA labels.
- Keep local vs. GitHub Pages subpath (`/Cool-MJ/`) compatibility in mind for every URL and asset reference.
- **Never delete `service-worker.js` directly** during Phase 2; use the self-unregistering, `cool-mj-`-scoped retirement kill-switch (no `fetch` handler, no forced page reload) documented in `docs/DECISIONS.md` and `docs/HANDOFF.md`.
- **Blog is permanently retired** (no `pages/blog.html`, no retirement stub, no redirect). Old blog URLs fall through to `404.html`.
- **Minimal analytics policy:** GA4 (`G-LR1FCJTJD0`) is strictly fail-closed behind Basic Consent Mode (`js/analytics/analytics-consent.js` + `css/components/consent-banner.css`): default disabled with zero GA4 requests until explicit consent, equal-weight `Reject`/`Accept` buttons, subtle footer `Privacy` trigger, and only essential signals (page views, basic visitor/device insights, `.btn-project` link clicks, and future résumé downloads). Never restore error telemetry, form-funnel, music-interaction, scroll-depth, or theme-change tracking.
- **Never send real Formspree contact form submissions** during testing.
- **Do not expose secrets, credentials, or private student/contact info** (e.g., do not embed uncropped SKU Power BI PNGs showing `22BCE2311`, do not publish the outdated résumé PDF, and never reproduce flagged credentials).
- **Writing style - normal ASCII hyphens only:** Use normal ASCII hyphens (`-`) in documentation, copy, and code comments. Do not introduce Unicode em-dashes (`U+2014`), HTML em-dash entities, or escaped em-dash sequences.

## 5. Verification Before Completing Any Phase

- Confirm zero JS syntax errors (`node --check` on modified files).
- Test every affected page on **desktop (`1280×800`)** and **mobile (`390×844`)** in both **light** and **dark** modes.
- Visually inspect the homepage against the external v1 baseline archive (`C:\Users\MANOJ\Cool-MJ-Baseline-Archive\baseline-screenshots`) to guarantee zero unintended visual regressions.
- Check browser console errors, failed network requests, horizontal overflow, and fixed-widget overlap.
- Update `docs/HANDOFF.md` at the end of every phase.

## 6. Testing Artifact Management Policy

- **Never commit generated testing artifacts** (screenshots, browser metrics JSON, Lighthouse reports, console/network logs, temporary scripts, browser profiles, scratch outputs).
- Store all generated verification artifacts strictly **outside the Git repository** (e.g., conversation scratch directory or OS temp folder).
- Keep concise verified outcomes in `docs/HANDOFF.md` and return detailed reports in conversation.
- Preserve the original v1 baseline screenshots externally (`C:\Users\MANOJ\Cool-MJ-Baseline-Archive\baseline-screenshots`) until final Phase 8 visual QA completes.
- Preserve failed-test evidence until the underlying issue is resolved; delete passing temporary artifacts after phase approval.
- Keep `.gitignore` narrowly scoped to temporary artifact patterns - never globally ignore production `images/`, `js/`, or `json/`.
