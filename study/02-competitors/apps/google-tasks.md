# Google Tasks

A minimal list inside Gmail and Calendar.

| | |
| --- | --- |
| License | Commercial, part of Google Workspace |
| Price | Included with an account |
| Architecture and stack | Closed; not published in the pages read |
| Community | Not applicable; commercial product |
| How studied | Vendor pages, December 2026. The product was not used |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Lists, one level of subtasks, stars, repeats, date and time, deadline field since December 2026 |
| Notes and knowledge | A details field. Google Keep is separate, and its reminders moved to Tasks in 2026 |
| Feed and timeline | None |
| Calendar and sync | Shown in Google Calendar |
| Notifications and reminders | Notifications at the time set in the app |
| Offline | Not verified |
| Mobile apps | Android, iPhone, side panel on the web |
| AI and MCP | **Official MCP server** since November 2026 |
| Collaboration | Tasks assigned from Docs and Chat |
| User permissions | By source document |
| Accessibility and ADHD-friendly design | Very few choices |
| Other features found | API |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- Zero setup
- Sits beside mail and calendar

## Weaknesses

- The API drops the **time** of a task, so exact two-way sync is impossible
- Repeats are not in the API reference

## Worth adopting

- Tasks shown on the calendar without extra steps

## Worth avoiding

- An API that hides fields the app has

## Interface

**No image could be stored.** These are vendor images, and the vendor sites were blocked in the research environment. See the [list of missing images](../../Total%20Screenshots/#still-missing).

## Evidence

- [Google Tasks API reference](https://developers.google.com/tasks/reference/rest/v1/tasks)
- [Google Tasks API release notes](https://developers.google.com/workspace/tasks/release-notes.md)
- [9to5Google on Keep reminders](https://9to5google.com/2026/01/15/google-keep-reminders-migration-tasks-wide/)
