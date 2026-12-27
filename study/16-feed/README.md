# The Feed

**The founder has made the feed a mandatory architectural requirement (27 December 2026).** This page turns it into behavior, a data model and tests. Nothing has been built.

## What the founder asked for

A personal timeline in the style of Memos, where anything can be captured at once without deciding how to organize it.

- A post can become, or connect to, notes, tasks and subtasks, reminders, events, projects, contacts, knowledge, decisions, files, habits, goals, follow-ups and AI memory.
- **The original post stays available as the source**, even after records are made from it.
- Posts can be private, or shared with chosen people or teams. Personal and organizational feeds are separate.
- The assistant reads posts, finds actions, suggests links and schedules, and notices forgotten commitments.
- Posts can hold text, voice, images, documents, links, tags, references, threads and reactions.

## What research says

| Area | Finding | Meaning for Zodrac |
| --- | --- | --- |
| Capture without filing | In interviews with 27 knowledge workers, speed mattered most, and people avoided deciding on categories while capturing. To-dos were the most common type among 533 scraps ([Bernstein et al. 2008](https://people.csail.mit.edu/msbernst/papers/TOIS-final-with-refs.pdf)) | Strong support for posting first and organizing later |
| Personal timelines | Over two years, 420 people wrote 66,151 short notes. They ranged from keeping everything to constantly tidying. Only 19% of notes were ever found again by keyword search ([Van Kleek et al. 2011](https://people.csail.mit.edu/emax/papers/chi2011-finders-keepers.pdf)) | A timeline alone does not bring things back. The return rules are essential |
| Daily journals | No study was found in this search that tests whether a daily journal helps adults with ADHD finish work | Offer a day view, but claim no benefit |
| Work microblogging | A field study found that sharing small updates helped awareness within and across teams ([Zhao et al. 2011](https://pure.psu.edu/en/publications/microbloggings-impact-on-collaboration-awareness-a-field-study-of/); abstract only) | Supports team feeds; overload is not covered by the abstract |
| AI finding commitments | Users of an email assistant valued catching forgotten tasks most. They disliked suggestions that were wrong, outdated or already done ([AI-powered reminders, CSCW 2024](https://erichorvitz.com/AI_powered_collaborative_reminders_CSCW_2024.pdf)) | Check whether something is done before suggesting it |
| Turning messages into tasks | A 2020 system matched the agreement between human annotators when writing to-dos from email promises ([Smart To-Do 2020](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/04/SmartToDo.pdf)) | Feasible, but tested on office email in English |
| Feeds and ADHD | A 2026 study of 302 people reported that those with ADHD more often stayed longer than intended on recommended short videos, and more often regretted it ([Misirlic, Mayr and Lex 2026 (news release)](https://www.eurekalert.org/news-releases/1146989); news release only) | Avoid ranking, endless scrolling and engagement goals |

**Activity streams** are a different thing: a log of what happened ("Mona completed a task"). The W3C has a standard vocabulary for them ([W3C Activity Streams vocabulary](https://w3.org/TR/activitystreams-vocabulary)). Zodrac needs both, kept apart: *posts* are written by people, and *activity* is recorded by the system. Mixing them buries human words under machine events.

## Reconciling the feed with less distraction

The first version of this study said Zodrac should have no feed. That advice was aimed at social feeds and was too broad. The risk comes from how feeds usually work, not from a timeline of one's own words.

| A Zodrac feed does | It never does |
| --- | --- |
| Show posts in time order | Rank by engagement or predicted interest |
| End: "You are up to date" | Scroll without end or load automatically |
| Open with the cursor ready and the Now card on top | Open on other people's posts |
| Deliver shared posts in a digest | Send a notification for each post or reaction |
| Keep reactions as quiet acknowledgments | Show follower counts, totals or popularity |
| Keep personal and organizational feeds on separate screens | Mix work into personal time |

That this is calm enough is a hypothesis. It needs testing with people who have ADHD.

## How it looks

![Wireframe of the feed: a capture box, the Now card, then posts by day with linked records and one optional suggestion](../10-ux-design/images/feed.svg)

The feed becomes the home screen. The [Now card](../10-ux-design/) sits inside it, so there is still one clear next action. The separate inbox disappears: an unsorted post in the feed *is* the inbox item.

## Data model

```mermaid
erDiagram
    FEED ||--o{ POST : holds
    POST ||--|{ REVISION : "keeps every version"
    POST ||--o{ POST : "replies to"
    POST ||--o{ ATTACHMENT : carries
    POST ||--o{ REACTION : receives
    POST ||--o{ GRANT : "shared through"
    REVISION ||--o{ LINK : "is source of"
    LINK }o--|| RECORD : "points to"
    REVISION ||--o{ SUGGESTION : "leads to"
    SUGGESTION |o--o| RECORD : "accepted as"
    RECORD ||--o{ ACTIVITY : logs
```

A **record** is a task, note, reminder, event, project, contact, decision, habit, goal, follow-up or memory. Four rules hold the design together:

1. **A post is never converted.** Making a task creates a new record, and the post stays where it was.
2. **A link remembers the exact words.** It stores the post, its version and the part of the text used, so "Why is this here?" always has an answer.
3. **Records live on their own.** Finishing or changing a task never edits the post. Records can also be made without a post.
4. **Edits keep history.** Deleting a post that has records asks first. The person can hide the post and keep it as a private source, or erase it completely. Erasing removes the text everywhere, and its records say "source erased".

Rule 4 balances the founder's wish to keep the source with the person's right to erase their own words.

## From post to record

| Becomes | Typical signal | Suggested or automatic? |
| --- | --- | --- |
| Task, subtask | "need to", "check", a list of actions | Suggested |
| Reminder | "remind me", a time | Automatic only when asked for directly |
| Event | Date, time and people | Suggested |
| Follow-up | "she will send", "waiting for" | Suggested |
| Decision | "we decided", "we keep" | Suggested |
| Note, knowledge | Long text, how-to, a link with comment | Suggested |
| Project, contact | A known or repeated name | Link suggested; creation suggested |
| Habit, goal | "every day", "by summer" | Suggested |
| AI memory | A lasting preference or fact | Suggested, with its own approval |
| File | Any attachment | Automatic; the file stays on the post |

Most posts need no record, and that is a good result. A post with an unanswered action still falls under the [undated task guarantee](../06-capture-tasks-notes/undated-tasks.md): after seven days it returns once as a question.

**Forgotten commitments** are found by comparing posts with records: a promise with no task, a "waiting for" with no answer, or a decision with no next step. Results appear in the weekly review with the original words, never as an accusation.

## Sharing

| Audience | Who sees it |
| --- | --- |
| Only me (default) | The author |
| Chosen people | Named people, until access is removed |
| Space | Members of a family, team or organization feed |

- Each post shows its audience in words before and after posting.
- Private records made from a shared post stay private.
- Moving a personal post into an organization makes a copy, after a clear confirmation. The original remains the person's own.
- Posts written in an organization's feed belong to its space and follow its retention rules. This is stated in the box while writing.
- The assistant answers only from what the asking person can read. Personal posts never feed organizational answers.
- Public posts are left out until there is a demonstrated need.

## Tests that must always pass

- Every record made from a post opens the exact source words.
- No action on a record changes the post.
- A person without access cannot find a post through search, links, AI answers, notifications or exports.
- Posting works with no network and no AI, and survives closing the app.
- The feed always reaches an end.

## Projects that already do part of this

| Project | License | What it shows |
| --- | --- | --- |
| Memos | MIT | The best open timeline: comments, reactions, relations, attachments and Spaces. No records |
| [Seshat](https://github.com/amrelhusseiny/seshat) | MIT | A single-user fork of Memos that adds tasks, a calendar, reviewable AI memory and 57 MCP tools. Tasks are posts in a set format, so post and record are one thing. New, and mostly written by an AI agent |
| [Blinko](https://github.com/blinkospace/blinko) | GPL-3.0 | Cards with quick, note and to-do types, and AI search. To-dos have no due date field in the schema |
| [NoteTrace](https://github.com/TraceApps/notetrace) | AGPL-3.0 | Checklists with due dates and reminders, offline editing, and an optional timeline |
| [Daynode](https://github.com/Metrohan/daynode) | MIT | Sticky notes that turn into tasks. A very small new project by one author |
| [Ech0](https://github.com/lin-snow/Ech0) | AGPL-3.0 | A personal publishing timeline |
| [Rote](https://github.com/Rabithua/Rote) | PolyForm Noncommercial | A note timeline; not open source |
| [Twos listing](https://apps.apple.com/us/app/twos/id1097350934) | Commercial | Tasks, notes and events in one daily list, with rollover |

**No project was found that keeps the post as a permanent source and links it to many kinds of record.** That is Zodrac's opening, and it is also why no candidate meets the requirement today.
