import { describe, it, expect, beforeEach } from 'vitest'
import { STORAGE_KEY, defaultState, loadState, saveState } from './storage.js'

beforeEach(() => localStorage.clear())

describe('defaultState', () => {
  it('has zeroed streak and empty logs', () => {
    const s = defaultState()
    expect(s.streak).toEqual({ current: 0, longest: 0, lastResetDate: null, lastIncrementDate: null, lastSlipAt: null })
    expect(s.checkIns).toEqual([])
    expect(s.urgeEvents).toEqual([])
  })
})

describe('loadState', () => {
  it('returns defaults when nothing stored', () => {
    expect(loadState()).toEqual(defaultState())
  })
  it('returns defaults when stored JSON is malformed', () => {
    localStorage.setItem(STORAGE_KEY, '{not json')
    expect(loadState()).toEqual(defaultState())
  })
  it('fills missing keys over defaults', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ streak: { current: 3 } }))
    const s = loadState()
    expect(s.streak.current).toBe(3)
    expect(s.streak.longest).toBe(0)
    expect(s.checkIns).toEqual([])
  })
})

describe('saveState + loadState round-trip', () => {
  it('persists and reloads state', () => {
    const s = defaultState()
    s.streak.current = 5
    s.checkIns.push({ date: '2026-07-26', mood: 'steady' })
    saveState(s)
    expect(loadState()).toEqual(s)
  })
})
