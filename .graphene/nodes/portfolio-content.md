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
- (2026-12-12, branch refactor/skills-core-flag) Skills no longer have a numeric score; it was never shown on the site. Skill.core?: boolean marks the "Core stack" tab (filterSkillsByTab 'top' = skills with core, in data-file order). The resume PDF lists core skills first, then the rest, each in data-file order, so reorder lines in data/skills.data.ts to change it. utils/scoreToStars.ts and useGsap.animateScores were removed. Skills store getAll is typed Skill[], because `satisfies` keeps literal types and skills without `core` would lack the property. Core set at migration (former score >= 85): HTML, CSS, JavaScript, Vue.js, PHP, Git, VS Code, Cursor, Claude Code. Nuxt, Laravel, TypeScript and Node.js were NOT core then, although the hero/llms.txt call them core stack. <!-- id:c236 -->
