import { expect, test } from "@playwright/test"
import experiences from "../../data/experiences.data"

test.describe("experience section", () => {
  test("every role is part of the prerendered HTML", async ({ request }) => {
    const html = await (await request.get("/")).text()
    // Check before the payload script, so only rendered markup counts
    const markup = html.slice(0, html.indexOf("__NUXT_DATA__"))
    for (const job of experiences) expect(markup).toContain(job.company)
  })

  test("expands and collapses", async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (error) => errors.push(error.message))
    await page.goto("/")

    const section = page.locator("#experience")
    const roles = section.locator("article:visible")
    await section.scrollIntoViewIfNeeded()
    await expect(roles).toHaveCount(3)

    await section.getByRole("button", { name: /Show all/ }).click()
    await expect(roles).toHaveCount(experiences.length)

    await section.getByRole("button", { name: "Show less" }).click()
    await expect(roles).toHaveCount(3)
    await expect(section).toBeInViewport()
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
