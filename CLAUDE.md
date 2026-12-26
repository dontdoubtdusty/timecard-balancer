# CLAUDE.md

## This app
Big Punchy (Timecard): shows how many minutes over or under the weekly target the owner is, and when to clock out (or
how long a lunch to take) to land on it. Punches are typed in or loaded from a Paycom Web Time Sheet PDF. Started as
Timecard Balancer (claude.ai artifact, then this repo on 2026-11-24); remade as a Big app on 2026-12-20. Vision:
`claude/vision.md`. Board: `claude/board.md` (`Board.bat`).

- Repo and address unchanged: `timecard-balancer`, https://dontdoubtdusty.github.io/timecard-balancer/.
- Storage key `punchy-v1`. On first open it reads Timecard Balancer's `timecard-balancer-v2` (or `-v1`) and migrates it
  (`MIGRATIONS[0]`); the old key is left in place, untouched. Sync app name: `timecard` (`users/{uid}/apps/timecard`).
- Version: `<span class="ver">` in the header of `index.html`, and `VER` in its script (Guard's error log). Rules in
  `../claude/versioning.md`.
- Hue: copper, the seventh Big app hue (Main `#b36a3c`, Soft `#dc9566`, Light `#f6e4d6`, Ink `#8f4f26`). Owner's
  choice, 2026-12-20. Out of the Suite, like Big Shiny.
- One screen, no tab bar (owner, 2026-12-21): this week only (balance, big Load Paycom PDF button, Do this, every
  day, hours card). Settings opens from the header gear, as in the other Big apps. Older weeks are dropped when a new
  week starts (`ensureWeeks`). The weekly target is `set.target` only. No push.
- Offline first: fonts in `fonts/` (Fredoka and Nunito, OFL) and pdf.js 3.11.174 in `vendor/pdfjs/` (Apache-2.0) ship
  with the app; `sw.js` saves every app file on install. The only internet use is sync (Firebase, from gstatic.com).
  A new asset goes in the repo and in `APP_FILES` in `sw.js` (bump `VERSION` there), never a CDN link.

## Project rules
- Public repo: never commit real punch times, PTO or Paycom exports. Fixtures and samples are made up. The only PDF
  allowed is the fictional `samples/sample-timesheet.pdf`.
- Test PDF import against `samples/sample-timesheet.pdf` (regenerate from `samples/sample-timesheet.html`, command in
  its top comment); the import only takes this week, so test `parsePaycom` and `splitPto` with a stand-in today of
  2026-11-28. Expected: week of 11/22 gets 10.50 h PTO (summary 4.20 + 6.30; placed Tue 2.50 h, Wed 8 h), Thu 11/26 is a holiday ($150.00
  is not hours), Tue 11/24 loads In 08:00 / Out 13:30 with No lunch, Mon and Fri load four punches.
- PTO is per day (`day.pto`, minutes; finished days and today only, since 0.6.0, data v2). The PDF lists PTO only in
  the pay-period summary, so `parsePaycom` finds each week's lump by weekly total minus punched hours and `splitPto`
  puts it on days: no-punch finished days first, the rest on the shortest worked day. Loading a PDF is a fresh start
  for this week only (other weeks in it are ignored; no days from this week means nothing changes). Holidays
  (`day.holiday`) credit one day's share and ignore punches.
- Gate before a push: `node claude/kit/mobile/tools/app-check.js timecard-balancer --gate --fixtures timecard-balancer/claude/fixtures`
  (from the GitHub root). Fixtures: Timecard v1 and v2 saves and a Big Punchy v1 save, all fictional. Since 0.6.0 each
  fixture carries `"__appCheck": {"today": ...}`, a day in its week, so the check runs with the clock set there (older
  weeks are dropped on purpose). A new fixture needs one too.

<!-- BIG APPS SHARED START -->
## The Big apps
One of ten single-file web apps: budget, cooking, diet, reminders, habits and backroom-cleanup (in the Home Projects
folder) are shown together in the suite; cleaning (Big Shiny), timecard-balancer (Big Punchy) and goldie (Big Goldie) are
work apps outside it. Each is `index.html` with no build step and no server, installed as a PWA from GitHub Pages
(`dontdoubtdusty.github.io/<repo>/`), with `sw.js`, `manifest.webmanifest`, `sync.js` and `feedback.js`. Big Bell
(big-bell), a test app for notifications at its own address, shares only `guard.js`, `net.js` and the look.
Little Jar (little-jar), a small personal app, belongs on this list too (owner, 2026-12-26): it has the look, `guard.js`,
`net.js` and `feedback.js`, and is in the Suite's one-file backup, but it has no sync and is not in the Suite.

When the GitHub root (`D:\My Documents\rpret\GitHub`) is present, its `CLAUDE.md` applies too and wins where this
block is silent; the app kit there (`claude/kit/mobile/README.md`) holds the full rules and the check tools. This
block is for a session that has only this repo.

## Rules
- Change only what was asked; list other problems instead of fixing them. Ideas go in `claude/ideas.md`.
- No emojis anywhere (code, comments, UI text, docs). Icons are inline SVG.
- Plain-language comments: one per function or block, saying what it does.
- Versions are `major.minor.patch` (tweak = patch, more = minor, major only when the owner says). Bump the
  `<span class="ver">` in `index.html` with every change. The Suite is bumped only when its own files change.
- `README.md` is for users only.
- Commit and push only when asked. Stage files by name; never `git add -A`, `git add .`, `commit -a`, amend,
  `--no-verify` or `git stash`.
- Every push is a release: GitHub Pages serves it and `sw.js` loads it on the next online open. Check before pushing.

## Shared code
- `sync.js`, `feedback.js`, `guard.js` and `net.js` are the same in every Big app, `push.js` in Big Healthy, Big Nudgy and the
  Suite, and `csv.js` in the apps that export a spreadsheet. The master
  copies live in the GitHub root at `claude/kit/mobile/shared/`. Never edit a copy alone: change the master, copy it
  into every app that has the file, bump each app.
- The Suite keeps its own copies of some app rules for its Home cards (for example `dietTarget` for Big Skinny,
  `habitWeek` for Big Healthy). When an app changes how it counts or shows something, check the Suite's card code.
- A new Big app also goes in the Suite's one-file backup (`ALL_KEYS` in `suite/index.html`); `suite/claude/check-restore.js`
  fails when one is missing.
- One Firebase project, `big-juicy-apps`. Data lives at `users/{uid}/apps/{app}`; the rules are in the
  `notify-functions` folder (`firestore.rules`), not in this repo.

## Saved data
- One localStorage key, a data version and `MIGRATIONS` (one function per format change). An old format is migrated,
  never refused; unreadable data is kept aside, never overwritten.
- Sync is whole-document, newest save wins (`sync.js`). Since 2026-12-13 (owner chose this over per-field merge) the
  losing copy is kept on the device as a spare the person can restore from Settings, and a save is always stamped later
  than the last copy the device saw, so a slow clock does not lose. Two devices editing at once still means one edit
  ends up in a spare, not merged: do not build features that assume they can. `sync-sim.js` must pass.
- Never change the shape of saved data without a migration and a note in the README's data section.
- Restoring a backup keeps the old data until the new data has been upgraded and checked (`VALID`); a broken file is refused.

## Proof
- Find the cause before changing anything. Say which checks ran and what they gave, and what could not be checked.
- With the root present: `node claude/kit/mobile/tools/app-check.js <repo> --gate` before a push; look at the phone
  screenshots it saves. Without it (a cloud session): say the phone check was not run.
- Touch targets at least 48 px, text at least 12 px, every control named, works at 320 px wide.
<!-- BIG APPS SHARED END -->
