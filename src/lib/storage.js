export const STORAGE_KEY = 'shift.state.v1'

export function defaultState() {
  return {
    streak: { current: 0, longest: 0, lastResetDate: null, lastIncrementDate: null, lastSlipAt: null },
    checkIns: [],
    urgeEvents: []
  }
}

export function loadState() {
  const base = defaultState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return base
    const parsed = JSON.parse(raw)
    return {
      streak: { ...base.streak, ...(parsed.streak || {}) },
      checkIns: Array.isArray(parsed.checkIns) ? parsed.checkIns : base.checkIns,
      urgeEvents: Array.isArray(parsed.urgeEvents) ? parsed.urgeEvents : base.urgeEvents
    }
  } catch {
    return base
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage unavailable (quota/private mode) — degrade gracefully
  }
}
