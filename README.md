# Big Punchy

Shows how many minutes over or under your weekly hours you are, and tells you exactly when to clock out to land on
target. Type in your punches or load a Paycom timesheet PDF; open days are planned for you, and you pick which day
makes up the difference, by clock-out time or by a shorter or longer lunch. Formerly Timecard Balancer.

![Today: minutes banked and when to clock out](docs/screenshot.jpg)

## Install

1. Open https://dontdoubtdusty.github.io/timecard-balancer/ in Chrome (Android) or Safari (iPhone).
2. Android: tap **Install app** if it appears, or the menu, then **Add to Home screen**, then **Install**.
   iPhone: tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open **Big Punchy** from your home screen. It works offline after the first open.

On a computer, open the same address and click the install icon at the right of the address bar, or just bookmark it.

Updates: automatic. The app loads the newest version whenever it opens with a connection; your punches are kept.
If you had Timecard Balancer installed, it becomes Big Punchy on its next open and brings your punches along.

Uninstall: remove the app from your home screen. Data on that device goes with it; a synced copy stays in your account.

## Usage

The app is one screen for this week. It opens on the minutes you have banked, over or under. Under it is the big
**Load Paycom PDF** button: it starts this week fresh from a Paycom Web Time Sheet export, with punches, holidays
(`[HLY]`), PTO and No lunch on two-punch days. Other weeks in the PDF are not used. With the app installed on your phone, you can also
share the PDF straight to **Big Punchy** from your email or files (it's in the Share menu).

**Do this** says when to clock out on the day that makes up the difference, or how long a lunch to take; tap a day and
**Clock-out time** or **Lunch length** to choose. Below that is every workday: In, Lunch, Back and Out. Dashed times are
planned, not punched. Finished days and today have a **PTO h** box. Tick **No lunch** on a day you took none: it
counts straight from In to Out. Tap **Holiday** on a paid holiday: the day counts as a full day's share of the target.

The **gear** at the top right opens Settings: weekly hours, usual start time, lunch length and workdays, which plan
the open days; the look (Auto, Day/Night, Light, Dark); sync; backups; and **Download this week as a spreadsheet (CSV)**. Everything saves as you type.

## Your data

Punches are saved on the device, under one key, with a version, so updates move old data forward instead of losing
it. Only this week is kept: when a new week starts, the older weeks are cleared. Since 0.6.0 PTO is saved per day; a
week's PTO total from an older version is moved onto its days (days with no punches first, the rest on the shortest
worked day), and each week uses the weekly hours in Settings. Sign in under **Settings > Sync across devices** to keep your phone and computer the same: the newest save wins,
and a copy it replaced stays on the device so you can restore it. **Download backup** saves everything to a file;
**Import backup file** restores one (Timecard Balancer backups too).

## Known limits

- Sync keeps the newest save. Editing on two devices at the same moment keeps one edit; the other is a spare in
  Settings, not merged.
- Load Paycom PDF only reads Paycom Web Time Sheet exports.
- Paycom lists PTO only as a week total, so a loaded PDF puts it on the days: days with no punches first (a full
  day each), the rest on the shortest worked day. Move it by hand if it belongs elsewhere.
- PTO can be typed on finished days and today, not on days still to come.
- Loading a PDF replaces everything typed into this week. A PDF with no days from this week changes nothing.
- Up to four punches a day (in, lunch out, lunch in, out), Monday to Friday only. Holidays are all-day.
- Days in the past with no punches count as even, on purpose, so a missing day does not skew the plan. PTO on such a
  day counts in full when it is more than a day's share.
- Weeks run Sunday to Saturday. Past weeks are not kept.
