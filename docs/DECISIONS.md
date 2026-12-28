# Cool-MJ 2.0 — Product & Architecture Decisions

> Decision log recording approved product, scope, and technical decisions.  
> **Last Updated:** 2026-12-28

| ID | Date | Decision | Rationale | Status |
|---|---|---|---|---|
| **ADR-001** | 2026-12-28 | **Stay Vanilla (HTML5, CSS3, ES6+ JS, GitHub Pages)** | Preserves simplicity, zero build step, fast maintenance, and fidelity to the original project. No framework migration or bundler. | Approved |
| **ADR-002** | 2026-12-28 | **Zero unapproved production dependencies** | Keep bundle lean and long-term maintainable. Any future dependency requires written justification and product owner approval. | Approved |
| **ADR-003** | 2026-12-28 | **Preserve homepage & light-mode identity verbatim** | Cool-MJ is the owner's first project and carries sentimental value. No redesign of `index.html`, artwork, clouds, typography, or light-mode palette. Both light and dark themes retained. | Approved |
| **ADR-004** | 2026-12-28 | **Archive baseline at Git tag `legacy-v1`, develop on `develop`** | Protects the unmodified v1 commit (`f019dab1213a2c4923053499fb77338a4cb31b14`) permanently while isolating v2.0 work from `master`. | Implemented |
| **ADR-005** | 2026-12-28 | **Retire blog system completely** | Eliminates stale content, broken Share button, dead SEO slugs, and maintenance overhead. Replace with higher-signal engineering case studies and journey. | Approved (Phase 2) |
| **ADR-006** | 2026-12-28 | **Old blog URLs handled by normal `404.html` (no stub, no redirect)** | Product owner finalized complete blog removal: delete `pages/blog.html` without a retirement page, redirect, archive, or migration. Historical blog files remain in Git history and `legacy-v1`. | Approved (Final) |
| **ADR-007** | 2026-12-28 | **Retire PWA & offline caching via kill-switch `service-worker.js`** | Simply deleting `service-worker.js` leaves returning visitors stuck on cached v1.0.12 assets. A minimal self-unregistering, `cool-mj-`-scoped cache-clearing `service-worker.js` (no `fetch` handler, no forced page reload) safely migrates existing clients. Retain at its original URL until sustained GA4/hosting evidence shows legacy SW traffic is negligible. | Approved (Final) |
| **ADR-008** | 2026-12-28 | **Simplify GA4 to essential signals only** | Retain standard GA4 page views, basic visitor/traffic/device insights, and meaningful project link click tracking (plus future résumé downloads). Remove error telemetry, form-funnel, custom `form_submit`, music-interaction, theme-change, blog, and redundant enhanced page-view/raw user-agent tracking. No cookie consent banner in Phase 2 (review GA4 dashboard settings & privacy in Phase 3). | Approved (Final) |
| **ADR-009** | 2026-12-28 | **Limit new advanced features to exactly 3** | Only (1) Project Case Studies, (2) Engineering Journey, and (3) Interactive System Architecture inside case studies. Terminal, chatbot, playground, CMS, DB, backend explicitly excluded. | Approved |
| **ADR-010** | 2026-12-28 | **Refine existing music player rather than rebuild** | Preserves original UX while upgrading waveform visualization per theme, seek/volume UX, keyboard accessibility, and mobile sizing. | Approved (Phase 5) |
| **ADR-011** | 2026-12-28 | **Keep generated testing artifacts outside the Git repo** | Supersedes committing `docs/baseline-screenshots/` and `docs/phase2-screenshots/`. Baseline evidence is preserved externally until Phase 8 QA; `.gitignore` prevents accidental commits of future screenshots/logs/profiles. | Approved (Final) |
| **ADR-012** | 2026-12-28 | **Preserve historical docs untouched** | `README.md`, `TODO.md`, `DEVELOPMENT.md`, `AUDIT-REPORT.md`, and `CHANGELOG.md` remain as historical artifacts; current truth lives in `AGENTS.md` and `docs/`. | Implemented |

| **ADR-013** | 2026-12-28 | **Preserve `Sky.png` and `Shri_Krishna.jpeg`** | `Sky.png` is referenced by `README.md`; `Shri_Krishna.jpeg` is part of the original homepage artwork/identity and must remain unchanged. | Approved (Final) |

| **ADR-014** | 2026-12-28 | **Replace runtime `MetaManager` with pure static HTML SEO** | With only 4 static indexable pages, dynamic JS meta rewriting was redundant and broke OG images/schemas. Static HTML metadata works without JS execution and removes 2 JS modules (`-619` lines). | Implemented |
| **ADR-015** | 2026-12-28 | **Basic Consent Mode gating for GA4 (default disabled)** | `js/analytics/analytics-consent.js` prevents `gtag.js` from loading or firing events until explicit consent is granted. No visible banner/settings control is rendered until product owner approves the UI proposal. | Implemented (UI Pending Approval) |

## Pending Product Owner Decisions

1. **Unpublished `develop` Git history cleanup (from Phase 3):**
   - Approve whether to rewrite unpublished local `develop` commits (after creating a local backup branch) to strip the `10.85 MB` of removed test screenshots/JSON before the first push.
2. **Consent banner / settings UI proposal (Phase 3 follow-up):**
   - Approve minimal Accept/Reject/Manage consent interface design before wiring it to `window.coolMjAnalytics`.
3. **GA4 & Formspree dashboard manual actions:**
   - Disable unnecessary GA4 Enhanced Measurement streams and review Formspree spam/notification/origin settings.
4. **Music audio source licensing (Phase 5):**
   - Current `js/music.js` hotlinks 9 copyrighted commercial songs from JioSaavn CDN (`aac.saavncdn.com`). Decide whether to switch to royalty-free/self-hosted audio, Creative Commons tracks, or an approved alternative before Phase 5.
5. **External social links & résumé PDF (Phase 4):**
   - Confirm status of Kaggle (`404` on HEAD) and Medium (`403` on HEAD) profile links, plus résumé PDF path/host.
6. **Kill-switch `service-worker.js` eventual removal criteria:**
   - Do not remove on a fixed calendar assumption alone. Remove only after: (a) extended production operation on `master`, (b) verifying via hosting/analytics metrics or returning-client checks that traffic from legacy v1.0.x cached clients is negligible, and (c) explicit product owner approval.
