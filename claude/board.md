# Big Punchy board

## Doing
## Needs testing
- **Small pieces, 0.7.0** [Catch Up S1-S3, S17]: built, not pushed. On the phone, after installing the new version: share the Paycom PDF from Gmail or Files and pick Big Punchy (it only shows in the Share menu once the installed app has the new manifest; reinstall if not). Settings > Download this week (CSV). Open it on a weak signal (it should open from the phone in about 1.5 s), and close and reopen: the start screen should be there at once.
- **Color bible update** [Accessibility]: built in 0.6.1. Flat copper Ink buttons and top card, shared two-tone focus ring. Check: buttons and the top card in both themes; Tab through the screen to see the ring.
- **One screen, PTO per day** [High]: 0.6.0, owner's Q&A 2026-12-21. Pushed and live.
  - [x] Opens on this week only: balance, big Load Paycom PDF button, Do this, every day. Gear opens Settings; phone Back returns. (Owner, phone, 2026-12-21: passed.)
  - [ ] Your current week's PTO moved onto the right days, and the balance reads the same as 0.5.2 did. (2026-12-21: no PTO this week, so still open.)
  - [x] Load a real Paycom PDF: this week starts fresh, PTO lands on your days off, holidays and No lunch come in. (Owner, 2026-12-21: matches Paycom.)
  - [x] Type PTO on today: the clock-out plan moves earlier. (Owner, 2026-12-21: moved, and moved back when removed.)
- **Big Punchy remake** [High]: built in 0.5.0, outline icon in 0.5.1, both pushed and live. Big app look in copper, tabs Today / Week / Settings, sync, Settings with backup, Timecard data migrated.
  - [x] Owner's check on the phone: after the push, open the installed Timecard; your punches are there and the toast says it is now Big Punchy.
  - [x] The balance answers "am I over or under?" at a glance; the clock-out time is right for a day you know. (Owner, 2026-12-21.)
  - [ ] Sign in under Settings on the phone and the PC; a punch typed on one shows on the other.
  - [ ] After a reinstall (sync or back up first), the copper outline icon shows on the home screen and sits well next to Big Shiny.
## Up next
- **Copper in the shared docs** [Docs]: add Big Punchy to the shared CLAUDE.md block in `claude/kit/mobile/big-apps-claude.md` (it lists eight apps) and copy it to every Big app; the color bible row is in.
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 3 week minutes as a bar, 4 high contrast, 5 landscape, 9 vibration (punch saved). Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 S3 T1 T2 T3; own S16 Punch now, S17 PDF from the Share menu, T5 clock-out to calendar. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas
- Punch button, clock-out notification, history and pay periods: offered 2026-12-20, not picked.
