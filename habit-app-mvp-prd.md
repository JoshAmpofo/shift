# Product Requirements Document: Shift — Weekend MVP

**Owner:** Joshua Ampofo Yentumi
**Purpose of this doc:** Hand-off spec for Claude Code to build a working, installable MVP in one build session.
**Scope discipline:** This PRD intentionally excludes features that would blow the timeline. If it's not in "In Scope," don't build it — flag it for v2 instead of adding it.

---

## 1. Problem Statement

People trying to break compulsive pornography/attention habits need an in-the-moment intervention when an urge hits — something that interrupts the loop and redirects energy for a few minutes, framed as a game rather than a clinical/shame-based tool. Existing apps (Quittr, Fortify, Brainbuddy) are subscription-priced ($10–40/mo), Western-therapeutic in tone, and not built for lower-income or African markets. This MVP is a **personal-use prototype** to validate whether the core loop (urge → game → relief → streak) actually feels good enough to use daily, before any monetization or market positioning work happens.

## 2. Goals

- Ship a working, installable app **tonight**, usable on the builder's own phone immediately.
- Validate one thing: does interrupting an urge with a short game/breathing exercise, followed by a streak reward, feel effective and non-annoying?
- Zero backend, zero accounts, zero payment — pure single-user local-first app.

## 3. Non-Goals (explicitly out of scope for this build)

- ❌ Content blocking / site or app blocking
- ❌ AI coaching, chatbot, or personalized plans
- ❌ Community features, leaderboards, social accountability
- ❌ Push notifications / scheduled reminders
- ❌ User accounts, login, cloud sync
- ❌ Multi-language support, localization, mobile money pricing
- ❌ Analytics/telemetry of any kind

All of the above are legitimate v2+ ideas (especially African-market differentiation — local language, low-cost pricing, mobile money) but are explicitly **not** part of this build. Do not implement them even partially.

## 4. Target Platform

**Installable Progressive Web App (PWA)**, mobile-first (optimized for a single Android phone screen, since that's the target test device), built with React + Vite.

Requirements:
- Must pass PWA installability criteria (manifest.json, service worker, HTTPS-servable) so it can be added to the home screen and opens full-screen like a native app.
- Must work fully offline after first load — no network calls, no external APIs.
- All data persisted locally via `localStorage` (simple key-value is sufficient at this scale — no need for IndexedDB).

## 5. Core User Flows (build these, in this priority order)

### Flow 1 — Daily Check-In (highest priority)
- On opening the app, if the user hasn't checked in today, show a simple check-in screen: "How are you feeling today?" with 3–5 tappable mood options (e.g., 🟢 Steady / 🟡 Tempted / 🔴 Struggling).
- Selecting a mood logs it with today's date and returns to the home screen.
- If already checked in today, skip straight to home screen.

### Flow 2 — Streak Tracker (highest priority)
- Home screen prominently shows current streak (consecutive days since last logged "relapse" or reset).
- A single, unmissable but non-shameful button: **"I slipped today"** — tapping it resets the streak to 0 and logs the date, no guilt-tripping copy, just a neutral acknowledgment screen ("That's okay. Every day is a new start.") before returning home.
- Show longest streak achieved, alongside current streak.

### Flow 3 — Urge Button → Minigame (highest priority)
- A large, easy-to-hit button on the home screen: **"I need this right now"**.
- Tapping it launches a full-screen breathing pacer: an expanding/contracting circle synced to a 4-4-4-4 box breathing pattern (4s inhale, 4s hold, 4s exhale, 4s hold), running for a fixed 2 minutes, with a visible countdown.
- At the end, show a short affirming message and a button to return home. Log that an "urge event" occurred (just a count + timestamp, used for the stats view).

### Flow 4 — Basic Stats View (lower priority, build if time allows)
- A simple screen (accessible via a small icon, not the main flow) showing: current streak, longest streak, total check-ins, total urge events survived this week.
- No charts required — plain numbers in cards is enough for MVP.

## 6. Data Model (all in localStorage, single JSON blob is fine)

```json
{
  "streak": {
    "current": 0,
    "longest": 0,
    "lastResetDate": null
  },
  "checkIns": [
    { "date": "2026-07-25", "mood": "steady" }
  ],
  "urgeEvents": [
    { "timestamp": "2026-07-25T20:14:00Z", "completed": true }
  ]
}
```

- `completed: false` should be logged if the user backs out of the breathing exercise early — don't force them to finish, but do track it honestly for the stats view.
- Streak increments automatically: if today's date is not yet reflected and no reset happened, increment `current` once per new calendar day the app is opened (simplest approach — no need for a background job).

## 7. Design Direction

- Calm, non-clinical, non-gamer-neon aesthetic — this should feel like a breathing app crossed with a habit tracker, not a shame-based recovery app or a flashy arcade game.
- Muted, warm color palette (avoid harsh reds except sparingly for the "slipped" button).
- Large tap targets — this will be used one-handed, often in a stressed moment, so buttons must be big and impossible to mis-tap.
- No text-heavy screens. Every screen should be readable in under 5 seconds.

## 8. Acceptance Criteria (how we know it's done)

- [ ] App installs to home screen on Android Chrome and opens full-screen (no browser chrome visible)
- [ ] Works fully with phone in airplane mode after first load
- [ ] Streak persists correctly across app restarts
- [ ] Breathing exercise runs the full 2-minute cycle without lag or visual jank
- [ ] Check-in cannot be submitted twice in the same calendar day
- [ ] "I slipped today" resets streak but preserves longest streak record
- [ ] All data survives a phone restart (localStorage persistence confirmed)

## 9. Build Order (suggested, for a single evening session)

1. Scaffold React + Vite project, configure PWA manifest + service worker
2. Build data layer (localStorage read/write helpers, date logic for streaks)
3. Build home screen (streak display + two main buttons)
4. Build check-in flow
5. Build breathing pacer / urge flow
6. Build "slipped" reset flow
7. Build stats view (if time remains)
8. Polish: colors, spacing, tap targets, test install-to-home-screen on real device

## 10. Notes for Future Versions (do not build now, just context)

Once the personal MVP is validated through daily self-use, the next version should explore: African-market pricing (likely mobile-money-based, sub-$3/month or one-time purchase), Twi/local-language content, offline-first design retained (important for lower-connectivity areas), and only then content blocking or lightweight community/accountability features. Positioning should lean into affordability and cultural relevance as the wedge against Quittr/Fortify/Brainbuddy, not feature parity.

### v2 idea — Lifetime "urges survived" counter (effort metric)

**Problem it solves:** The streak measures *abstinence* ("days since last slip") and is fragile by design — one slip resets it to zero, erasing the visible record of the work done. For a shame-sensitive habit, that double-punishment (lose the number *and* the story) is a likely churn moment. We need a second, monotonic metric that measures *effort* rather than purity: a lifetime count of urges survived that a slip can never take away.

**Why the streak doesn't cover it:** streak = "am I clean right now?" (resets); urges-survived = "how hard have I been fighting?" (only grows). They are complementary, not redundant.

**Data:** No new tracking needed — `urgeEvents` already stores every completed session with a timestamp. Lifetime count is `urgeEvents.filter(e => e.completed).length`. This is a display change, not a data-model change.

**Placement (design opinion, decide at build time):**
- *Highest leverage:* show it on the slip-recovery screen — under "That's okay. Every day is a new start." add "You've still survived N urges." Heals exactly at the reset moment.
- *Secondary:* a quiet caption under the home streak (e.g. `4 days · 47 urges beaten all-time`), kept subordinate so it doesn't create a competing focal point against the one-glance calm.
- Avoid making it a co-equal big number next to the streak.
