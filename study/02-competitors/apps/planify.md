# Planify

A polished Todoist-style desktop app.

| | |
| --- | --- |
| Repository | [alainm23/planify](https://github.com/alainm23/planify) at commit `bd72ce4` |
| License | GPL-3.0 |
| Architecture and stack | Vala, GTK 4 and libadwaita, SQLite; Linux desktop only |
| Community and maintenance | Active: 259 commits by 24 people in six months, 168 by one; version 4.22.1 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Inbox, projects, sections, subtasks, labels, priorities, pinned items, recurring dates, filters, board and list, quick-add window, plain-language dates |
| Notes and knowledge | Task descriptions in Markdown |
| Feed and timeline | Object history in the database |
| Calendar and sync | Shows desktop calendar events; syncs tasks with Todoist, Nextcloud and other CalDAV servers; Google Tasks and Deck code present |
| Notifications and reminders | Several reminders per task as desktop notifications |
| Offline | Works offline and syncs later |
| Mobile apps | None |
| AI and MCP | None. A public policy welcomes AI-assisted code with human review |
| Collaboration | Through the synced service |
| User permissions | Through the synced service |
| Accessibility and ADHD-friendly design | Adjustable font size, dark mode, low-noise layout |
| Other features found | Backup export, statistics, desktop search |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Shows that an open app can feel finished
- Reads many services through one screen

## Weaknesses

- One platform
- GPL desktop code cannot be reused in an MIT web app

## Worth adopting

- Colored tiles for Inbox, Today, Scheduled and Pinned
- Quick add from anywhere
- Its AI contribution policy as a model

## Worth avoiding

- Depending on another company's API as the main store

## Interface

![Planify: Screen 1](../../Total%20Screenshots/Planify/01-screen-1.webp)

*Screen 1. [Source](https://github.com/alainm23/planify/blob/bd72ce434205c4d0e4c52a9323b5e7c069370af8/data/resources/screenshot/screenshot-01.png), GPL-3.0.*

![Planify: Screen 2](../../Total%20Screenshots/Planify/02-screen-2.webp)

*Screen 2. [Source](https://github.com/alainm23/planify/blob/bd72ce434205c4d0e4c52a9323b5e7c069370af8/data/resources/screenshot/screenshot-02.png), GPL-3.0.*

4 images are in [Total Screenshots](../../Total%20Screenshots/#planify).

## Evidence

- [Architecture](https://github.com/alainm23/planify/blob/bd72ce434205c4d0e4c52a9323b5e7c069370af8/ARCHITECTURE.md)
- [Services](https://github.com/alainm23/planify/blob/bd72ce434205c4d0e4c52a9323b5e7c069370af8/core/Services)
- [AI policy](https://github.com/alainm23/planify/blob/bd72ce434205c4d0e4c52a9323b5e7c069370af8/AI_POLICY.md)
