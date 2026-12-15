import { describe, it, expect } from "vitest"
import experiences from "~/data/experiences.data"
import projects from "~/data/projects.data"
import skills from "~/data/skills.data"
import { getPeriodDuration, isCurrentPeriod } from "~/utils/experiencePeriod"

/** "Jul 2025" -> sortable number; ongoing roles sort first. */
function endOf(period: string) {
  if (isCurrentPeriod(period)) return Infinity
  return Date.parse(`1 ${period.split("–")[1]!.trim()}`)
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

  it("is ordered by end date, newest first", () => {
    const ends = experiences.map((e) => endOf(e.period))
    expect(ends).toEqual([...ends].sort((a, b) => b - a))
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
