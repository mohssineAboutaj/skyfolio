import { describe, it, expect } from "vitest"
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

describe("isCurrentPeriod", () => {
  it("is true only for periods ending in Present", () => {
    expect(isCurrentPeriod("2018 – Present")).toBe(true)
    expect(isCurrentPeriod("Jun 2024 – Jul 2025")).toBe(false)
  })
})
