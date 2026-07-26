# Shift MVP — Design Spec

**Date:** 2026-07-26
**Owner:** Joshua Ampofo Yentumi
**Source PRD:** `habit-app-mvp-prd.md`
**Status:** Approved for implementation

---

## 1. Summary

Shift is a local-first, installable PWA that interrupts a compulsive urge with a short
breathing game and rewards consistency with a streak. Single user, no backend, no accounts,
no network calls. Built with React + Vite + Tailwind, PWA via `vite-plugin-pwa`, tested with
Vitest + React Testing Library.

The one thing this MVP validates: does interrupting an urge with a short breathing exercise,
followed by a streak reward, feel effective and non-annoying?

## 2. Scope

### In scope (all four flows)
1. **Daily Check-In** — mood log, once per calendar day.
2. **Streak Tracker** — current + longest streak, "I slipped today" reset.
3. **Urge Button → Breathing minigame** — 4-4-4-4 box breathing, 2 minutes.
4. **Stats View** — plain-number cards: current streak, longest, total check-ins, urge events survived this week.

### Explicitly out of scope (do not build, even partially)
Content blocking, AI coaching, community/leaderboards, push notifications, accounts/login/cloud
sync, localization/pricing, analytics/telemetry. These are v2+ context only.

## 3. Architecture

Single-page React app, **no router**. A root `App` component holds a `view` state machine:

```
checkin  ->  home  ->  breathing  ->  home
                    ->  slipped    ->  home
                    ->  stats      ->  home
```

On mount: load state, run streak increment, then decide initial view (`checkin` if not checked
in today, else `home`).

### Module boundaries

| Module | Responsibility | Depends on |
|--------|----------------|------------|
| `src/lib/storage.js` | Load/save the single JSON blob to `localStorage`; return safe defaults when absent or malformed. | `localStorage` |
| `src/lib/dates.js` | Pure date helpers: `todayKey()`, `isSameCalendarDay()`, `withinLastNDays()`. | none |
| `src/lib/streak.js` | Pure streak reducers: `applyDailyIncrement(state, today)`, `applySlip(state, today)`. | `dates.js` |
| `src/lib/state.js` | `useAppState()` hook: holds blob, exposes derived values + actions, persists on mutation. | storage, dates, streak |
| `src/screens/CheckIn.jsx` | Mood selection screen. | state |
| `src/screens/Home.jsx` | Streak display + primary buttons. | state |
| `src/screens/Breathing.jsx` | Full-screen box-breathing pacer + countdown. | state |
| `src/screens/Slipped.jsx` | Neutral acknowledgment after reset. | state |
| `src/screens/Stats.jsx` | Number cards. | state |

Each `lib` unit is a pure function set testable without React. Screens are thin and receive
state + callbacks as props.

## 4. Data Model

Single `localStorage` key `shift.state.v1`, one JSON blob:

```json
{
  "streak": { "current": 0, "longest": 0, "lastResetDate": null, "lastIncrementDate": null },
  "checkIns": [ { "date": "2026-07-25", "mood": "steady" } ],
  "urgeEvents": [ { "timestamp": "2026-07-25T20:14:00Z", "completed": true } ]
}
```

`lastIncrementDate` is added to the PRD model to make the "increment once per calendar day"
rule idempotent across multiple opens in the same day. Everything else matches the PRD.

## 5. Key Logic

### Streak (literal PRD rule — decided)
- On app open: if `lastIncrementDate !== todayKey()`, then `current += 1`, set
  `lastIncrementDate = todayKey()`, and `longest = max(longest, current)`.
- **Skipping calendar days does NOT reset the streak.** This is a "days engaged with the app"
  counter, per the PRD's stated simplest approach — not strict consecutive-clean-days.
- `slip()` sets `current = 0`, `lastResetDate = todayKey()`, **preserves `longest`**, and
  clears `lastIncrementDate` to `null` so the next day's open re-increments from 0 → 1.

### Check-in guard
- `checkInToday(mood)` is a no-op / rejected if a check-in with `date === todayKey()` already
  exists. Cannot submit twice in the same calendar day.

### Breathing minigame
- 4-4-4-4 box breathing: 4s inhale, 4s hold, 4s exhale, 4s hold.
- Fixed **120-second** total with a visible countdown (mm:ss).
- Circle animates via CSS transform synced to the current phase; phase label shown
  ("Breathe in", "Hold", "Breathe out", "Hold").
- Finishing logs `{ timestamp, completed: true }`. Backing out early logs
  `{ timestamp, completed: false }`. User is never forced to finish.

### Stats
- Current streak, longest streak (from `streak`).
- Total check-ins = `checkIns.length`.
- Urge events survived this week = count of `urgeEvents` where `completed === true` and
  `withinLastNDays(timestamp, 7)`.

## 6. PWA Requirements

- `vite-plugin-pwa` with `registerType: 'autoUpdate'`, Workbox precache of the app shell.
- `manifest.json`: name, short_name "Shift", `display: standalone`, theme/background colors from
  the palette, 192px + 512px icons (maskable included).
- Fully offline after first load — **zero** network calls in app code.
- Installable to Android Chrome home screen, opens full-screen (no browser chrome).

## 7. Design Direction

- Calm, warm, non-clinical palette via Tailwind theme tokens (warm neutrals + soft green/amber;
  red reserved and muted, used only for the "slipped" button).
- Large tap targets (min ~64px height on primary buttons) for one-handed, stressed use.
- No text-heavy screens; each readable in under 5 seconds.

## 8. Testing Strategy

TDD (Vitest + React Testing Library). Test-first on the correctness-critical pure logic:

- `dates.js` — day-key formatting, same-day comparison, within-N-days windowing (incl. boundaries).
- `streak.js` — daily increment idempotency, longest tracking, slip reset preserving longest,
  re-increment after slip.
- `state.js` reducers — check-in dedup guard, urge event logging (completed true/false), stats
  weekly filter.
- Screens — light smoke tests (renders, primary button fires callback).

## 9. Acceptance Criteria (from PRD)

- [ ] Installs to Android Chrome home screen, opens full-screen.
- [ ] Works fully in airplane mode after first load.
- [ ] Streak persists across app restarts.
- [ ] Breathing exercise runs the full 2-minute cycle without lag/jank.
- [ ] Check-in cannot be submitted twice in the same calendar day.
- [ ] "I slipped today" resets streak but preserves longest.
- [ ] All data survives a phone restart (localStorage persistence).

## 10. Build Order

1. Scaffold Vite + React, add Tailwind, add `vite-plugin-pwa`, set up Vitest.
2. Build + test data/date/streak layer (TDD).
3. Home screen (streak + two buttons).
4. Check-in flow.
5. Breathing / urge flow.
6. Slipped reset flow.
7. Stats view.
8. Polish: palette, spacing, tap targets, icons, verify install + offline.

## 11. Notes for Future Versions (context only, do not build)

African-market pricing (mobile money, sub-$3/mo or one-time), Twi/local-language content,
offline-first retained, then content blocking or lightweight accountability. Affordability +
cultural relevance as the wedge, not feature parity.
