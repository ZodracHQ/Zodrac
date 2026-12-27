# Tasks.md

A board where each card is a Markdown file.

| | |
| --- | --- |
| Repository | [BaldissaraMatheus/Tasks.md](https://github.com/BaldissaraMatheus/Tasks.md) at commit `8f43374` |
| License | MIT |
| Architecture and stack | Small Node.js (Koa) server, SolidJS front end; Markdown files in folders |
| Community and maintenance | No commits in six months; version 3.3.0 |
| How studied | Source code and documentation. The product was not run |

## Features found

| Area | What was found |
| --- | --- |
| Task management | Lanes, cards, colored tags, due dates written in the text, sorting, bulk actions, search |
| Notes and knowledge | Every card is a Markdown document; images supported |
| Feed and timeline | None |
| Calendar and sync | None |
| Notifications and reminders | None found |
| Offline | Not found as an editing mode; installable web app |
| Mobile apps | Installable web app only |
| AI and MCP | None |
| Collaboration | None. No user accounts were found |
| User permissions | None: put it behind your own sign-in |
| Accessibility and ADHD-friendly design | Full keyboard navigation, light and dark |
| Other features found | One Docker image, custom colors, several languages |

"Not found" means not seen in the material read. It is not proof that the feature does not exist.

## Strengths

- **Plain files**: data is readable without the app
- Very small to host

## Weaknesses

- No accounts, reminders or history

## Worth adopting

- Folder of Markdown files as an export format
- Keyboard map shown with ?

## Worth avoiding

- Storing structured facts only as text

## Interface

![Tasks.md: Card open, from the demo](../../Total%20Screenshots/Tasks-md/01-card-open-from-the-demo.webp)

*Card open, from the demo. [Source](https://github.com/BaldissaraMatheus/Tasks.md/blob/8f43374183fb4f1f7bd465b04b85ae4bde834827/public/demo.gif), MIT.*

![Tasks.md: Folders as boards](../../Total%20Screenshots/Tasks-md/02-folders-as-boards.webp)

*Folders as boards. [Source](https://github.com/BaldissaraMatheus/Tasks.md/blob/8f43374183fb4f1f7bd465b04b85ae4bde834827/public/directories-organization-1.png), MIT.*

## Evidence

- [README](https://github.com/BaldissaraMatheus/Tasks.md/blob/8f43374183fb4f1f7bd465b04b85ae4bde834827/README.md)
- [Server](https://github.com/BaldissaraMatheus/Tasks.md/blob/8f43374183fb4f1f7bd465b04b85ae4bde834827/backend/server.js)
- [Shortcuts](https://github.com/BaldissaraMatheus/Tasks.md/blob/8f43374183fb4f1f7bd465b04b85ae4bde834827/KEYBOARD_SHORTCUTS.md)
