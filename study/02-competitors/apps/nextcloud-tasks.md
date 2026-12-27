# Nextcloud Tasks

Tasks inside a Nextcloud account.

| | |
| --- | --- |
| Repository | [nextcloud/tasks](https://github.com/nextcloud/tasks) at commit `431ff53` |
| License | AGPL-3.0 |
| Architecture and stack | Vue front end; stores tasks as VTODO in the Nextcloud calendar server |
| Community and maintenance | Maintained: 45 commits by 6 people in six months, 40 by one; version 0.18.1 in June 2026 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Lists, subtasks, start and due dates, priority, percent done, status, tags, notes, pinned tasks, duplicate; repeating tasks since 0.18 (June 2026); smart collections for important, today, week |
| Notes and knowledge | Notes on tasks; Nextcloud Notes is separate |
| Feed and timeline | None |
| Calendar and sync | **CalDAV native**: any CalDAV task client can sync, and tasks sit beside calendars |
| Notifications and reminders | Reminders on tasks since 0.17 (October 2025), through Nextcloud |
| Offline | Not found in the web app |
| Mobile apps | Through other apps such as Tasks.org or DAVx5 |
| AI and MCP | None in this app |
| Collaboration | Shared calendars |
| User permissions | Read or edit on shared lists |
| Accessibility and ADHD-friendly design | Uses Nextcloud's accessible components; not tested |
| Other features found | Drag and drop between lists |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- A standard format instead of a private one
- A long list of compatible clients

## Weaknesses

- Needs a whole Nextcloud
- Limited to what VTODO can store

## Worth adopting

- CalDAV as the bridge to other apps
- Conflict detection by version tag

## Worth avoiding

- Using VTODO as the internal model: links, sources and return dates do not fit

## Interface

![Nextcloud Tasks: Task list and details](../../Total%20Screenshots/Nextcloud%20Tasks/01-task-list-and-details.webp)

*Task list and details. [Source](https://github.com/nextcloud/tasks/blob/431ff537e1920b40f72caff4c289f648a8cac4c9/screenshots/tasks-1.png), AGPL-3.0.*

## Evidence

- [README](https://github.com/nextcloud/tasks/blob/431ff537e1920b40f72caff4c289f648a8cac4c9/README.md)
- [Changelog](https://github.com/nextcloud/tasks/blob/431ff537e1920b40f72caff4c289f648a8cac4c9/CHANGELOG.md)
- [Task model](https://github.com/nextcloud/tasks/blob/431ff537e1920b40f72caff4c289f648a8cac4c9/src/models/task.js)
