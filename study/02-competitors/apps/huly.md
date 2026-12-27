# Huly

An all-in-one workplace: issues, documents, chat, calls, people, calendar.

| | |
| --- | --- |
| Repository | [hcengineering/platform](https://github.com/hcengineering/platform) at commit `a1dd19d` |
| License | EPL-2.0 |
| Architecture and stack | TypeScript and Svelte front end; more than 30 server modules; CockroachDB, search, queue and storage services |
| Community and maintenance | **Frozen.** The README says the repository is no longer maintained and that hosted Huly has shut down |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Issues with templates, sub-issues, related issues, components, milestones, time tracking; personal action items that are planned on a calendar |
| Notes and knowledge | Documents with live editing, inline comments, drawing board, Mermaid diagrams, versions, review and approval; typed cards with relations and tags |
| Feed and timeline | Inbox and chat with activity on every object. Chat channels act as team timelines |
| Calendar and sync | Personal and team planner, Google Calendar integration |
| Notifications and reminders | Inbox, per-type notification settings, email and Telegram |
| Offline | Only editor-level hints were found; no offline mode |
| Mobile apps | No native app found; documentation describes mobile browser access |
| AI and MCP | AI bot with live transcription of calls. No MCP server found |
| Collaboration | Chat, video rooms, shared documents, team planner |
| User permissions | Spaces with roles, private spaces, guest access, space types |
| Accessibility and ADHD-friendly design | Not described in the documentation read |
| Other features found | GitHub two-way sync, Gmail, recruiting, leads, surveys, training, test management, file drive |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- The strongest object model of the group: everything is a typed object with relations
- Chat, documents and tasks link to each other naturally

## Weaknesses

- No longer maintained
- Very large to run and to understand
- Too many modules visible at once

## Worth adopting

- Turning a line in a document into an action item, and placing it on the calendar
- One inbox for every object type

## Worth avoiding

- Shipping many modules at once
- A platform that needs many services

## Interface

These images are linked, not copied, because no license that allows copying was found: [Inbox](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/inbox-peek.png), [Issue](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/tracker-issuepeek.png), [New issue](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/tracker-create-issue.png), [Team planner](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/team-planner.png), [Document with notes](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/documents-note.png), [Document with diagram](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/documents-mermaid.png), [Milestones](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/milestones-tracker-view.png), [Live transcription](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/hulia-live-transcription.png), [Drawing board](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/drawing-board.png), [People calendar](https://github.com/hcengineering/huly-docs/blob/60ea044092478375b34223cbbffdeb79225f1cd9/src/assets/screenshots/huly/human-resources.png).

## Evidence

- [README with the freeze notice](https://github.com/hcengineering/platform/blob/a1dd19d4f7699e8b8d9e0dbeb610c7884b6255bc/README.md)
- [Plugins](https://github.com/hcengineering/platform/blob/a1dd19d4f7699e8b8d9e0dbeb610c7884b6255bc/plugins)
- [Services](https://github.com/hcengineering/platform/blob/a1dd19d4f7699e8b8d9e0dbeb610c7884b6255bc/services)
