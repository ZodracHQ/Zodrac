# Work Items

Codes such as FED-2 refer to the [feature catalog](../study/04-feature-catalog/). "Done" means written and tested, not yet reviewed by a person.

## 1. Core backend

- [x] Accounts, sessions, and sign-up that closes after the first account
- [x] Personal space made on first sign-in; shared spaces and roles in the data model (SEC-3, partly)
- [x] Posts, replies, tags, versions, hiding (FED-1)
- [x] Several tasks from one post, linked to the exact words of the exact version (FED-2, FED-9)
- [x] Erasing a post removes its words from every table (FED-11, partly: backups come in step 2)
- [x] Tasks, first step, "do on" and "due" dates, subtasks, letting go and restoring (TSK-1, TSK-3, TSK-4, TSK-9, TSK-10 partly)
- [x] Undated tasks always return, three a day by default, one to seven by choice (TSK-2)
- [x] Today: one thing now, with its reason (PLN-1, PLN-2, both partly)
- [x] Undo for every change to a task (TSK-24, partly)
- [x] Word search (NOT-4) and export as JSON (PLT-3, partly)
- [x] Every route tested for people who are signed out or outside the space
- [ ] Review by the founder, and by an experienced developer

## 2. Complete personal backend

| Item | Finished when |
| --- | --- |
| Files on posts: images, audio, documents | A file address is refused to anyone outside the space |
| Links between posts, reactions, pinned posts, saved views, posts per day for the calendar | Every part of the Memos-style pages has data behind it |
| Notes as records (NOT-1) | Exported as readable Markdown files |
| Simple projects (PRJ-1) | Removing a project leaves every task with a place |
| A post left without an answer returns once after seven days | It returns once, and never twice |
| Focus sessions and the resume card (FOC-1, FOC-2, FOC-3) | The place is saved within 5 seconds of stopping |
| Calm replan after days away (PLN-4) | A usable plan after seven missed days, with no overdue total |
| Dates written in words, in English and Arabic (CAP-5) | 95% exact on a fixed test set |
| Reminders with a time and time zone, quiet hours (REM-1, REM-9) | Correct across clock changes, and never sent twice |
| Undo for posts | The same rule as for tasks |
| Passkey or two-factor sign-in, recovery codes, device list (SEC-1, SEC-2) | Signing a device out works within one minute |
| Import of an export (PLT-3) | Export, import and export again gives the same data |
| Encrypted daily backup and monthly test restore (PLT-2, SEC-6) | A stolen backup cannot be read, and the restore is checked without help |
| PostgreSQL row rules as a second barrier | A query that forgets the access check returns nothing |
| Response types published in the API description | The web app uses them without hand-written copies |

## 3. Offline proof

Throwaway code, on a separate branch.

| Item | Finished when |
| --- | --- |
| Our own change log and PowerSync, on the same random conflict test | No lost change in 10,000 runs |
| Browser storage on a real iPhone | Limits known after three weeks |
| Growth of the change log | Ten years of 100 changes a day simulated |

## 4. Web app: Me

React, with the turquoise design. Each page follows the layout of Memos.

- [ ] Timeline with the capture box, calendar, views and tags
- [ ] Post page with replies, versions and linked tasks
- [ ] Making a task by selecting words in a post
- [ ] Today, with the returning tasks and their three answers
- [ ] Tasks, with a count for every state
- [ ] Calendar, map, attachments, archive, search, settings, sign-in
- [ ] Capture offline (CAP-2): no lost post in 1,000 random tests
- [ ] English and Arabic, right to left, with keyboard and screen reader checks

## 5. Daily use

| Item | Finished when |
| --- | --- |
| Install on the founder's server, after approval | See [Server](./server.md) |
| Weekly record of what was caught, what came back and what was missed | Four weeks written down |

## 6. MCP and AI

| Item | Finished when |
| --- | --- |
| Tokens for capture only, read, suggest or change, with an end date | Each level is tested against every tool |
| MCP server: capture, search, read today, suggest changes, complete a task, save a resume point | Works from Claude |
| Suggestions, with their source, that a person accepts or ignores | Nothing is changed before acceptance |
| Choice of AI provider, including none and local | Every feature works with AI off |
| Finding tasks in a post | 90% found and under 2% invented, on the test set |

## 7. Zodrac Circle

| Item | Finished when |
| --- | --- |
| Create a Circle, invite, change role, leave, remove | Access ends at the next request |
| Company feed with audience shown on every post | Personal posts never appear in it |
| Threads with a title and a conclusion, in the manner of Twist | An open thread can be found until it is closed |
| Team tasks: requests that can be accepted, questioned or declined (TEA) | No task without an owner or a review day |
| Returning tasks for a team | Undated team tasks come back to someone |
| One daily digest in place of a notification for each post | At most one a day by default |
| Private data stays private from administrators (ENT-4) | The API refuses, with tests |

## 8. Automations

| Item | Finished when |
| --- | --- |
| Rules: when, if, then | The same event never runs a rule twice |
| MCP client for outside tools, each switched on separately | Text from outside cannot start an outside action without a person |
| History of every run | Each change shows its rule and can be undone |

## 9. iPhone app

Needs a paid Apple developer membership, so it waits for the founder's approval. See [Apple integration](../study/07-calendar-reminders-focus/apple-integration.md).
