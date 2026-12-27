# Notes and knowledge

18 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| NOT-1 | **Independent Markdown notes** | Notes that need no task | Memos, tududi, Evernote | Reference text mixes with to-dos |
| NOT-2 | **Links between everything** | Notes, tasks, people and events, seen from both sides | Memos, Huly | Related things are separate |
| NOT-3 | **Attachments** | Files with preview | Memos, Evernote, Vikunja | Files get lost |
| NOT-4 | **Text search** | Finds posts, tasks and notes together | All | "I know I wrote it" |
| NOT-5 | **Search by meaning** | Finds without the exact words | Memos, Evernote | The words are forgotten |
| NOT-6 | **Import from other products** | Memos, Todoist, TickTick, Microsoft To Do, Trello, CSV | Vikunja, Super Productivity, WeKan | Starting over |
| NOT-7 | **Long documents with live co-editing** | Several writers at once | Huly, Plane, OpenProject | Shared documents |
| NOT-8 | **Note organization** | Tags, projects and pinned notes; folders optional | Evernote, Memos | Filing is a chore |
| NOT-9 | **Daily note** | A page for each day built from posts, tasks and events | Memos, Taskbook | "What did I do?" |
| NOT-10 | **Note history** | Earlier versions can be restored | Evernote, Huly, Redmine | Accidental overwriting |
| NOT-11 | **Note templates** | Reusable outlines | Evernote, Focalboard | Blank page |
| NOT-12 | **Tables, code, math and diagrams** | Richer content | Memos, Huly, Evernote | Technical notes |
| NOT-13 | **Text recognition in files** | Search inside pictures and PDFs | Evernote | Scans cannot be found |
| NOT-14 | **Meeting notes linked to events** | Opens from the calendar, ends in tasks and decisions | Evernote, OpenProject, Huly | Meetings leave no trace |
| NOT-15 | **Meeting recording and transcript** | Record, transcribe and summarize | Evernote, TickTick, Huly | Listening and writing together is hard |
| NOT-16 | **Ask my notes** | Answers with sources | Evernote, Memos (search) | Reading many notes |
| NOT-17 | **Public page** | Publish one note | Memos, Focalboard | Sharing outside |
| NOT-18 | **Highlights and saved articles** | Keep a passage with its address | Evernote | Reading is forgotten |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| NOT-1 | Medium | Must | None | Medium | MVP | Exported as readable Markdown files |
| NOT-2 | High | Should | FED-2 | Medium | V1 | Every link shows on both ends |
| NOT-3 | Medium | Should | PLT-1 | Medium | V1 | Included in backup and export |
| NOT-4 | High | Must | FED-1 | Medium | MVP | Under 300 ms for 50,000 items; English and Arabic |
| NOT-5 | High | Should | AI-1 | Large | V1 | Shows why a result matched; can run locally |
| NOT-6 | Medium | Should | TSK-1 | Medium | V1 | A report lists everything not imported; can be undone |
| NOT-7 | Low | Won't yet | NOT-1 | Very large | Later | Two offline writers merge without loss |
| NOT-8 | Medium | Should | NOT-1 | Small | V1 | A note never needs a folder |
| NOT-9 | Medium | Could | FED-1 | Small | V1 | Built automatically; adding text is optional |
| NOT-10 | Medium | Should | NOT-1 | Medium | V1 | Any version from the last 90 days can be restored |
| NOT-11 | Medium | Could | NOT-1 | Small | V2 | Inserted with one command |
| NOT-12 | Low | Could | NOT-1 | Medium | V2 | Remains readable as plain Markdown |
| NOT-13 | Medium | Could | NOT-3 | Large | V2 | Runs on the server without outside services |
| NOT-14 | High | Should | CAL-1, FED-2 | Medium | V2 | Every action item links to its line |
| NOT-15 | High | Could | CAP-4 | Very large | V2 | Clear consent reminder; audio deleted on schedule |
| NOT-16 | High | Should | NOT-5 | Large | V1 | 90% correct sources on a test set; says when it does not know |
| NOT-17 | Low | Won't yet | SEC-4 | Medium | Later | Off by default; expires |
| NOT-18 | Low | Could | CAP-11 | Medium | Later | Source and date are kept |
