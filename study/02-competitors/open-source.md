# Open-Source Products

> These 20 projects were chosen for this study. **They are not the founder's original list of 20**, which was in the part of the brief that has not been received. They will stay as supplementary research once that list arrives. Huly and several feed-style projects were added later, in the [code review](../05-build-approaches/code-review.md) and [the feed](../16-feed/).

License files and latest commits were read from each repository on 2026-12-27.

| Project | License | Last commit | Relevance |
| --- | --- | --- | --- |
| [tududi](https://github.com/chrisvel/tududi/tree/1d514ad280aeadbeebf4d746b417b0c9fbb80d33) | MIT | 2026-12-27 | Closest match to Zodrac's scope |
| [Super Productivity](https://github.com/johannesjo/super-productivity) | MIT | 2026-12-26 | Best focus and offline model |
| [Vikunja](https://github.com/go-vikunja/vikunja) | AGPL-3.0 | 2026-12-27 | Mature team task manager |
| [Leantime](https://github.com/Leantime/leantime) | AGPL-3.0 | 2026-12-24 | Projects, designed with ADHD, dyslexia and autism in mind |
| [Memos source at d45e355](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613) | MIT | 2026-12-26 | Notes; see the [deep dive](../03-memos/) |
| [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) | AGPL-3.0 | 2026-10-28 | Notion alternative |
| [AFFiNE](https://github.com/toeverything/AFFiNE) | Mixed; MIT for part of the code | 2026-12-26 | Documents and whiteboard |
| [Logseq](https://github.com/logseq/logseq) | AGPL-3.0 | 2026-12-27 | Outliner |
| [Joplin](https://github.com/laurent22/joplin) | AGPL-3.0, with exceptions by folder | 2026-12-26 | Offline notes |
| [SiYuan](https://github.com/siyuan-note/siyuan) | AGPL-3.0 | 2026-12-25 | Block-based notes |
| [Trilium](https://github.com/TriliumNext/Trilium) | AGPL-3.0 | 2026-12-26 | Hierarchical notes |
| [Anytype](https://github.com/anyproto/anytype-ts) | Any Source Available License | 2026-12-17 | Local-first objects; not open source |
| [Docmost](https://github.com/docmost/docmost) | AGPL-3.0 | 2026-12-23 | Team wiki |
| [Outline](https://github.com/outline/outline) | Business Source License 1.1 | 2026-12-26 | Team wiki; not open source yet |
| [Plane](https://github.com/makeplane/plane) | AGPL-3.0 | 2026-12-24 | Software projects |
| [Nextcloud Tasks](https://github.com/nextcloud/tasks) | AGPL-3.0 | 2026-12-27 | CalDAV tasks |
| [Radicale](https://github.com/Kozea/Radicale) | GPL-3.0 | 2026-12-27 | Small CalDAV server |
| [Tasks.org](https://github.com/tasks/tasks) | GPL-3.0 | 2026-12-27 | Mobile task client |
| [Khoj](https://github.com/khoj-ai/khoj) | AGPL-3.0 | 2026-12-19 | AI over personal documents; its README says maintenance mode |
| [Mem0](https://github.com/mem0ai/mem0) | Apache-2.0 | 2026-12-16 | Memory layer for AI |

The [foundation comparison](../05-build-approaches/foundation-comparison.md#why-tududi-out-of-20-candidates) gives the reason each project was kept or set aside.

## tududi in detail

tududi was not in the brief, and it is the most important finding of the competitive review.

**What its code and documentation show at commit `1d514ad`:**

- Areas, goals, projects, tasks, subtasks and recurrence.
- A task model with due date, defer date, start date, reminder, estimate, priority, project, area and goal.
- An inbox that keeps text exactly as typed and organizes it later.
- A daily planner with a Now card, free time around meetings, and an AI draft that cannot place work on top of a meeting ([tududi daily plan docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/20-daily-plan.md)).
- Read-only calendar feeds and two-way task sync over CalDAV ([tududi CalDAV docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/11-caldav-sync.md)). It does not write events to Google Calendar.
- Habits that can skip days without breaking a streak, contacts, groups, and members without an email address ([tududi people and roles](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/19-people-and-roles.md)).
- AI through any OpenAI-compatible provider, including a local Ollama ([tududi AI docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/13-ai-assistant.md)), and 65 MCP tools ([tududi MCP docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/14-mcp-integration.md)).
- Installable web app with an offline queue, web push, two-factor sign-in, webhooks and backups.

**Weak points for Zodrac:**

- One person accounts for 585 of the 705 commits since 27 June 2026, counting two author names that appear to be the same person. That is a serious dependency on one maintainer, though Vikunja and Super Productivity are also led mainly by one person ([measurements](../05-build-approaches/foundation-comparison.md#project-measurements)).
- It changes quickly. Version 2.0 dropped SQLite and requires PostgreSQL.
- The backend is JavaScript, not TypeScript. The code totals about 343,000 lines, including tests.
- It has a paid cloud service, so its maintainer would be a competitor as well as an upstream.
- `package.json` says ISC while the license file says MIT. Both are permissive, but this should be clarified.
- Offline changes are replayed without merging, so the last write wins, and tasks created offline can fail to sync follow-up edits ([tududi PWA docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/15-pwa.md)).
- No voice capture, snooze, saved place on interruption, or search by meaning was found in a keyword search of the source.

**Undated tasks.** tududi suggests them, but does not guarantee it. High-priority tasks come first, and its rules offer one nudge for an old task with no priority and no project after 60 days ([tududi suggestion rules](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/02-today-page-sections.md)). A setting can leave out tasks untouched for 90 or 180 days. It is off by default.

![An older tududi Today screen with a 95-item overdue count and a banner reporting 206 productivity issues](./tududi-today-v1.png)

*tududi 1.0 Today page, from the project's repository. MIT License, copyright 2024, 2025 Tududi Developers; the notice is in [tududi-LICENSE.txt](./tududi-LICENSE.txt). The documentation says this page has since been replaced by the daily plan. It is shown as an example of overload: large red totals greet the user before any single next step.*

## Super Productivity in detail

It works without an account, stores data on the device and offers encrypted sync that can be self-hosted. It includes Pomodoro, Flowtime and countdown sessions, break reminders and an anti-procrastination helper. Its README says it is "built for one person's focused work, not team management". A beta feature now shares projects through a separate service called Plainspace ([integration guide](https://github.com/johannesjo/super-productivity/blob/master/docs/wiki/3.07-Issue-Integration-Comparison.md)). It is the best open-source reference for focus and offline behavior, and a harder base for families and teams.

## Vikunja and Leantime

Both are strong, and both use AGPL-3.0. Vikunja has included its own MCP server since version 2.7 ([Vikunja changelog](https://vikunja.io/changelog)). Zodrac could connect to them through their APIs. Copying their code would require Zodrac to adopt the AGPL. Leantime's article on ADHD offers useful design ideas, including grouping, few notifications and goal-first structure, but cites no research ([Leantime on ADHD](https://leantime.io/?p=24502)).
