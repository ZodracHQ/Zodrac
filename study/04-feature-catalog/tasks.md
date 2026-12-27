# Tasks

28 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| TSK-1 | **Independent tasks with optional fields** | A task needs only a title | All task applications | Required fields stop entry |
| TSK-2 | **Undated tasks that always return** | Each has a review date and comes back | Taskwarrior, tududi and Tasks.org (partly) | Undated tasks disappear |
| TSK-3 | **First step and "make it smaller"** | A tiny first action on any task | Todoist, tududi, Goblin Tools | Starting feels impossible |
| TSK-4 | **Separate due and "do on" dates** | When it must be done, and when to work on it | Todoist, Taskwarrior, Tasks.org, tududi | False deadlines create guilt |
| TSK-5 | **Estimate ranges and history** | Rough size, improved by your own record | Super Productivity, Plane, Habitica | Time is misjudged |
| TSK-6 | **Recurring tasks** | By calendar, or counted from completion | Tasks.org, Todoist, Super Productivity | Rebuilding routines by hand |
| TSK-7 | **Waiting for someone** | Tracks who owes what, with a check-in date | tududi, Any.do | Others' promises are forgotten |
| TSK-8 | **If-then plans** | "If I sit down after lunch, then I open the form" | Leantime | Intentions fade |
| TSK-9 | **Let go, restore and trash** | End a task without failure | Memos, Apple Reminders, Vikunja | Guilt lists grow |
| TSK-10 | **Subtasks** | Steps under a task, to any useful depth | Most applications | Large work has no shape |
| TSK-11 | **Checklists** | Light tick boxes inside a task or note | Habitica, WeKan, TickTick | Small steps do not deserve full tasks |
| TSK-12 | **Dependencies** | A task can wait for another | OpenProject, Vikunja, Taskwarrior | Blocked work is suggested too early |
| TSK-13 | **Priority and importance** | Importance is kept apart from urgency | Taskwarrior, Todoist | Urgent work hides important work |
| TSK-14 | **Tags** | Free labels across tasks, notes and posts | Memos, Taskwarrior, Todoist | Projects do not fit everything |
| TSK-15 | **Hide until a date** | Out of sight until it can be done | Taskwarrior, tududi, Tasks.org | Future work clutters today |
| TSK-16 | **List view** | Plain lists with sorting and grouping | All | Overview |
| TSK-17 | **Board view** | Columns by state or label | Plane, Kan, WeKan, Kanboard, Vikunja | Some people think in stages |
| TSK-18 | **Table view** | Rows with editable cells | Plane, Vikunja, Focalboard | Changing many items |
| TSK-19 | **Saved filters** | Keep a useful question | Todoist, Vikunja, Kanboard, Taskwarrior | Repeated searching |
| TSK-20 | **Change several items at once** | Select many and edit | Taskwarrior, Tasks.md, Vikunja | Cleaning up takes hours |
| TSK-21 | **Comments on tasks** | Discussion beside the work | Most team applications | Context sits in chat |
| TSK-22 | **Templates** | Reuse a set of tasks | Todoist, Focalboard, Huly, TickTick | Repeating projects start from zero |
| TSK-23 | **Custom fields** | Extra typed information | Focalboard, OpenProject, Redmine | Special needs |
| TSK-24 | **Undo everywhere** | One step back for any change | Taskwarrior, Super Productivity | Fear of mistakes |
| TSK-25 | **Duplicate and merge** | Copy, or join two of the same | Vikunja, Nextcloud Tasks | The same thought is captured often |
| TSK-26 | **Quick difficulty** | Easy, medium or hard instead of minutes | Habitica | Estimating is tiring |
| TSK-27 | **Grocery and shared simple lists** | Fast lists grouped by type | Any.do, Apple Reminders | Family errands |
| TSK-28 | **Attachments on tasks** | Files beside the work | Most applications | Hunting for the file |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| TSK-1 | High | Must | None | Small | MVP | Created with a title alone, with or without a post |
| TSK-2 | High | Must | TSK-1 | Large | MVP | No undated open task ever lacks a review date; default three a day, set from one to seven |
| TSK-3 | High | Must | TSK-1 | Small | MVP | Added in under 10 seconds; works without AI |
| TSK-4 | High | Must | TSK-1 | Small | MVP | Missing a "do on" date is never shown as overdue |
| TSK-5 | High | Should | FOC-1 | Medium | V1 | Shows a range and past results; never required |
| TSK-6 | High | Should | TSK-1 | Large | V1 | Passes a published test set including daylight saving; one missed copy at most |
| TSK-7 | High | Should | PEO-1 | Small | V1 | Returns on the check-in date with the person's name |
| TSK-8 | High | Could | TSK-1 | Small | V1 | Created in under 15 seconds; never required |
| TSK-9 | High | Must | TSK-1 | Small | MVP | Restorable for 30 days with all links |
| TSK-10 | High | Must | TSK-1 | Medium | MVP | Two levels shown by default; finishing the last asks about the parent |
| TSK-11 | Medium | Should | TSK-1 | Small | V1 | Any line can become a task |
| TSK-12 | Medium | Should | TSK-1 | Medium | V1 | Blocked tasks never appear as Now; circles are refused |
| TSK-13 | High | Should | TSK-1 | Small | V1 | Three levels at most; the reason is visible |
| TSK-14 | Medium | Should | TSK-1 | Small | V1 | Rename and merge affect everything in one action |
| TSK-15 | High | Should | TSK-1 | Small | V1 | Counted while hidden, and returns on time |
| TSK-16 | Medium | Must | TSK-1 | Medium | MVP | 10,000 tasks scroll smoothly on a mid-range phone |
| TSK-17 | Medium | Could | TSK-16 | Medium | V2 | Full use by keyboard, without dragging |
| TSK-18 | Low | Could | TSK-16 | Medium | V2 | Edits are undoable in one step |
| TSK-19 | Medium | Could | NOT-4 | Medium | V2 | Written in plain words and also editable by choice |
| TSK-20 | High | Should | TSK-16 | Small | V1 | One undo restores everything |
| TSK-21 | Low | Could | TEA-1 | Small | V2 | Comments are searchable and exported |
| TSK-22 | Medium | Could | TSK-10 | Medium | V2 | Dates shift from one chosen date |
| TSK-23 | Low | Could | TSK-1 | Large | Later | Off by default; hidden until used |
| TSK-24 | High | Must | None | Medium | MVP | Every change in the MVP can be undone for at least 10 seconds, and later from history |
| TSK-25 | High | Should | TSK-1 | Medium | V1 | Merging keeps both source links |
| TSK-26 | High | Could | TSK-5 | Small | V1 | One tap; used by suggestions |
| TSK-27 | Low | Could | TEA-1 | Medium | V2 | Two phones ticking offline end with the same list |
| TSK-28 | Medium | Should | NOT-3 | Small | V1 | Opens from the Now card |
