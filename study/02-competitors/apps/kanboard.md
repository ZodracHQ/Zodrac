# Kanboard

Plain, dependable Kanban.

| | |
| --- | --- |
| Repository | [kanboard/kanboard](https://github.com/kanboard/kanboard) at commit `6cefec6` |
| License | MIT |
| Architecture and stack | PHP with little JavaScript; SQLite, MySQL or PostgreSQL |
| Community and maintenance | Maintenance mode by its own description, but still patched: 209 commits by 25 people in six months |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Columns, swimlanes, WIP limits, subtasks with timers, categories, tags, priorities, links between tasks, recurring tasks, about 45 automatic actions, custom filters with a query language |
| Notes and knowledge | Task descriptions and comments in Markdown. No notes |
| Feed and timeline | Activity stream per project; RSS feed |
| Calendar and sync | Read-only iCal feeds for people and projects |
| Notifications and reminders | Web and email notifications, per project; webhook |
| Offline | Not found |
| Mobile apps | None found |
| AI and MCP | None found |
| Collaboration | Comments, mentions, public boards |
| User permissions | Admin, manager and user, plus custom project roles and column restrictions |
| Accessibility and ADHD-friendly design | Some accessibility labels (39 files); not tested |
| Other features found | Analytics, burndown, API, plugins, LDAP, two-factor |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Small and stable
- Automatic actions are easy to understand
- MIT license

## Weaknesses

- Dated look
- No sync back from calendars
- No growth planned

## Worth adopting

- Automation as short sentences: when this, do that
- Actions that react to **no activity** for some days

## Worth avoiding

- Notifications that are off until found in settings

## Interface

![Kanboard: Board](../../Total%20Screenshots/Kanboard/01-board.webp)

*Board. [Source](https://github.com/kanboard/documentation/blob/96f1023992f24f6c875d98c5e80ab4f685c4d83e/static/images/v1/board-view.png), MIT.*

![Kanboard: Swimlanes](../../Total%20Screenshots/Kanboard/02-swimlanes.webp)

*Swimlanes. [Source](https://github.com/kanboard/documentation/blob/96f1023992f24f6c875d98c5e80ab4f685c4d83e/static/images/v1/swimlanes.png), MIT.*

8 images are in [Total Screenshots](../../Total%20Screenshots/#kanboard).

These images are linked, not copied, because no license that allows copying was found: [Board](https://github.com/kanboard/website/blob/09996c730a182462f949d96b5109e30882d5db6c/assets/img/board.png).

## Evidence

- [Automatic actions](https://github.com/kanboard/kanboard/blob/6cefec6b612f91009a759f5a1689167f9199aa51/app/Action)
- [Recurrence](https://github.com/kanboard/kanboard/blob/6cefec6b612f91009a759f5a1689167f9199aa51/app/Model/TaskRecurrenceModel.php)
- [README](https://github.com/kanboard/kanboard/blob/6cefec6b612f91009a759f5a1689167f9199aa51/README.md)
