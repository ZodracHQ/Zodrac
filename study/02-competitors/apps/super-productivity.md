# Super Productivity

Personal task, time and focus tool. The closest of the 20 to Zodrac in purpose.

| | |
| --- | --- |
| Repository | [johannesjo/super-productivity](https://github.com/johannesjo/super-productivity) at commit `d45542b` |
| License | MIT |
| Architecture and stack | Angular and TypeScript, Electron, Capacitor; local storage with an operation log; optional sync server |
| Community and maintenance | Very active; one main author with many contributors. Commit figures are in the [code review](../../05-build-approaches/code-review.md) |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Tasks, subtasks, projects, tags, estimates, repeating tasks, scheduled tasks, backlog, boards including Kanban and Eisenhower, short text syntax for dates, archive, search |
| Notes and knowledge | Notes on tasks and projects, bookmarks; a document-mode plugin |
| Feed and timeline | None. A work log and daily summary show what was done |
| Calendar and sync | Schedule view beside calendar events; plugins for CalDAV and Google Calendar |
| Notifications and reminders | Task reminders, break reminders, idle detection, "tracking" reminders |
| Offline | **Offline first.** All data lives on the device; sync through its own encrypted server, Dropbox or WebDAV |
| Mobile apps | Android and iPhone apps from shared code |
| AI and MCP | An assistant connection is documented, plus prompt plugins. No built-in server for teams |
| Collaboration | None by design. Issues can be pulled from Jira, GitHub, GitLab and others |
| User permissions | Single user |
| Accessibility and ADHD-friendly design | Anti-procrastination help, focus mode, take-a-break, "finish the day" review and planning for tomorrow |
| Other features found | Timesheets, metrics, plugins, themes, imports from Todoist, TickTick and Microsoft To Do |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- The best evidence that offline first and focus tools can coexist
- Gentle daily open and close ritual
- MIT license, plugin system

## Weaknesses

- No server-side model, so sharing would be a rewrite
- No feed
- Many settings and icons at once

## Worth adopting

- Finish-the-day ritual
- Asking what blocks a task when someone is stuck
- Pulling assigned work from other tools
- Operation log for sync

## Worth avoiding

- Time tracking running in front of everything
- Dense icon bars

## Interface

![Super Productivity: Tablet screen 1](../../Total%20Screenshots/Super%20Productivity/01-tablet-screen-1.webp)

*Tablet screen 1. [Source](https://github.com/johannesjo/super-productivity/blob/d45542b09c3627ba492a766785c5f504270e0d14/fastlane/metadata/android/en-US/images/sevenInchScreenshots/1.png), MIT.*

![Super Productivity: Tablet screen 2](../../Total%20Screenshots/Super%20Productivity/02-tablet-screen-2.webp)

*Tablet screen 2. [Source](https://github.com/johannesjo/super-productivity/blob/d45542b09c3627ba492a766785c5f504270e0d14/fastlane/metadata/android/en-US/images/sevenInchScreenshots/2.png), MIT.*

11 images are in [Total Screenshots](../../Total%20Screenshots/#super-productivity).

## Evidence

- [Feature folders](https://github.com/johannesjo/super-productivity/blob/d45542b09c3627ba492a766785c5f504270e0d14/src/app/features)
- [Sync design](https://github.com/johannesjo/super-productivity/blob/d45542b09c3627ba492a766785c5f504270e0d14/docs/sync-and-op-log)
- [User guide](https://github.com/johannesjo/super-productivity/blob/d45542b09c3627ba492a766785c5f504270e0d14/docs/wiki)
