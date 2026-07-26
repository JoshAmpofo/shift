import { describe, it, expect } from 'vitest'
import { todayKey, isSameCalendarDay, withinLastNDays } from './dates.js'

describe('todayKey', () => {
  it('formats a date as local YYYY-MM-DD', () => {
    const d = new Date(2026, 6, 5, 23, 30) // Jul 5 2026 local
    expect(todayKey(d)).toBe('2026-07-05')
  })
})

describe('isSameCalendarDay', () => {
  it('is true for identical day-keys', () => {
    expect(isSameCalendarDay('2026-07-05', '2026-07-05')).toBe(true)
  })
  it('is false for different day-keys', () => {
    expect(isSameCalendarDay('2026-07-05', '2026-07-06')).toBe(false)
  })
})

describe('withinLastNDays', () => {
  const now = new Date(2026, 6, 26, 12, 0)
  it('includes a timestamp from today', () => {
    const ts = new Date(2026, 6, 26, 1, 0).toISOString()
    expect(withinLastNDays(ts, 7, now)).toBe(true)
  })
  it('includes a timestamp 6 days ago', () => {
    const ts = new Date(2026, 6, 20, 12, 0).toISOString()
    expect(withinLastNDays(ts, 7, now)).toBe(true)
  })
  it('excludes a timestamp 8 days ago', () => {
    const ts = new Date(2026, 6, 18, 11, 0).toISOString()
    expect(withinLastNDays(ts, 7, now)).toBe(false)
  })
})
