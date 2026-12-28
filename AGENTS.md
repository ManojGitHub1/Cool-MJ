# AGENTS.md — AI Development Rules for Cool-MJ

Cool-MJ is Manoj Jivanagi's first software project and holds significant sentimental value. Follow these rules in every session and phase.

## 1. Non-Negotiable Preservation Rules

- **Strictly preserve the original homepage and light-mode visual identity** (`index.html`, `css/pages/home.css`).
- **Preserve existing layout, typography, colors, artwork, clouds, animations, and personal touches.**
- **Retain both light and dark ("neon") themes** and smooth theme switching.
- **Do not redesign the homepage.** Only factual content updates (approved in Phase 4) and bug/reliability/accessibility fixes are allowed.
- **Preserve the custom `404.html` page** (path/analytics fixes only).
- **Preserve original image assets** (including `Sky.png`, referenced by `README.md`, and `Shri_Krishna.jpeg` on `index.html`).
- **Preserve existing useful code.** Remove only verified dead, obsolete, or explicitly approved unnecessary code.
- **Do not migrate frameworks** or introduce a CMS, database, backend, or bundler.
- **Do not add production dependencies** without explicit justification and product owner approval.

## 2. Scope Guardrails

- **In scope (add ONLY these 3 advanced features):**
  1. Professional project case studies
  2. Engineering journey
  3. Interactive system architecture integrated into project case studies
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
- Never force-push, rewrite history, delete `legacy-v1`, or push/deploy directly to `master` without explicit product owner approval.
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
- **Never send real Formspree contact form submissions** during testing.
- **Do not expose secrets or sensitive credentials.**

## 5. Verification Before Completing Any Phase

- Confirm zero JS syntax errors (`node --check` on modified files).
- Test every affected page on **desktop (`1280×800`)** and **mobile (`390×844`)** in both **light** and **dark** modes.
- Visually inspect the homepage against `docs/baseline-screenshots/` to guarantee zero unintended visual regressions.
- Check browser console errors, failed network requests, horizontal overflow, and fixed-widget overlap.
- Update `docs/HANDOFF.md` at the end of every phase.

## 6. Testing Artifact Management Policy

- **Never commit generated testing artifacts** (screenshots, browser metrics JSON, Lighthouse reports, console/network logs, temporary scripts, browser profiles, scratch outputs).
- Store all generated verification artifacts strictly **outside the Git repository** (e.g., conversation scratch directory or OS temp folder).
- Keep concise verified outcomes in `docs/HANDOFF.md` and return detailed reports in conversation.
- Preserve the original v1 baseline screenshots externally until final Phase 8 visual QA completes.
- Preserve failed-test evidence until the underlying issue is resolved; delete passing temporary artifacts after phase approval.
- Keep `.gitignore` narrowly scoped to temporary artifact patterns — never globally ignore production `images/`, `js/`, or `json/`.
