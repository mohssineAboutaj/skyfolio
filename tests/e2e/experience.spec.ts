import { expect, test } from "@playwright/test"
import experiences from "../../data/experiences.data"

test.describe("experience section", () => {
  test("every role is part of the prerendered HTML", async ({ request }) => {
    const html = await (await request.get("/")).text()
    // Check before the payload script, so only rendered markup counts
    const markup = html.slice(0, html.indexOf("__NUXT_DATA__"))
    for (const job of experiences) expect(markup).toContain(job.company)
  })

  test("shows every role without errors", async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (error) => errors.push(error.message))
    await page.goto("/")

    const section = page.locator("#experience")
    await section.scrollIntoViewIfNeeded()
    await expect(section.locator("article:visible")).toHaveCount(
      experiences.length,
    )
    expect(errors).toEqual([])
  })

  test("a role links to its project", async ({ page }) => {
    await page.goto("/")
    await page
      .locator("#experience")
      .getByRole("link", { name: "Flowxtra" })
      .click()
    await expect(page).toHaveURL(/\/projects\/flowxtra$/)
  })
})
