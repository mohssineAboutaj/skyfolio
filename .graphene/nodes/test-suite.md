---
type: subsystem
summary: Vitest unit tests (tests/unit) and Playwright e2e against the generated site (tests/e2e); CI in .github/workflows/test.yml
entry_points:
  - vitest.config.ts
  - playwright.config.ts
  - scripts/serve-static.mjs
  - tests/e2e/site.spec.ts
  - .github/workflows/test.yml
covers:
  - tests/**
  - vitest.config.ts
  - playwright.config.ts
  - scripts/serve-static.mjs
  - .github/workflows/**
last_commit: 7a62e83
---

- Type checking: `npm run typecheck` (nuxi typecheck with vue-tsc + typescript devDeps) covers app code AND tests/, with noUncheckedIndexedAccess on, so `arr[0].x` in tests needs `arr[0]!.x`. data/skills.data.ts uses `satisfies Record<string, Skill>` (not a Record annotation) so `skills.php.name` etc. stay non-optional. Typecheck is not yet wired into CI (planned in issue #26). <!-- id:62fa -->
- (PR #34) E2E = Playwright (@playwright/test devDep, playwright.config.ts) in tests/e2e/site.spec.ts, run against .output/public served by scripts/serve-static.mjs (missing paths -> 404.html with status 404, like Netlify). Workflow: `NITRO_PRESET=netlify_static npm run generate` then `npm run test:e2e`; `npx playwright install chromium` once. Projects 'desktop' and 'mobile' (Pixel 7); desktop-only/mobile-only cases use test.skip(isMobile). Vitest includes only tests/unit/**. Project detail pages never reach networkidle (swiper autoplay); wait for 'load'. <!-- id:59e8 -->
- (PR #34) CI is a single .github/workflows/test.yml (push/PR on master and release): job 'Typecheck and unit tests' (npm run typecheck --if-present, coverage table in GITHUB_STEP_SUMMARY) and job 'Build and e2e tests' (generate with netlify_static preset + NUXT_GITHUB_TOKEN from secrets.GITHUB_TOKEN, then Playwright). pr-check.yml was removed. nitro.prerender.failOnError is true and /.netlify/ is in prerender.ignore, because the crawler follows Netlify Image CDN preload URLs that 404 at build time. <!-- id:137a -->
- As of master 7a62e83 (2026-11-19) all improvement PRs #28-#35 are merged; issues #20-#27 closed. Required CI job names are now 'Typecheck and unit tests' and 'Build and e2e tests' (old 'Run Tests' / 'Code Quality Check' no longer exist). Branch protection is not enabled on master. <!-- id:b149 -->
- (2026-12-12 deps upgrade) Vitest 5 rejects vi.mock() nested inside functions. tests/mocks/nuxt.mock.ts and vuetify.mock.ts now call vi.mock at module top level, with the mock objects built in vi.hoisted() (a hoisted value cannot be `export const`-ed directly, so they are destructured and re-exported). The mocks register on import; setupNuxtMocks/setupVuetifyMocks are kept as no-ops for existing call sites. vitest.config deps.optimizer.web was renamed to deps.optimizer.client. TypeScript must stay on 6.x: TS 7 (Go-native) has no lib/tsc, so vue-tsc / nuxi typecheck crash with ERR_PACKAGE_PATH_NOT_EXPORTED. npm-check-updates -u will keep proposing TS 7; reject it until vue-tsc supports it. A Playwright bump needs `npx playwright install chromium` again, or every e2e test fails with 'Executable doesn't exist'. <!-- id:5493 -->
- Local prod build without disturbing a running `nuxt dev`: copy the repo (rsync without node_modules/.nuxt/.output/.git) to a scratch dir and symlink node_modules. Also set `buildDir` to a dir inside the copy (e.g. ".nuxt-gen") in the copy's nuxt.config. Otherwise generate builds into the shared real node_modules/.cache/nuxt, and a stale cache makes every prerendered route 500 with 'Package import specifier "#internal/nuxt/paths" is not defined'. <!-- id:195f -->
- (2026-12-15) In a scratch-copy build (see observation 195f) set buildDir to ".nuxt", not another name: tsconfig.json references .nuxt/tsconfig.json and the Vite transform fails with "Tsconfig not found" otherwise. Delete the copy afterwards, since rsync also copies .env. <!-- id:4402 -->
