import { describe, it, expect } from 'vitest'
import { hasCheckedInToday, addCheckIn, addUrgeEvent, computeStats } from './state.js'
import { defaultState } from './storage.js'

describe('check-in guard', () => {
  it('reports not checked in for empty state', () => {
    expect(hasCheckedInToday(defaultState(), '2026-07-26')).toBe(false)
  })
  it('adds a check-in when none exists today', () => {
    const s = addCheckIn(defaultState(), 'steady', '2026-07-26')
    expect(s.checkIns).toEqual([{ date: '2026-07-26', mood: 'steady' }])
    expect(hasCheckedInToday(s, '2026-07-26')).toBe(true)
  })
  it('does not add a second check-in on the same day', () => {
    const once = addCheckIn(defaultState(), 'steady', '2026-07-26')
    const twice = addCheckIn(once, 'tempted', '2026-07-26')
    expect(twice.checkIns).toHaveLength(1)
    expect(twice.checkIns[0].mood).toBe('steady')
  })
})

describe('urge events', () => {
  it('logs a completed urge event', () => {
    const s = addUrgeEvent(defaultState(), true, '2026-07-26T20:00:00.000Z')
    expect(s.urgeEvents).toEqual([{ timestamp: '2026-07-26T20:00:00.000Z', completed: true }])
  })
  it('logs an incomplete urge event', () => {
    const s = addUrgeEvent(defaultState(), false, '2026-07-26T20:00:00.000Z')
    expect(s.urgeEvents[0].completed).toBe(false)
  })
})

describe('computeStats', () => {
  it('counts only completed urges within the last 7 days', () => {
    const now = new Date(2026, 6, 26, 12, 0)
    let s = defaultState()
    s.streak = { current: 4, longest: 9, lastResetDate: null, lastIncrementDate: '2026-07-26' }
    s = addCheckIn(s, 'steady', '2026-07-25')
    s = addCheckIn(s, 'tempted', '2026-07-26')
    s = addUrgeEvent(s, true, new Date(2026, 6, 26, 1, 0).toISOString())   // this week, completed
    s = addUrgeEvent(s, false, new Date(2026, 6, 26, 2, 0).toISOString())  // this week, not completed
    s = addUrgeEvent(s, true, new Date(2026, 6, 10, 2, 0).toISOString())   // old, completed
    const stats = computeStats(s, now)
    expect(stats).toEqual({ current: 4, longest: 9, totalCheckIns: 2, urgesThisWeek: 1 })
  })
  it('excludes urges survived before the most recent slip', () => {
    const now = new Date(2026, 6, 26, 18, 0)
    let s = defaultState()
    s = addUrgeEvent(s, true, new Date(2026, 6, 25, 10, 0).toISOString())  // before slip
    s = addUrgeEvent(s, true, new Date(2026, 6, 26, 10, 0).toISOString())  // before slip (same day, earlier)
    s.streak = { ...s.streak, lastSlipAt: new Date(2026, 6, 26, 14, 0).toISOString() }
    s = addUrgeEvent(s, true, new Date(2026, 6, 26, 16, 0).toISOString())  // after slip
    expect(computeStats(s, now).urgesThisWeek).toBe(1)
  })
  it('counts all in-week urges when there is no slip', () => {
    const now = new Date(2026, 6, 26, 18, 0)
    let s = defaultState()
    s = addUrgeEvent(s, true, new Date(2026, 6, 25, 10, 0).toISOString())
    s = addUrgeEvent(s, true, new Date(2026, 6, 26, 10, 0).toISOString())
    expect(computeStats(s, now).urgesThisWeek).toBe(2)
  })
})
