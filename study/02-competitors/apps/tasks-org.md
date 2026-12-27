# Tasks.org

The strongest open phone task app; grew out of Astrid.

| | |
| --- | --- |
| Repository | [tasks/tasks](https://github.com/tasks/tasks) at commit `48f1055` |
| License | GPL-3.0 |
| Architecture and stack | Kotlin, shared across Android, watch and desktop, with iPhone code in progress; SQLite |
| Community and maintenance | Very active: 1,389 commits by 74 people in six months, 992 by one; version 15.16 beta on 26 December 2026 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Lists, subtasks, tags, priorities, start and due dates, detailed repeats from due or completion date, estimates and timers, filters, comments, attachments, places, new board view |
| Notes and knowledge | Task notes in Markdown |
| Feed and timeline | None |
| Calendar and sync | Syncs with its own cloud, CalDAV, EteSync and Etebase, Google Tasks, Microsoft To Do and other Android task stores; can add tasks to the device calendar |
| Notifications and reminders | **Best reminder set reviewed**: at start, at due, relative, random, on arriving or leaving a place, snooze, five-times and nonstop ringing; dismissals sync between devices |
| Offline | Works offline |
| Mobile apps | Android, Wear OS and Pebble; desktop in alpha; an iPhone project is in the repository, but no release notes for it were found |
| AI and MCP | **MCP server** in the desktop app |
| Collaboration | Shared lists on CalDAV and its cloud |
| User permissions | Through the sync account |
| Accessibility and ADHD-friendly design | Large widgets and a watch app; many options can overwhelm |
| Other features found | Widgets, voice notes, backups, new search with highlights |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Reminder types cover real life
- Proof that CalDAV tasks work well on Android
- Real local data

## Weaknesses

- No web app
- GPL
- Many settings

## Worth adopting

- Random reminder: "sometime this week"
- Reminder dismissal that syncs
- Repeat from completion
- Location reminders kept on the device

## Worth avoiding

- Nonstop ringing as a default

## Interface

![Tasks.org: Phone screen 1](../../Total%20Screenshots/Tasks.org/01-phone-screen-1.webp)

*Phone screen 1. [Source](https://github.com/tasks/tasks/blob/48f10559dc81c9b70f345e4635380a93ce42d801/fastlane/metadata/android/en-US/images/phoneScreenshots/1_en-US.jpg), GPL-3.0.*

![Tasks.org: Phone screen 2](../../Total%20Screenshots/Tasks.org/02-phone-screen-2.webp)

*Phone screen 2. [Source](https://github.com/tasks/tasks/blob/48f10559dc81c9b70f345e4635380a93ce42d801/fastlane/metadata/android/en-US/images/phoneScreenshots/2_en-US.jpg), GPL-3.0.*

5 images are in [Total Screenshots](../../Total%20Screenshots/#tasksorg).

## Evidence

- [Changelog](https://github.com/tasks/tasks/blob/48f10559dc81c9b70f345e4635380a93ce42d801/CHANGELOG.md)
- [Reminder types](https://github.com/tasks/tasks/blob/48f10559dc81c9b70f345e4635380a93ce42d801/data/src/commonMain/kotlin/org/tasks/data/entity/Alarm.kt)
- [Accounts](https://github.com/tasks/tasks/blob/48f10559dc81c9b70f345e4635380a93ce42d801/data/src/commonMain/kotlin/org/tasks/data/entity/CaldavAccount.kt)
- [MCP server](https://github.com/tasks/tasks/blob/48f10559dc81c9b70f345e4635380a93ce42d801/desktopApp/src/desktopMain/kotlin/org/tasks/mcp)
