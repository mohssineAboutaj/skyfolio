---
type: subsystem
summary: Nuxt 4 SSG portfolio shell: app.vue, toolbar/drawer, useAppShell, deployed to Netlify from release branch
entry_points:
  - nuxt.config.ts
  - app.vue
  - composables/useAppShell.ts
  - netlify.toml
covers:
  - app.vue
  - error.vue
  - components/App*.vue
  - composables/useAppShell.ts
  - composables/useScrollToSection.ts
  - utils/toolbar.ts
  - data/navLinks.data.ts
  - nuxt.config.ts
  - netlify.toml
  - vuetify.config.ts
  - plugins/**
last_commit: 7a62e83
edges:
  - to: portfolio-content type: depends_on reason: nuxt.config prerender routes built from data/projects.data.ts
---

- 404 handling: there is no pages/404.vue; root error.vue renders 404/other errors (noindex) inside its own v-app with AppToolbar, and useAppShell.showHomeBtn is driven by useError(). On Netlify the nitro netlify_static preset emits _redirects `/* /404.html 404`, which serves real 404 status; a local plain `nuxt generate` does NOT emit _redirects (use NITRO_PRESET=netlify_static to reproduce). Do not add a /* -> /200.html rule to netlify.toml. public/.htaccess is Apache-only and unused. <!-- id:e6b7 -->
- Bundle/perf (PR for #22): jsPDF is dynamically imported inside useResumePDF.generatePDF(); Nuxt still emits <link rel="prefetch"> for that chunk (idle, non-blocking), which is expected. Hero avatar in HeaderComponent uses one srcset (150/250/300/500w) with sizes "(max-width: 1279.98px) 150px, 250px" and CSS-sized .hero-avatar; do not reintroduce useDisplay() for sizing: Vuetify SSR renders mobile breakpoints, so desktop used to download two avatars and preload the wrong one. devtools enabled only when NODE_ENV !== production. <!-- id:7382 -->
- (PR #32) useAppShell state is useState-backed (keys app-shell:drawer, app-shell:generating-pdf, app-shell:active-link); the title is derived from route.path by utils/toolbarTitle.ts getToolbarTitle() (issue #44: the toolbar renders before the page during SSR, so a page must never set shell state; the settings store was removed). Nav links live in data/navLinks.data.ts. Active nav item = `activeLink === link.value` (Link has no isCurrent). Section scrolling goes through useScrollToSection(), and toolbar height through utils/toolbar.ts getToolbarHeight(); do not re-add inline `.v-toolbar` clientHeight lookups. <!-- id:0000 -->
- (PR #33) public/.htaccess, BADGE_CONFIGURATION.md, CI_SETUP.md and .github/CI_DOCUMENTATION.md are removed; docs/CI.md is the single CI/deploy doc (branches, workflows, Netlify, env vars NUXT_GITHUB_TOKEN / NUXT_OG_IMAGE_SECRET). npm is the only package manager; .gitignore ignores yarn/pnpm/bun lockfiles. playwright-core and @types/jspdf were removed from package.json. <!-- id:f96b -->
- (PR #35) Google Analytics is consent-gated: nuxt-gtag initMode "manual"; useAnalyticsConsent() (useState + localStorage key skyfolio:analytics-consent) calls initialize() via nuxtApp.runWithContext on Accept (initialize uses useHead, which fails outside app context in click handlers) and disableAnalytics() on Decline. ConsentBanner is mounted in app.vue and error.vue; the footer 'Cookie settings' button resets the choice. Drawer v-list-items must not get :value (it renders role=option without a listbox, an axe critical); keep the divider outside v-list. <!-- id:fb19 -->
- Netlify site 'skyfolioo' (id 6c966052-f3b4-4109-afdb-8ae1221112f0, prod branch release) is linked locally via .netlify/state.json and the netlify CLI is logged in. As of 2026-11-19 git-triggered deploys do NOT happen: pushes to release start no build, and a build triggered with `netlify api createSiteBuild` fails at 'preparing repo' with 'Host key verification failed / Could not read from remote repository' (Netlify lost access to the GitHub repo; needs relinking in Netlify UI). The last successful deploys (2026-09-30) were CLI deploys with no commit_ref. Inspect deploys with `netlify api listSiteDeploys`. <!-- id:e1f1 -->
- (2026-12-12) @nuxtjs/seo v6 bundles two new modules: nuxt-ai-ready and nuxt-skew-protection. nuxt-ai-ready generates a .md twin for every prerendered page, llms-full.txt and __ai-ready/pages.json; it keeps the hand-written public/llms.txt. It also adds `Content-Signal: search=yes, ai-input=yes` to robots.txt and _headers rules with malformed paths (/projects/x.md/_payload.json; upstream bug, harmless). nuxt-skew-protection writes _nuxt/builds/latest.json and meta, and logs a SQLite ExperimentalWarning at generate. The .md output was checked: the phone number is not leaked. Build warnings 'css.devSourcemap deprecated' and chunk size come from dependencies, not our config. <!-- id:704e -->
- (2026-12-12) The resume download is no longer in AppToolbar or AppDrawer. It lives in the HeaderComponent hero socials row as an outlined secondary v-btn (prepend-icon mdi-download, text "Resume", aria-label "Download resume"), placed after "Hire me" (user's choice: icon + label). It uses useAppShell().handleDownloadResume and isGeneratingPDF for its loading state. The drawer "Actions" list now holds only Hire me. The e2e resume test clicks the hero button and runs on both desktop and mobile. <!-- id:2980 -->
