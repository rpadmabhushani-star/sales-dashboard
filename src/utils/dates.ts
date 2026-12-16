const DAY_MS = 24 * 60 * 60 * 1000

// Dates are "YYYY-MM-DD" strings. Using UTC avoids time zone surprises.
const toMs = (day: string) => Date.parse(`${day}T00:00:00Z`)
const toDay = (ms: number) => new Date(ms).toISOString().slice(0, 10)

export interface DateRange {
  from: string
  to: string
}

// The period of the same length that ends the day before `from`
export function previousRange(from: string, to: string): DateRange | null {
  if (!from || !to || from > to) return null

  const days = (toMs(to) - toMs(from)) / DAY_MS + 1
  const prevTo = toMs(from) - DAY_MS
  const prevFrom = prevTo - (days - 1) * DAY_MS

  return { from: toDay(prevFrom), to: toDay(prevTo) }
}