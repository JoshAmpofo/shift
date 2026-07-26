export function todayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isSameCalendarDay(aKey, bKey) {
  return aKey === bKey
}

export function withinLastNDays(isoTimestamp, n, now = new Date()) {
  const then = new Date(isoTimestamp).getTime()
  const cutoff = now.getTime() - n * 24 * 60 * 60 * 1000
  return then >= cutoff && then <= now.getTime()
}
