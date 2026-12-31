# Cool-MJ 2.0 - Finalized Scope & Roadmap

> **Status:** Cool-MJ `v2.0.0` deployed & tagged on `master` (`e13044e`); `v2.0.1` release candidate prepared on `develop` (not yet pushed, merged, tagged, or deployed)  
> **Last Updated:** 2026-12-31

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
| **Phase 2** | **Simplification & Cleanup** | Remove blog system (no stub/redirect), retire PWA via self-unregistering SW kill-switch, simplify GA4, remove verified dead code; verify SW migration & visual regression | **Done** (`9467e6a`) |
| **Phase 3** | **Core Functionality Improvements** | Remove committed test artifacts & add `.gitignore`, harden `ThemeManager` & contact form, replace runtime SEO with static HTML metadata, fix HTML/404 paths, Basic Consent Mode analytics gate, baseline accessibility; unpublished `develop` history later cleaned (`18d7bac`, tree identical to `9a6f910`) | **Done** (`18d7bac`) |
| **Phase 4** | **Professional Content Modernization** | Approved tagline (`"A Programmer with Purpose."`), role **Software Engineer I at Deloitte**, verified bio/skills/achievements, 4 featured projects + verified secondary projects, honest `.project-preview-card` fallbacks, minimal GA4 consent banner UI (`Reject`/`Accept` + `Privacy` footer link), verified social links, `© 2023–2026` *(public-safe résumé PDF pending)* | **Done** (`455b4a6`) |
| **Phase 5** | **Existing Music Player Refinement** | Refine existing player without redesign: SoundCloud-style light waveform, neon dark oscilloscope, safe Web Audio `AnalyserNode` with honest progress fallback, seek/volume/state/a11y improvements, mobile overlap fix (`#music-widget` vs `#themeToggle`) *(permanent audio-source licensing decision pending before Phase 8)* | **Done** (`25bd43e`) |
| **Phase 6** | **Project Case Studies & Interactive Architecture** | Completed Phase 5 correctives (dual-element Web Audio fallback + mobile playlist/consent overlap fix) + 4 evidence-based static case studies (`Bingflix`, `Insurance MLOps`, `Fitness Tracker`, `SKU Profitability`) with zero-dependency interactive SVG/HTML architecture & data-flow explorers, cropped PII-free SKU Power BI canvases, local diagrams, `.btn-case-study` navigation & `sitemap.xml` (8 URLs) | **Done** (`637abb0`) |
| **Phase 7** | **Engineering Journey & Developer Zone Integration** | Dedicated pure HTML/CSS chronological timeline (`pages/journey.html`, `css/pages/journey.css`, 11 verified milestones 2015–2026 & onward), integrated into `pages/developer.html` & `pages/about.html`, `sitemap.xml` (9 URLs), Phase 6 follow-up consistency checks (SKU `Profit %` wording, no-JS checks on remaining 3 case studies, asset metadata/license audit). **All 3 approved advanced features complete.** | **Done** (`90bab5b`) |
| **Phase 8** | **QA & Production Release** | **8A, 8A.1 & 8A.2 complete; `v2.0.0` deployed & tagged on `master` (`e13044e`).** Full QA, owner UX refinements, progressive `pjax-nav.js` continuous playback, immediate homepage `#music-widget` visibility at `scrollY=0`, Fluid Wave (light) & Dual Silk Wave (dark) visualizations, normal ASCII hyphen cleanup, README sync, and owner-confirmed licensing/diagram resolutions. | **Done (`e13044e`, `v2.0.0`)** |
| **v2.0.1** | **Discoverability & UI Polish** | Matched LeetCode footer button hover behavior with other social links (`a296dea`); improved homepage Developer Zone discoverability via early `.intro-portfolio-link` and enhanced `.explore-developer` card with dark-mode fill fix, WCAG AA contrast, no-AOS visibility, and reduced-motion support (`82cce6d`). | **v2.0.1 RC Prepared** |

---

## Verified Engineering Journey Milestones (2015–2026 - Draft for Phase 7)

> Concise factual inventory for **Phase 7**. No visual timeline is implemented yet, and no joining/graduation/promotion dates are invented.

- **Apr 2015:** Karate Black Belt (USKA)
- **Aug 2017:** Karate State Silver Medalist
- **Jul 2018:** Karate National Gold Medalist
- **Jan 2020:** PCMC Mayor's Trophy - 1st Place
- **2022–2026:** B.Tech in Computer Science and Engineering (Core), Vellore Institute of Technology, Vellore *(degree window only; no graduation status asserted)*
- **Jun 2023:** Cool-MJ - first software project launched
- **2023–2024:** ACM Senior Core (VIT Vellore) & Smart India Hackathon Team Vehicomm (PoC; no win claimed)
- **May–Sep 2024:** Full-Stack Healthcare / Fitness Tracker (`FitnessTracker`)
- **Aug 2024:** Infosys Springboard certification
- **Aug–Sep 2024:** E-Commerce Sales Analysis (`SQL-Python-Ecommerce-Project`)
- **Oct–Dec 2024:** App Development Intern, CropSky (VIT Business Incubator, Flutter)
- **Nov 2024–Sep 2025:** Bingflix V1 → V2 (`Movie-Recommendation-Bingflix`, crediting `dev1abhi`)
- **Jul 2025:** IBM Watsonx certification
- **2025:** Microsoft & LinkedIn certification
- **Nov 2025:** NVIDIA certification
- **Current (joining date not asserted):** Software Engineer I at Deloitte USI, Hyderabad

*Optional verified repository milestones for Phase 7 consideration:* `SmartAgriculture-IoT` (Apr 2025), `RAG-System` (Sep 2025), `Synapses-Emergency-Healthcare-System` (Nov 2025), `SkillBridge` (Apr 2026).
