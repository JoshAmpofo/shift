import { useEffect, useState } from 'react'
import { loadState, saveState } from './storage.js'
import { todayKey, withinLastNDays } from './dates.js'
import { applyDailyIncrement, applySlip } from './streak.js'

export function hasCheckedInToday(state, todayKeyStr) {
  return state.checkIns.some((c) => c.date === todayKeyStr)
}

export function addCheckIn(state, mood, todayKeyStr) {
  if (hasCheckedInToday(state, todayKeyStr)) return state
  return { ...state, checkIns: [...state.checkIns, { date: todayKeyStr, mood }] }
}

export function addUrgeEvent(state, completed, isoTimestamp) {
  return { ...state, urgeEvents: [...state.urgeEvents, { timestamp: isoTimestamp, completed }] }
}

export function computeStats(state, now = new Date()) {
  const slipAt = state.streak.lastSlipAt ? new Date(state.streak.lastSlipAt).getTime() : null
  return {
    current: state.streak.current,
    longest: state.streak.longest,
    totalCheckIns: state.checkIns.length,
    urgesThisWeek: state.urgeEvents.filter(
      (e) =>
        e.completed === true &&
        withinLastNDays(e.timestamp, 7, now) &&
        (slipAt === null || new Date(e.timestamp).getTime() > slipAt)
    ).length
  }
}

export function useAppState() {
  const [state, setState] = useState(() => {
    const loaded = loadState()
    const migrated = { ...loaded, streak: applyDailyIncrement(loaded.streak, todayKey()) }
    saveState(migrated)
    return migrated
  })

  useEffect(() => { saveState(state) }, [state])

  const checkInToday = (mood) => setState((s) => addCheckIn(s, mood, todayKey()))
  const recordUrge = (completed) =>
    setState((s) => addUrgeEvent(s, completed, new Date().toISOString()))
  const slip = () =>
    setState((s) => ({ ...s, streak: applySlip(s.streak, todayKey(), new Date().toISOString()) }))

  return {
    state,
    checkedInToday: hasCheckedInToday(state, todayKey()),
    checkInToday,
    recordUrge,
    slip,
    stats: computeStats(state)
  }
}
