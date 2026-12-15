---
type: subsystem
summary: Static data files + Pinia stores feeding home sections, projects list/detail pages, and the jsPDF resume generator
entry_points:
  - data/projects.data.ts
  - stores/projects.ts
  - pages/projects/[slug].vue
  - pages/projects/index.vue
  - utils/portfolioSeo.ts
  - composables/useResumePDF.ts
covers:
  - data/**
  - stores/**
  - pages/**
  - components/*Component.vue
  - components/ProjectPreviewCard.vue
  - composables/useResumePDF.ts
  - utils/statistics.ts
  - utils/portfolioSeo.ts
  - types/general.ts
last_commit: 7a62e83
---

- Statistics are fetched at build time: StatisticsComponent uses useAsyncData('portfolio-statistics') so values land in _payload.json and visitors never call GitHub/WakaTime. Fetchers in composables/StatisticsCompasables.ts return null on any failure (8s timeout) and the card is then omitted. Optional runtimeConfig.githubToken (env NUXT_GITHUB_TOKEN) authenticates the GitHub call. Numbers only refresh on redeploy. The lines stat is labelled 'Estimated Lines of Code' (hours x 150) by user choice. Birth date field was removed from AboutInfo; phone is intentionally kept but only used in the resume PDF. <!-- id:daa0 -->
- (PR #28, branch fix/seo-static-rendering-404) Projects pages render fully at build time: index.vue derives the filtered list via computed in setup; [slug].vue throws createError({statusCode:404, fatal:true}) for unknown slugs and sets per-project og:image/og:url plus BreadcrumbList and CreativeWork schema (buildProjectSchema/absoluteSiteUrl in utils/portfolioSeo.ts). Branches cut from master before #28 merges still have the old onMounted list and pages/404.vue. <!-- id:d8c0 -->
- (PR #32) GitHub/WakaTime fetchers moved from composables/StatisticsCompasables.ts to utils/statistics.ts; tests now at tests/unit/utils/statistics.test.ts (real) and tests/unit/utils/statisticsMockApi.test.ts (mock-only, slated for removal in #26). <!-- id:63c3 -->
- (2026-12-12, branch feat/skills-ai-tools) Skills live in data/skills.data.ts, keyed by slug, tagged with categories from data/skillsTab.data.ts. Codex was merged into the openai skill, now named "OpenAI (ChatGPT / Codex)". Claude Code (simple-icons:claude, ai) and VS Code (simple-icons:visualstudiocode, tools) were added. New simple-icons are picked up automatically by the @nuxt/icon client bundle scan of data/**. Skill names must be unique (tests/unit/data/skills.data.test.ts). The skills list also feeds the resume PDF via the skills store. <!-- id:8bad -->
- (2026-12-12, PR #39 + feat/core-stack-skills) Skills have no numeric score; it was never shown on the site. Skill.core?: boolean marks the "Core stack" tab (filterSkillsByTab 'top' = skills with core, in data-file order). The resume PDF lists core skills first, then the rest, each in data-file order, so reorder lines in data/skills.data.ts to change it. utils/scoreToStars.ts and useGsap.animateScores were removed. Skills store getAll is typed Skill[], because `satisfies` keeps literal types and skills without `core` would lack the property. Core set (user-approved, matching the hero/llms.txt stack): HTML, CSS, JavaScript, TypeScript, Vue.js, Nuxt.js, PHP, Laravel, Node.js, Git, VS Code, Cursor, Claude Code. <!-- id:b93a -->
- (2026-12-12, branch feat/add-doyon-project) Adding a project: an entry in data/projects.data.ts (description in "Problem / Role / Built / Outcome" form), and images in public/images/projects/<slug>/. image.png is the card cover and og:image, and screenshot-N.png files fill the detail gallery. Cards and the gallery crop to a near-square frame, so a landscape cover with the content centered works best; portrait phone screenshots get cropped. Prerender routes and the sitemap pick new slugs up automatically. Featured projects appear in the home ProjectsComponent swiper (3 visible, autoplay). LOCAL GOTCHA: @nuxt/image uses the netlify provider, so in `nuxt dev` and on a local static serve every project image is blank (/.netlify/images 404s). To preview, run `netlify dev` (http://localhost:1995), or in Playwright route **/.netlify/images** to the file in public/ named by the `url` query param. Doyon (private Flutter repo mohssineAboutaj/doyon) uses screenshots from its own harness (test/screenshots, SHOT_SCALE=2.75 gives 1080x2280) and a 1600x1000 cover composed from them with Playwright. OweTrack (visible:false) is an older React take on the same debt-tracker idea. <!-- id:a6f7 -->
- (2026-12-15, issue #42, branch feat/experience-section) Work experience is its own home section, components/ExperienceComponent.vue (#experience, between Skills and Projects), no longer an About tab. All roles are always shown, ordered by start date, newest first; the user rejected a "Show all" button. Use secondary, not primary, for text on the dark background: primary (blue darken3) has poor contrast there. Card subtitles truncate on phones beyond about 42 characters. <!-- id:9b4a -->
- (2026-12-15, PR #43) The user wants UI built from Vuetify components (v-card, v-list, v-chip, v-btn), not plain HTML such as <ul>. Gotchas: the VCardTitle/VCardSubtitle defaults in vuetify.config.ts are merged with, not replaced by, a local `class`, so their mb-4 and text-capitalize need a scoped !important override; a v-card inside a timeline needs rounded="0" or its corners clip the content. (Issue #47) Experience is separate from About: data/experiences.data.ts, stores/experiences.ts, type Experience, own unit and e2e tests. Stack names come from skills.data.ts and projectSlugs must name visible projects. The content was checked against the project pages and each role's private repo (die Berater, Fity, Koooralive and Hunterwind are all Laravel/Filament); do not add facts that neither supports. The same data feeds the resume PDF. Confirmed by the user on 2026-12-15: freelancing started in 2018 (also CAREER_START_YEAR and the years claim in info.data.ts), Digitalmania, CheckinPro, Me Travel, Fatura, Argons and Agendaline (2021, no project page) were real clients, and every named company in the section (Flowxtra, die Berater, Koooralive, Fity, Hunterwind) was a freelance client. <!-- id:4071 -->
