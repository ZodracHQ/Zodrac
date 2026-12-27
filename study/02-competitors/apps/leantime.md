# Leantime

Project management that states it is built with ADHD, dyslexia and autism in mind.

| | |
| --- | --- |
| Repository | [Leantime/leantime](https://github.com/Leantime/leantime) at commit `e793947` |
| License | AGPL-3.0; several plugins are paid |
| Architecture and stack | PHP (Laravel components), JavaScript, MySQL or MariaDB |
| Community and maintenance | Active: 736 commits by 34 people in six months, most by two |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | To-dos with subtasks, dependencies, effort, priority, milestones, sprints; board, table, list, calendar and timeline; recurring to-dos through a plugin |
| Notes and knowledge | Docs, idea boards, canvases (lean, SWOT, risk), retrospectives; notes and whiteboards through plugins |
| Feed and timeline | Comments and project updates. No personal feed |
| Calendar and sync | Calendar with outside feeds; a free plugin gives **two-way CalDAV for events** with Apple Calendar, Nextcloud and others, with to-dos read-only |
| Notifications and reminders | In-app, email and phone notifications; "coming up" reminders |
| Offline | Not found |
| Mobile apps | Phone app; a self-hosted server needs a paid sign-in plugin to use it |
| AI and MCP | **MCP server** as a licensed plugin; many documented assistant recipes |
| Collaboration | Comments, mentions, reactions, clients, teams |
| User permissions | Roles per project; custom roles in a plugin |
| Accessibility and ADHD-friendly design | Font for low vision, "less stimulation" theme, reduced motion, right to left. Its own page lists gaps for keyboard and screen reader users |
| Other features found | Goals, timesheets, Pomodoro, daily intentions (cloud only), weekly planner |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- The only one of the 20 that designs openly for ADHD
- "What's your one thing today?" on the phone
- Publishes its accessibility gaps honestly

## Weaknesses

- Key daily features sit behind plugins or the cloud
- Still team and project shaped
- No offline use

## Worth adopting

- One thing today
- If-then daily intention
- A calmer, low-stimulation theme
- Publishing known accessibility gaps

## Worth avoiding

- Business canvases in a personal product
- Selling basic needs such as recurrence as an add-on

## Interface

![Leantime: My Work home](../../Total%20Screenshots/Leantime/01-my-work-home.webp)

*My Work home. [Source](https://github.com/Leantime/leantime/blob/e7939473877b64a95f24b4e41d7385237f87df25/public/assets/images/Screenshots/mywork-v3.5.png), AGPL-3.0.*

![Leantime: Board](../../Total%20Screenshots/Leantime/02-board.webp)

*Board. [Source](https://github.com/Leantime/leantime/blob/e7939473877b64a95f24b4e41d7385237f87df25/public/assets/images/Screenshots/kanban.png), AGPL-3.0.*

10 images are in [Total Screenshots](../../Total%20Screenshots/#leantime).

These images are linked, not copied, because no license that allows copying was found: [My Work](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-my-work-dashboard.webp), [Phone: one thing](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-mobile-app-one-thing.webp), [Phone: tasks](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-mobile-app-project-tasks.webp), [Reminders](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-reminders-coming-up.webp), [Calendar week](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-calendar-week-view.webp), [Docs](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-docs-wiki-spaces.webp), [Swimlanes](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-kanban-swimlanes.webp), [To-do details](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/using-leantime/leantime-todo-details.webp), [Notes](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/plugins/leantime-notes-notebooks.webp), [Pomodoro](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/plugins/leantime-pomodoro-timer-widget.webp), [Weekly planner](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/plugins/leantime-weekly-planner-plugin.webp), [AI: get unstuck](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/ai/leantime-ai-get-unstuck-steps.webp), [AI: brain dump to to-dos](https://github.com/Leantime/docs/blob/47fef54fb6846e1c81fc303e6c5b16c882f44a92/public/_images/ai/leantime-ai-notes-todos-brain-dump.webp).

## Evidence

- [README](https://github.com/Leantime/leantime/blob/e7939473877b64a95f24b4e41d7385237f87df25/README.md)
- [Domains](https://github.com/Leantime/leantime/blob/e7939473877b64a95f24b4e41d7385237f87df25/app/Domain)
- [Accessibility page](https://github.com/Leantime/docs/blob/main/src/content/docs/using-leantime/accessibility.md)
- [CalDAV plugin](https://github.com/Leantime/docs/blob/main/src/content/docs/plugins/caldav.md)
- [MCP guide](https://github.com/Leantime/docs/blob/main/src/content/docs/installation/leantime-mcp.md)
- [Daily intentions](https://github.com/Leantime/docs/blob/main/src/content/docs/plugins/daily-intentions.md)
