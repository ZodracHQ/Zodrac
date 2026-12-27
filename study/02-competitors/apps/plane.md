# Plane

Team project management, close to Jira and Linear.

| | |
| --- | --- |
| Repository | [makeplane/plane](https://github.com/makeplane/plane) at commit `6f14055` |
| License | AGPL-3.0 |
| Architecture and stack | React and TypeScript web apps, Python (Django) API, PostgreSQL, a separate live-editing server |
| Community and maintenance | Very active: 507 human commits by 75 people in six months; latest tag v1.5.3 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Work items with states, priority, start and target date, estimate points, labels, sub-items, blocking and other relations, work item types, drafts, archive; cycles (sprints), modules, saved views, intake queue; list, board, calendar, table and timeline layouts |
| Notes and knowledge | Pages with a rich editor and live editing; personal stickies (quick notes) |
| Feed and timeline | Activity log on each work item. No personal posting feed |
| Calendar and sync | A calendar layout by date. No CalDAV or outside calendar sync was found |
| Notifications and reminders | In-app and email notifications. No personal reminders were found in the code read |
| Offline | Not found. A service worker file exists in the web build, but no offline editing |
| Mobile apps | None in this repository |
| AI and MCP | AI help in the editor through a configurable provider. An MCP server is offered separately by the vendor and was not reviewed |
| Collaboration | Comments, mentions, assignees, reactions, public boards |
| User permissions | Workspace and project roles: admin, member, guest |
| Accessibility and ADHD-friendly design | Accessibility labels are widely used (374 files). Nothing aimed at ADHD |
| Other features found | API, webhooks, analytics, exports, importers, instance administration |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Fast, dense and well-designed screens
- Intake queue separates raw requests from planned work
- Several layouts over the same data

## Weaknesses

- Built for teams with a process, so heavy for one person
- Five deployable apps plus services to run yourself
- Part of the feature set is only in paid editions

## Worth adopting

- Intake as a waiting room before work is accepted
- Peek view: open an item without losing the list
- Stickies as a place for loose thoughts

## Worth avoiding

- Mandatory project before a task can exist
- Sprint vocabulary in a personal product

## Interface

**No image could be stored.** The project publishes its images on servers that were blocked in the research environment. See the [list of missing images](../../Total%20Screenshots/#still-missing).

## Evidence

- [Data model](https://github.com/makeplane/plane/blob/6f1405541db8882ba343e8cf428ad1f56568735c/apps/api/plane/db/models)
- [README](https://github.com/makeplane/plane/blob/6f1405541db8882ba343e8cf428ad1f56568735c/README.md)
