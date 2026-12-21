# Big Punchy vision

Decided with the owner in the Q&A of 2026-12-20.

## Core job
**Am I over or under?** Open the app and the first thing on the screen is the minutes banked this week, in words as well
as numbers. Under it: what to do about it (clock out at a time, or take a lunch of a length) on the day you pick.
Ten-second version: open, read the number, read the clock-out time.

2026-12-21 (owner): one screen for this week, no tabs; Load Paycom PDF is the second biggest thing, right under the
balance; PTO per day; PDF to PDF, no week history; Settings behind the gear like the other Big apps.

## Pillars
- The balance is always the first thing on the screen. Nothing goes above it; Load Paycom PDF comes right after.
- Logging a punch never gets a step longer: tap the field, pick the time.
- Planned times never look like punches (dashed, copper).
- The math does not change without a reason: holidays, No lunch and blank past days work as in Timecard Balancer
  0.4.0. PTO is per day since 0.6.0 (owner); the same PTO gives the same balance.
- Works with no connection; sync is extra, never needed.

## Hard requirements
- Offline: yes. Fonts and the PDF reader ship with the app.
- Saved data: versioned (`punchy-v1`, `MIGRATIONS`), Timecard Balancer's data migrated on first open.
- Sync: yes, the Big apps' `sync.js` (whole document, newest save wins, the losing copy kept as a spare). One person,
  phone and PC; two devices editing at once is not expected.
- Notifications: none (owner chose not to, 2026-12-20).
- Who uses it: the owner only.

## Out of scope (owner's picks, 2026-12-20)
Punch button, clock-out notifications, history and pay-period totals, past weeks (2026-12-21), the Suite.

## Areas (kit section 6)
| Area | Status | Notes |
|---|---|---|
| Core job | good | Balance first, Load Paycom PDF under it, then Do this (0.6.0). |
| First run and empty states | rough | Start here card on a first run; Week tab has no empty state of its own (it always has the current week). |
| Daily loop | deliberately minimal | The owner opens it at work; no nudges. |
| Data safety | good | Guard saves, unreadable data kept aside, backups, sync spare. |
| Sync | good | Shared `sync.js`; not yet tried on the owner's phone and PC. |
| Notifications | deliberately minimal | None. |
| Offline and errors | good | Opens offline (app-check); PDF errors say what to do. |
| Touch and reach | rough | Targets 48 px; one screen, gear top right; not yet tried one-handed. |
| Accessibility | rough | app-check clean; TalkBack and big font not tried. |
| Speed on the real phone | not started | app-check: first paint under 0.6 s at 4x slower CPU. |
| Privacy and security | good | Data per account under the shared rules; nothing real in the public repo. |
| Platform fit | rough | Back button, dark mode, install; icon not seen on the phone yet. |
| Release and rollback | good | Gate before push; git revert. |
| Seeing problems | good | Guard error log in Settings. |
