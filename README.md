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

**Today** opens on the minutes you have banked this week, over or under. Under it, **Do this** says when to clock out
on the day that makes up the difference, or how long a lunch to take; tap a day and **Clock-out time** or **Lunch
length** to choose. Below that are today's punches: In, Lunch, Back and Out. Dashed times are planned, not punched.

**Week** shows one week at a time; the arrows switch weeks. Set the week's target and PTO hours, and edit every day's
punches. Tick **No lunch** on a day you took none: it counts straight from In to Out. Tap **Holiday** on a paid
holiday: the day counts as a full day's share of the target. **Load Paycom PDF** fills punches from a Paycom Web Time
Sheet export, marks holidays (`[HLY]`), loads each week's PTO and ticks No lunch on two-punch days.

**Settings** holds your usual start time, lunch length, weekly hours and workdays, which plan the open days; the
look (Auto, Day/Night, Light, Dark); sync; and backups. Everything saves as you type.

## Your data

Punches are saved on the device, under one key, with a version, so updates move old data forward instead of losing
it. Sign in under **Settings > Sync across devices** to keep your phone and computer the same: the newest save wins,
and a copy it replaced stays on the device so you can restore it. **Download backup** saves everything to a file;
**Import backup file** restores one (Timecard Balancer backups too).

## Known limits

- Sync keeps the newest save. Editing on two devices at the same moment keeps one edit; the other is a spare in
  Settings, not merged.
- Load Paycom PDF only reads Paycom Web Time Sheet exports.
- PTO is one total per week, not per day. Paycom lists PTO only in the pay-period summary, so the app works out each
  week's share from Paycom's weekly totals.
- Up to four punches a day (in, lunch out, lunch in, out), Monday to Friday only. Holidays are all-day.
- Days in the past with no punches count as even, on purpose, so a missing day does not skew the plan. If the week
  has PTO, those days are assumed to be the PTO days and use it up first.
- Weeks run Sunday to Saturday; on a weekend, Today shows the coming week.
