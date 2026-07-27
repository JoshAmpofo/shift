export function applyDailyIncrement(streak, todayKeyStr) {
  if (streak.lastIncrementDate === todayKeyStr) return streak
  const current = streak.current + 1
  return {
    ...streak,
    current,
    longest: Math.max(streak.longest, current),
    lastIncrementDate: todayKeyStr
  }
}

export function applySlip(streak, todayKeyStr, slipAtIso) {
  return {
    current: 0,
    longest: streak.longest,
    lastResetDate: todayKeyStr,
    lastIncrementDate: todayKeyStr,
    lastSlipAt: slipAtIso
  }
}
