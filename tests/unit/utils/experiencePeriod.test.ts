import { describe, it, expect } from "vitest"
import experiences from "~/data/about/experience.data"
import projects from "~/data/projects.data"
import { getPeriodDuration, isCurrentPeriod } from "~/utils/experiencePeriod"

describe("getPeriodDuration", () => {
  it("counts both end months", () => {
    expect(getPeriodDuration("Jun 2024 – Jul 2025")).toBe("1 yr 2 mos")
    expect(getPeriodDuration("Mar 2025 – May 2025")).toBe("3 mos")
    expect(getPeriodDuration("Jan 2023 – Dec 2024")).toBe("2 yrs")
    expect(getPeriodDuration("Jan 2025 – Jan 2025")).toBe("1 mo")
  })

  it("returns null for ongoing, year-only or reversed periods", () => {
    expect(getPeriodDuration("2018 – Present")).toBeNull()
    expect(getPeriodDuration("Jun 2024 – Present")).toBeNull()
    expect(getPeriodDuration("2018 – 2020")).toBeNull()
    expect(getPeriodDuration("May 2025 – Mar 2025")).toBeNull()
  })
})

describe("experience data", () => {
  it("has a readable duration for every finished role", () => {
    for (const { period } of experiences) {
      expect(isCurrentPeriod(period) || getPeriodDuration(period)).toBeTruthy()
    }
  })

  it("links only to visible projects", () => {
    const slugs = projects.filter((p) => p.visible).map((p) => p.slug)
    for (const { projectSlug } of experiences) {
      if (projectSlug) expect(slugs).toContain(projectSlug)
    }
  })
})
