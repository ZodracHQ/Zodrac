# Focalboard

A Trello and Notion style board.

| | |
| --- | --- |
| Repository | [mattermost-community/focalboard](https://github.com/mattermost-community/focalboard) at commit `a84bbb6` |
| License | Source: AGPL-3.0 or commercial; compiled releases: MIT; some folders Apache-2.0 |
| Architecture and stack | React and TypeScript, Go server, SQLite, MySQL or PostgreSQL; desktop wrappers |
| Community and maintenance | **Not maintained**, according to its README. No commits in six months |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Cards with custom properties (text, number, select, date, person, checkbox, link, email, phone), templates, content blocks with checkboxes; board, table, gallery and calendar views; filters, grouping, sorting |
| Notes and knowledge | Text, images and dividers inside cards. No separate notes |
| Feed and timeline | Comments on cards only |
| Calendar and sync | Calendar view of date properties. No sync |
| Notifications and reminders | Notifications tied to card subscriptions. No reminders found |
| Offline | A single-user desktop version keeps data locally |
| Mobile apps | None maintained was found |
| AI and MCP | None |
| Collaboration | Comments, mentions, shared links |
| User permissions | Viewer, commenter, editor and admin on each board |
| Accessibility and ADHD-friendly design | Moderate use of accessibility labels (91 files) |
| Other features found | Imports from Asana, Jira, Nextcloud Deck, Notion, Todoist and Trello; archive export |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Simple, clean screens
- Custom properties without setup
- Good starter templates

## Weaknesses

- Abandoned
- Mixed license terms need care
- No reminders or recurrence

## Worth adopting

- Templates that explain themselves
- One dataset with four views

## Worth avoiding

- A blank board as the first screen

## Interface

![Focalboard: Board](../../Total%20Screenshots/Focalboard/01-board.webp)

*Board. [Source](https://github.com/mattermost-community/focalboard/blob/a84bbb65e32edf972856b329417096ac413518e9/website/site/static/img/views/boardview.png), See LICENSE.txt (AGPL-3.0 or commercial for source).*

![Focalboard: Calendar](../../Total%20Screenshots/Focalboard/02-calendar.webp)

*Calendar. [Source](https://github.com/mattermost-community/focalboard/blob/a84bbb65e32edf972856b329417096ac413518e9/website/site/static/img/views/calendarview.png), See LICENSE.txt (AGPL-3.0 or commercial for source).*

6 images are in [Total Screenshots](../../Total%20Screenshots/#focalboard).

## Evidence

- [README](https://github.com/mattermost-community/focalboard/blob/a84bbb65e32edf972856b329417096ac413518e9/README.md)
- [License](https://github.com/mattermost-community/focalboard/blob/a84bbb65e32edf972856b329417096ac413518e9/LICENSE.txt)
- [Property types](https://github.com/mattermost-community/focalboard/blob/a84bbb65e32edf972856b329417096ac413518e9/webapp/src/properties)
- [Importers](https://github.com/mattermost-community/focalboard/blob/a84bbb65e32edf972856b329417096ac413518e9/import)
