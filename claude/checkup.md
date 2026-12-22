# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js timecard-balancer` (headless Edge; shared by all Big apps). Save checks: `node suite/claude/check-unreadable.js`, `node suite/claude/check-bad-shape.js`. Phone check: `node claude/kit/mobile/tools/app-check.js timecard-balancer --gate`. App check: `node timecard-balancer/claude/check-small.js <timecard-balancer folder> <empty output folder>`.

## Baseline (2026-12-21, v0.7.0; first checkup)
| Number | Value |
|---|---|
| Total size (no .git) | 1,864 KB: vendor 1,384 (pdf.js 313 KB + its worker 1,062 KB), docs 141 (README screenshot), samples 95, fonts 76, index.html 57, claude 30 |
| index.html | 57 KB, 630 lines |
| Inline script syntax | OK (node --check) |
| Named functions with no callers | 0 of 71 |
| Empty catch blocks (index.html and its .js files) | 19 (index 6, sw 1, shared 12) |
| fetch calls without a timeout | 0 of its own; net.js falls back after 1.5 s |
| Shared files vs kit masters | sync, feedback, guard, net identical |
| Unreferenced files | none (the samples feed `check-small.js`; fonts and pdf.js keep their licences) |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 opens) |
| Cold first paint / load (ms) | 1,252 / 216 |
| Warm first paint / load, avg (ms) | 128 (worst 216) / 107 (worst 125) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 1.09 / 2.40 / 2.60 |
| JS heap | 1.2 MB |
| DOM nodes after 60 redraws | 38,724 |
| app-check gate (CPU 4x slower) | PASS (40 controls) |
| check-small | ALL PASS |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data. No phone was attached. pdf.js loads only when a PDF is imported, so it does not slow the start.

## Open list
(Fixed 2026-12-22 in 0.7.1: two copies open at once no longer overwrite each other (storage listener; check: suite/claude/check-two-windows.js); pdf.js in its own cache `punchy-pdfjs-1`, used before the network (3 ms from cache); now in bench.js's default list.)

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-12-21 | v0.7.0 | bloat, health, speed | nothing zero-risk found | 1.4 MB PDF reader re-downloaded on every update |
