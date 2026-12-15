import { describe, it, expect } from "vitest"
import experiences from "~/data/experiences.data"
import projects from "~/data/projects.data"
import skills from "~/data/skills.data"
import { getPeriodDuration, isCurrentPeriod } from "~/utils/experiencePeriod"

/** "Jun 2024 – …" or "2018 – …" as a sortable timestamp. */
function startOf(period: string) {
  const start = period.split("–")[0]!.trim()
  return Date.parse(/^\d{4}$/.test(start) ? `1 Jan ${start}` : `1 ${start}`)
}

describe("experiences data", () => {
  it("has unique ids and no empty content", () => {
    const ids = experiences.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const { title, company, bullets } of experiences) {
      expect(title).toBeTruthy()
      expect(company).toBeTruthy()
      expect(bullets.length).toBeGreaterThan(0)
    }
  })

  it("has a readable duration for every finished role", () => {
    for (const { period } of experiences) {
      expect(isCurrentPeriod(period) || getPeriodDuration(period)).toBeTruthy()
    }
  })

  it("is ordered by start date, newest first", () => {
    const starts = experiences.map((e) => startOf(e.period))
    expect(starts).not.toContain(NaN)
    expect(starts).toEqual([...starts].sort((a, b) => b - a))
  })

  it("lists only technologies from the skills data", () => {
    const names: string[] = Object.values(skills).map((s) => s.name)
    for (const { stack = [] } of experiences) {
      for (const tech of stack) expect(names).toContain(tech)
    }
  })

  it("links only to visible projects", () => {
    const slugs = projects.filter((p) => p.visible).map((p) => p.slug)
    for (const { projectSlugs = [] } of experiences) {
      for (const slug of projectSlugs) expect(slugs).toContain(slug)
    }
  })
})
