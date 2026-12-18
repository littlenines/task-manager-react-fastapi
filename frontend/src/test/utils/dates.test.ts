import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { formatDate, formatDue, getToday, isPast, parseDate } from "@/utils/dates"

describe.each([
  { zone: "Pacific/Auckland", offset: -780 },
  { zone: "America/Los_Angeles", offset: 480 },
])("dates in $zone", ({ zone, offset }) => {
  beforeEach(() => {
    vi.stubEnv("TZ", zone)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllEnvs()
  })

  it("runs in the time zone", () => {
    expect(new Date(2026, 11, 1).getTimezoneOffset()).toBe(offset)
  })

  it("keeps the same calendar day", () => {
    const date = parseDate("2026-12-01")!

    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([2026, 11, 1])
    expect(formatDate(date)).toBe("2026-12-01")
  })

  it("returns null for an invalid date", () => {
    expect(parseDate("not a date")).toBeNull()
  })

  it("formats a local date, also late in the evening", () => {
    expect(formatDate(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05")
  })

  it("returns today without the time", () => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 11, 10, 23, 59) })

    expect(getToday()).toEqual(new Date(2026, 11, 10))
  })

  it.each([
    ["2026-12-10", "Today"],
    ["2026-12-11", "Tomorrow"],
    ["2026-12-12", "Sat"],
    ["2026-12-16", "Wed"],
    ["2026-12-17", "17 Dec"],
    ["2027-12-12", "12 Dec 2027"],
    ["2028-02-29", "29 Feb 2028"],
    ["2026-12-02", "2 Dec"],
    ["2025-12-02", "2 Dec 2025"],
    ["not a date", null],
  ])("formats %s as %s", (due, label) => {
    expect(formatDue(due, new Date(2026, 11, 10))).toBe(label)
  })

  it.each(["2026-03-07", "2026-04-04", "2026-09-26", "2026-10-31"])(
    "does not skip or repeat a day when the clock changes after %s",
    (saturday) => {
      const today = parseDate(saturday)!
      const inDays = (days: number) => formatDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + days))

      expect(formatDue(inDays(0), today)).toBe("Today")
      expect(formatDue(inDays(1), today)).toBe("Tomorrow")
      expect(formatDue(inDays(2), today)).toBe("Mon")
    },
  )

  it("is past only before today", () => {
    const today = new Date(2026, 11, 10)

    expect(isPast("2026-12-09", today)).toBe(true)
    expect(isPast("2026-12-10", today)).toBe(false)
    expect(isPast("not a date", today)).toBe(false)
  })
})
