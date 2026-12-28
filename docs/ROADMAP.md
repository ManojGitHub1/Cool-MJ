# Cool-MJ 2.0 — Finalized Scope & Roadmap

> **Status:** Phase 2 complete (awaiting review & approval before Phase 3)  
> **Last Updated:** 2026-12-28

## Finalized Product Scope

### Preserve
- Original homepage (`index.html`) and light-mode visual identity
- Dark ("neon") mode and theme switching
- Original artwork, clouds, mountain, typography, and animations
- Custom `404.html` page

### Improve
- Existing music player (refine without redesigning/rebuilding): SoundCloud-style waveform in light mode, theme-specific visualization in dark mode, seek bar, volume controls, transitions, keyboard accessibility, and mobile sizing
- Contact form validation, reliability, and submission experience
- Project showcases, real screenshots, and meaningful demo actions
- Professional biography, experience, skills, achievements, résumé, and links
- Current role: **Software Engineer I at Deloitte**

### Add (ONLY these three advanced features)
1. **Professional project case studies**
2. **Engineering journey**
3. **Interactive system architecture** integrated into project case studies

### Simplify
- **Google Analytics (GA4):** basic traffic insights, project link clicks, and future résumé downloads; review privacy & consent requirements
- **SEO:** accurate static metadata, social previews, canonical URLs, sitemap, and structured data
- Existing code and configuration

### Remove
- Entire blog system (including search, likes, sharing, reading progress)
- PWA installation (`manifest.json`, `<link rel="manifest">`, `theme-color` if unneeded)
- Offline caching and service worker functionality (via **safe retirement kill-switch**)
- Detailed error telemetry (retain normal JS error handling)
- Form funnel tracking
- Music interaction analytics
- Scroll-depth tracking
- Verified dead code and obsolete references

### Explicitly Out of Scope
- Developer terminal
- AI chatbot
- Developer playground
- CMS
- Database
- Dedicated backend
- Framework migration
- Any additional advanced features

---

## Approved Phase-wise Roadmap

| Phase | Name | Key Objectives | Status |
|---|---|---|---|
| **Phase 1** | **Preservation & Foundation** | Git archival tag `legacy-v1`, `develop` branch, desktop/mobile light/dark baseline screenshots, shared docs (`AGENTS.md`, `docs/*`), Phase 2 cleanup inventory & SW retirement strategy | **Done** (`c26bf26`) |
| **Phase 2** | **Simplification & Cleanup** | Remove blog system (no stub/redirect), retire PWA via self-unregistering SW kill-switch, simplify GA4, remove verified dead code; verify SW migration & visual regression | **In Review** |
| **Phase 3** | **Core Functionality Improvements** | Fix `ThemeManager` duplicate `destroy()` & storage guards, contact form UX/re-submit/validation reliability, `MetaManager` cleanup & static SEO alignment (`ShareCard.png`, `canonical`, `404.html` paths, `fonts.gstatic.com`, `w3.org`), accessibility baseline, GA4 Enhanced Measurement & privacy/consent review | Pending Approval |
| **Phase 4** | **Professional Content Modernization** | Update role (**Software Engineer I at Deloitte**), bio, experience, skills, achievements, résumé link/download tracking, real project screenshots, meaningful demo actions, verified social links, copyright year | Pending |
| **Phase 5** | **Existing Music Player Refinement** | Refine existing player without redesign: SoundCloud-style light waveform, theme-specific dark visualization, seek bar, volume UX, transitions, keyboard accessibility, mobile layout/overlap fix, audio-source licensing resolution | Pending |
| **Phase 6** | **Project Case Studies & Interactive Architecture** | Add structured project case studies with integrated interactive system architecture diagrams (zero heavy dependencies) | Pending |
| **Phase 7** | **Engineering Journey & Developer Zone Integration** | Add engineering journey timeline and integrate seamlessly with Developer Zone navigation & theme styling | Pending |
| **Phase 8** | **QA & Production Release** | Full desktop/mobile light/dark visual regression check against `docs/baseline-screenshots/`, link/SEO/a11y/performance verification, merge `develop` → `master`, GitHub Pages deploy, post-deploy verification | Pending |
