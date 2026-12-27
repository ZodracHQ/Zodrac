# WeKan

A Trello-style board that has grown very wide.

| | |
| --- | --- |
| Repository | [wekan/wekan](https://github.com/wekan/wekan) at commit `bcea6b7` |
| License | MIT |
| Architecture and stack | Meteor and JavaScript; FerretDB with SQLite by default, MongoDB and others possible |
| Community and maintenance | 30,074 commits in six months, of which 29,949 are by one person. The volume suggests heavy automation; quality was not assessed |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Boards, swimlanes, lists, cards, subtasks, checklists, custom fields, templates, dependencies, WIP limits, recurring cards, rules and automation, voting, planning poker, time spent |
| Notes and knowledge | Markdown descriptions and attachments with in-file search. No independent notes |
| Feed and timeline | Board activity list; chat and email views |
| Calendar and sync | Several calendar views, iCal feed; server code for CalDAV list sync was found |
| Notifications and reminders | In-app tray and email; due-date notices |
| Offline | Not found as an editing mode |
| Mobile apps | Installable web app; no native app found |
| AI and MCP | No MCP server found |
| Collaboration | Comments, mentions, members, organizations, teams |
| User permissions | Board roles and admin roles, SAML, LDAP, OAuth2, passwordless |
| Accessibility and ADHD-friendly design | 234 languages, an accessibility page in the admin panel, font size and color choices |
| Other features found | Dozens of import and export formats, charts for Scrum and Kanban, billing and capacity tools |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- MIT license
- Unmatched import and export list
- Very wide language coverage

## Weaknesses

- Extreme feature sprawl; the menus are long lists
- Depends on one person
- Hard to review at this speed of change

## Worth adopting

- Its importer list as a checklist of formats Zodrac users may bring
- Per-person font, color and motion settings

## Worth avoiding

- Every feature visible in menus
- Growing sideways into billing and project accounting

## Interface

![WeKan: Board](../../Total%20Screenshots/WeKan/01-board.webp)

*Board. [Source](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/public/screenshot1.webp), MIT.*

![WeKan: Card open](../../Total%20Screenshots/WeKan/02-card-open.webp)

*Card open. [Source](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/public/screenshot2.webp), MIT.*

4 images are in [Total Screenshots](../../Total%20Screenshots/#wekan).

## Evidence

- [README](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/README.md)
- [CalDAV sync](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/server/caldavSync.js)
- [Recurring cards](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/server/cardRecurrenceSchedule.js)
