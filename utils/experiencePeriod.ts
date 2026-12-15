const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")

/** Month count since year 0, or null when the text is not "Mon YYYY". */
function toMonthIndex(text: string): number | null {
  const [month = "", year = ""] = text.trim().split(" ")
  const index = MONTHS.indexOf(month)
  return index === -1 || !/^\d{4}$/.test(year) ? null : Number(year) * 12 + index
}

export function isCurrentPeriod(period: string): boolean {
  return /present$/i.test(period.trim())
}

/**
 * Length of a finished "Mon YYYY – Mon YYYY" period, counting both end months.
 * Null for other periods: ongoing ones would go stale in the prerendered HTML.
 */
export function getPeriodDuration(period: string): string | null {
  const [start, end] = period.split("–").map(toMonthIndex)
  if (start == null || end == null || end < start) return null

  const total = end - start + 1
  const years = Math.floor(total / 12)
  const months = total % 12
  return [
    years && `${years} ${years === 1 ? "yr" : "yrs"}`,
    months && `${months} ${months === 1 ? "mo" : "mos"}`,
  ]
    .filter(Boolean)
    .join(" ")
}

/** Ongoing roles first, otherwise keeping the given order. */
export function currentFirst<T extends { period: string }>(roles: T[]): T[] {
  return [
    ...roles.filter((role) => isCurrentPeriod(role.period)),
    ...roles.filter((role) => !isCurrentPeriod(role.period)),
  ]
}
