# Kan

A modern open Trello.

| | |
| --- | --- |
| Repository | [kanbn/kan](https://github.com/kanbn/kan) at commit `0d753a0` |
| License | AGPL-3.0 |
| Architecture and stack | TypeScript: Next.js web, NestJS API, Expo phone app, Drizzle, Better Auth, PostgreSQL |
| Community and maintenance | Active: 371 commits by 29 people in six months; version 0.9.0 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Boards, lists, cards, labels, checklists, due dates, attachments, templates, filters; list and calendar views |
| Notes and knowledge | Rich card descriptions. No notes |
| Feed and timeline | Activity on each card |
| Calendar and sync | Calendar view of due dates. No sync |
| Notifications and reminders | Mention and membership notices, mostly by email. No reminders found |
| Offline | Not found |
| Mobile apps | iPhone and Android app in the repository, built with Expo |
| AI and MCP | **MCP server** in its own package, for local use or hosted on a paid plan |
| Collaboration | Members, comments, mentions, invite links, public boards |
| User permissions | Admin, member and guest, plus per-person permissions by resource and action |
| Accessibility and ADHD-friendly design | Clean and quiet; accessibility was not tested |
| Other features found | Trello and GitHub import, webhooks, API |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Calm, minimal boards
- The same technology choices this study considers, in a real product
- Every action documented for the screen, the API and the assistant

## Weaknesses

- Young
- Only boards
- AGPL

## Worth adopting

- Documentation that shows app, API and agent side by side
- Permission matrix by resource and action

## Worth avoiding

- Boards as the only shape of work

## Interface

![Kan: Board, light](../../Total%20Screenshots/Kan/01-board-light.webp)

*Board, light. [Source](https://github.com/kanbn/kan/blob/0d753a0c997b0ad73f40db394771f0bc52066428/apps/docs/images/hero-light.png), AGPL-3.0.*

![Kan: Board, dark](../../Total%20Screenshots/Kan/02-board-dark.webp)

*Board, dark. [Source](https://github.com/kanbn/kan/blob/0d753a0c997b0ad73f40db394771f0bc52066428/apps/docs/images/hero-dark.png), AGPL-3.0.*

4 images are in [Total Screenshots](../../Total%20Screenshots/#kan).

## Evidence

- [Schema](https://github.com/kanbn/kan/blob/0d753a0c997b0ad73f40db394771f0bc52066428/packages/db/src/schema)
- [MCP package](https://github.com/kanbn/kan/blob/0d753a0c997b0ad73f40db394771f0bc52066428/packages/mcp/src)
- [Phone app](https://github.com/kanbn/kan/blob/0d753a0c997b0ad73f40db394771f0bc52066428/apps/mobile/README.md)
- [User docs](https://github.com/kanbn/kan/blob/0d753a0c997b0ad73f40db394771f0bc52066428/apps/docs)
