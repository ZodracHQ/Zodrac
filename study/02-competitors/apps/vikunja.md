# Vikunja

Self-hosted to-do app for people and teams.

| | |
| --- | --- |
| Repository | [go-vikunja/vikunja](https://github.com/go-vikunja/vikunja) at commit `bf67b88` |
| License | AGPL-3.0 |
| Architecture and stack | Go server in one file, Vue web app; SQLite, MySQL or PostgreSQL |
| Community and maintenance | Very active: 2,341 commits by 58 people in six months, 2,207 of them by one; version 2.9.1 on 18 December 2026 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Projects inside projects, tasks, subtasks and other relations, labels, priorities, start, end and due dates, repeats, percent done, attachments, duplicate, saved filters, plain-language input; list, Gantt, table and Kanban views; trash; time tracking |
| Notes and knowledge | Task descriptions and comments. No separate notes |
| Feed and timeline | Comments and reactions; no posting feed |
| Calendar and sync | CalDAV server for tasks |
| Notifications and reminders | Several reminders per task, relative reminders, overdue notices, email and in-app |
| Offline | Web app: not found. The new phone app is documented as offline capable |
| Mobile apps | New Android and iPhone app; its page says it is **not released yet** |
| AI and MCP | **MCP server** with permission presets and guided skills; bot users |
| Collaboration | Assignees, comments, mentions, teams, share links |
| User permissions | Read, write and admin on projects, with teams and inheritance; API tokens by permission |
| Accessibility and ADHD-friendly design | Not aimed at ADHD; accessibility was not tested |
| Other features found | Imports from Todoist, Trello, Microsoft To Do, TickTick, WeKan, Planka and CSV; webhooks; plugins; two-factor; SSO |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Clean code and permission design
- One small program to host
- Careful MCP permissions

## Weaknesses

- No notes or feed
- AGPL does not fit an MIT core
- Depends on one main developer

## Worth adopting

- MCP token presets: read only, typed tools, full
- Several reminders relative to a date
- Bot users that act under their own name

## Worth avoiding

- Leaving notes out: people then need a second app

## Interface

These images are linked, not copied, because no license that allows copying was found: [Overview](https://vikunja.io/_astro/01-task-overview.C06F5JRi_1iEUW6.png), [Project list](https://vikunja.io/_astro/02-task-list.D6f42-ar_Z1aamXE.png), [Gantt](https://vikunja.io/_astro/03-task-gantt.D9vRLjwN_SLeiE.png), [Table](https://vikunja.io/_astro/04-task-table.DosFprr4_1CH9Jq.png), [Board](https://vikunja.io/_astro/05-task-kanban.j2NbXre8_1XlU9X.png), [Task detail](https://vikunja.io/_astro/06-task-detail.Cg-WkB2M_2ifPON.png), [Quick actions](https://vikunja.io/_astro/07-quick-add.CB5GFYTC_Z1aRJtL.png), [Board with background](https://vikunja.io/_astro/08-task-kanban-background.Cl2r8olX_Z1bUEAe.png).

## Evidence

- [Models](https://github.com/go-vikunja/vikunja/blob/bf67b88ea898cd643d83fcb7f99e750ff9136f35/pkg/models)
- [MCP module](https://github.com/go-vikunja/vikunja/blob/bf67b88ea898cd643d83fcb7f99e750ff9136f35/pkg/modules/mcp)
- [Changelog](https://github.com/go-vikunja/vikunja/blob/bf67b88ea898cd643d83fcb7f99e750ff9136f35/CHANGELOG.md)
- [Mobile app help](https://github.com/go-vikunja/website/blob/main/src/content/help/mobile.mdx)
- [MCP help](https://github.com/go-vikunja/website/blob/main/src/content/help/mcp.mdx)
