import { expect, test, type Page } from "@playwright/test"
import info from "../../data/about/info.data"
import projects from "../../data/projects.data"

const visibleProjects = projects.filter((p) => p.visible)
const sampleProject = visibleProjects[0]!

/** Collect uncaught page exceptions so each test can assert there were none. */
function trackPageErrors(page: Page) {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  return errors
}

test.describe("home page", () => {
  test("renders the hero and statistics without errors", async ({ page }) => {
    const errors = trackPageErrors(page)
    const response = await page.goto("/")

    expect(response?.status()).toBe(200)
    await expect(page.locator("h1").first()).toHaveText(info.fullName)

    const statistics = page.locator("#statistics")
    await statistics.scrollIntoViewIfNeeded()
    await expect(statistics.getByText("Projects Count")).toBeVisible()
    await expect(statistics.getByText("Experience in Years")).toBeVisible()

    expect(errors).toEqual([])
  })

  test("toolbar tab scrolls to its section", async ({ page, isMobile }) => {
    test.skip(isMobile, "toolbar tabs are hidden on small screens")
    await page.goto("/")

    await page.locator(".v-toolbar .v-tab", { hasText: "Skills" }).click()

    const toolbarHeight = await page
      .locator(".v-toolbar")
      .evaluate((el) => el.clientHeight)
    await expect
      .poll(() =>
        page
          .locator("#skills")
          .evaluate((el) => Math.round(el.getBoundingClientRect().top)),
      )
      .toBeLessThanOrEqual(toolbarHeight + 2)
  })

  test("about tabs keep visible labels at the md breakpoint", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "sets its own desktop viewport")
    await page.setViewportSize({ width: 1024, height: 800 })
    await page.goto("/")
    const about = page.locator("#about")
    for (const label of ["Information", "Education", "Certificates"]) {
      await expect(about.locator(".v-tab").getByText(label)).toBeVisible()
    }
  })

  test("downloads the resume PDF from the hero", async ({ page }) => {
    await page.goto("/")

    const downloadPromise = page.waitForEvent("download")
    await page
      .locator("#home")
      .getByRole("button", { name: "Download resume" })
      .click()
    const download = await downloadPromise

    expect(download.suggestedFilename()).toMatch(/^Resume_.+\.pdf$/)
  })

  test("mobile drawer Hire me goes to contacts", async ({ page, isMobile }) => {
    test.skip(!isMobile, "drawer navigation is mobile only")
    await page.goto("/projects")

    await page.getByRole("button", { name: "Menu" }).click()
    const drawer = page.locator(".v-navigation-drawer")
    await expect(drawer).toBeVisible()
    await drawer.getByText("Hire me").click()

    await expect(page).toHaveURL(/\/#contacts$/)
    await expect(page.locator("#contacts")).toBeVisible()
  })
})

test.describe("projects", () => {
  test("project list is part of the prerendered HTML", async ({ request }) => {
    const response = await request.get("/projects")
    expect(response.status()).toBe(200)

    const html = await response.text()
    for (const project of visibleProjects) {
      expect(html, `link to ${project.slug}`).toContain(
        `href="/projects/${project.slug}"`,
      )
    }
  })

  test("filters by project type", async ({ page }) => {
    await page.goto("/projects")
    const cards = page.locator(".project-card")
    await expect(cards).toHaveCount(visibleProjects.length)

    const type = sampleProject.types[0]!
    await page.locator(".v-tab", { hasText: type }).click()

    const expected = visibleProjects.filter((p) => p.types.includes(type))
    await expect(cards).toHaveCount(expected.length)
  })

  test("project page shows details and SEO tags", async ({ page }) => {
    const errors = trackPageErrors(page)
    const response = await page.goto(`/projects/${sampleProject.slug}`)

    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle(new RegExp(sampleProject.title))
    await expect(
      page.locator(".v-card-title", { hasText: sampleProject.title }).first(),
    ).toBeVisible()
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      new RegExp(`/projects/${sampleProject.slug}$`),
    )

    expect(errors).toEqual([])
  })

  test("gallery slides and thumbnails keep one size", async ({ page }) => {
    // Doyon mixes a landscape cover with portrait screenshots. The Netlify
    // image service is not available here, so serve the original files.
    await page.route("**/.netlify/images**", async (route) => {
      const source = new URL(route.request().url()).searchParams.get("url")!
      const { pathname } = new URL(source, "http://localhost")
      await route.fulfill({ path: `public${decodeURIComponent(pathname)}` })
    })
    await page.goto("/projects/doyon", { waitUntil: "load" })

    for (const gallery of [".main-gallery", ".nav-gallery"]) {
      const images = page.locator(`${gallery} .v-img`)
      await expect(images.first()).toBeVisible()
      await expect(
        page.locator(`${gallery} .v-img__img`).nth(1),
      ).toBeVisible()

      const sizes = await images.evaluateAll((elements) =>
        elements.map((el) => {
          const { width, height } = el.getBoundingClientRect()
          return { width: Math.round(width), height: Math.round(height) }
        }),
      )
      expect(sizes.length).toBeGreaterThan(1)
      expect(sizes[0]!.height).toBeGreaterThan(0)
      for (const size of sizes) expect(size).toEqual(sizes[0])
    }
  })

  test("clicking a card opens the project page", async ({ page }) => {
    await page.goto("/projects")
    await page.locator(".project-card").first().click()
    await expect(page).toHaveURL(/\/projects\/[^/]+$/)
  })
})

test.describe("not found", () => {
  for (const path of ["/this-page-does-not-exist", "/projects/not-a-real-project"]) {
    test(`${path} returns 404 with the error page`, async ({ page }) => {
      const response = await page.goto(path)

      expect(response?.status()).toBe(404)
      await expect(page.getByText("Page not found")).toBeVisible()

      await page.getByRole("button", { name: "Go to home" }).click()
      await expect(page).toHaveURL(/\/$/)
      await expect(page.locator("h1").first()).toHaveText(info.fullName)
    })
  }
})

test.describe("hydration", () => {
  const pages = [
    { path: "/", title: info.fullName },
    { path: "/projects", title: "Projects" },
    { path: `/projects/${sampleProject.slug}`, title: sampleProject.title },
  ]

  for (const { path, title } of pages) {
    test(`${path} hydrates without mismatches`, async ({ page, request }) => {
      const mismatches: string[] = []
      page.on("console", (message) => {
        if (/hydration/i.test(message.text())) mismatches.push(message.text())
      })

      const html = await (await request.get(path)).text()
      const toolbar = html.slice(html.indexOf("v-toolbar-title"))
      expect(toolbar.slice(0, 300)).toContain(title)

      await page.goto(path, { waitUntil: "load" })
      await expect(page.locator(".v-toolbar-title")).toHaveText(title)
      await page.waitForTimeout(1000)
      expect(mismatches).toEqual([])
    })
  }
})
