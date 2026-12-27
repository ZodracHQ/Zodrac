# Taskwarrior

The deepest personal task model, in a terminal.

| | |
| --- | --- |
| Repository | [GothenburgBitFactory/taskwarrior](https://github.com/GothenburgBitFactory/taskwarrior) at commit `4acdfb7` |
| License | MIT |
| Architecture and stack | C++ command line, Rust storage library (TaskChampion), SQLite |
| Community and maintenance | Maintained since 2006: 64 commits by 19 people in six months; version 3.6.0 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Projects, tags, priorities, due, scheduled, wait and until dates, recurrence and experimental iterative tasks, dependencies, annotations, custom fields, contexts, custom reports, undo, bulk changes, date arithmetic |
| Notes and knowledge | Annotations on tasks only |
| Feed and timeline | History, burndown and timesheet reports |
| Calendar and sync | A calendar report. No calendar sync |
| Notifications and reminders | None. Other tools read its data |
| Offline | **Local first**, with encrypted sync to a server, cloud storage, a file or a Git remote |
| Mobile apps | None official |
| AI and MCP | None found |
| Collaboration | None |
| User permissions | None |
| Accessibility and ADHD-friendly design | Powerful, but demands memory of commands |
| Other features found | Hooks, import and export as JSON, themes |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- **Urgency score**: a clear formula that ranks tasks, and rises with age
- Waiting tasks hide until needed
- Twenty years of use

## Weaknesses

- Steep learning
- No notes, reminders or phone app
- Undo stops at the last sync

## Worth adopting

- An explainable score, including age so that undated tasks rise
- Hide until a date
- Contexts that filter everything

## Worth avoiding

- Showing the raw number to users
- Configuration as a requirement

## Interface

These images are linked, not copied, because no license that allows copying was found: [Task list](https://github.com/GothenburgBitFactory/tw.org/blob/7d9f4e438a96bf3cdefd367f7791ac336d042820/static/images/live_demo.png), [Sorted report](https://github.com/GothenburgBitFactory/tw.org/blob/7d9f4e438a96bf3cdefd367f7791ac336d042820/static/images/sort.png), [Interactive shell](https://github.com/GothenburgBitFactory/tw.org/blob/7d9f4e438a96bf3cdefd367f7791ac336d042820/static/images/tasksh.png), [Dark theme](https://github.com/GothenburgBitFactory/tw.org/blob/7d9f4e438a96bf3cdefd367f7791ac336d042820/static/images/dark-256.png), [Light theme](https://github.com/GothenburgBitFactory/tw.org/blob/7d9f4e438a96bf3cdefd367f7791ac336d042820/static/images/light-256.png).

## Evidence

- [Manual](https://github.com/GothenburgBitFactory/taskwarrior/blob/4acdfb73c74f3a6d304c0967a492905f14336588/doc/man/task.1.in)
- [Urgency settings](https://github.com/GothenburgBitFactory/taskwarrior/blob/4acdfb73c74f3a6d304c0967a492905f14336588/doc/man/taskrc.5.in)
- [Sync manual](https://github.com/GothenburgBitFactory/taskwarrior/blob/4acdfb73c74f3a6d304c0967a492905f14336588/doc/man/task-sync.5.in)
