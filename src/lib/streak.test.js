import { describe, it, expect } from 'vitest'
import { applyDailyIncrement, applySlip } from './streak.js'

const base = { current: 0, longest: 0, lastResetDate: null, lastIncrementDate: null }

describe('applyDailyIncrement', () => {
  it('increments once on a new day and updates longest', () => {
    const s = applyDailyIncrement(base, '2026-07-26')
    expect(s.current).toBe(1)
    expect(s.longest).toBe(1)
    expect(s.lastIncrementDate).toBe('2026-07-26')
  })
  it('is idempotent within the same day', () => {
    const once = applyDailyIncrement(base, '2026-07-26')
    const twice = applyDailyIncrement(once, '2026-07-26')
    expect(twice.current).toBe(1)
    expect(twice).toEqual(once)
  })
  it('does not lower longest when current is below it', () => {
    const s = { current: 2, longest: 10, lastResetDate: null, lastIncrementDate: '2026-07-25' }
    const next = applyDailyIncrement(s, '2026-07-26')
    expect(next.current).toBe(3)
    expect(next.longest).toBe(10)
  })
  it('does not mutate the input', () => {
    const input = { ...base }
    applyDailyIncrement(input, '2026-07-26')
    expect(input).toEqual(base)
  })
})

describe('applySlip', () => {
  const at = '2026-07-26T14:00:00.000Z'
  it('resets current to 0 and preserves longest', () => {
    const s = { current: 7, longest: 12, lastResetDate: null, lastIncrementDate: '2026-07-26' }
    const next = applySlip(s, '2026-07-26', at)
    expect(next.current).toBe(0)
    expect(next.longest).toBe(12)
    expect(next.lastResetDate).toBe('2026-07-26')
    expect(next.lastIncrementDate).toBe('2026-07-26')
  })
  it('records the exact slip moment as lastSlipAt', () => {
    const s = { current: 7, longest: 12, lastResetDate: null, lastIncrementDate: '2026-07-26' }
    expect(applySlip(s, '2026-07-26', at).lastSlipAt).toBe(at)
  })
  it('re-increments to 1 on the next day after a slip', () => {
    const slipped = applySlip({ current: 5, longest: 5, lastResetDate: null, lastIncrementDate: '2026-07-26' }, '2026-07-26', at)
    const nextDay = applyDailyIncrement(slipped, '2026-07-27')
    expect(nextDay.current).toBe(1)
  })
  it('stays at 0 when the app is reopened the SAME day after a slip', () => {
    const slipped = applySlip({ current: 5, longest: 5, lastResetDate: null, lastIncrementDate: '2026-07-26' }, '2026-07-26', at)
    const sameDayReopen = applyDailyIncrement(slipped, '2026-07-26')
    expect(sameDayReopen.current).toBe(0)
  })
})
