# Architecture for Each Capability

How the proposed core would support each of the 20 capabilities the founder named. **Everything here is a proposed design.** Nothing is built, and the [technology](./technology-stack.md) is recommended, not selected. Facts about other products are in the [application profiles](../02-competitors/apps/).

## One model under everything

```mermaid
erDiagram
    ACCOUNT ||--o{ MEMBERSHIP : has
    SPACE ||--o{ MEMBERSHIP : has
    SPACE ||--o{ POST : contains
    SPACE ||--o{ RECORD : contains
    POST ||--|{ REVISION : "keeps versions"
    REVISION ||--o{ SOURCE_LINK : "exact words"
    SOURCE_LINK }o--|| RECORD : supports
    RECORD }o--o{ RECORD : relates
    RECORD ||--o{ SCHEDULE : "dates and repeats"
    SCHEDULE ||--o{ DELIVERY : "reminder sent"
    RECORD ||--o{ REMOTE_COPY : "synced with"
    RECORD ||--o{ RESUME_POINT : "stopped at"
    POST ||--o{ GRANT : "shared by"
    RECORD ||--o{ GRANT : "shared by"
    SPACE ||--o{ OPERATION : "every change"
```

Five rules hold it together:

1. **Everything belongs to one space**, personal or shared, and never to two.
2. **Everything has one identity**, made on the device.
3. **Every change is an operation** that can be replayed, traced and undone.
4. **A record can have many sources, and a post can have many records.** Neither owns the other.
5. **The server checks access in one place**, for screens, search, sync, AI, export and notifications.

## 1. Personal and shared feeds

- A feed is a view of the posts in a space, in time order. It is not a separate store.
- Reading a shared feed never copies posts into a personal one. The two have separate screens and searches.
- System events live in `OPERATION`, not among posts.
- **First:** personal feed in the MVP, shared feeds in V2, but `SPACE` exists from the first migration.
- **Main risk:** adding spaces later would touch every query. That is why they come first in the model and last in the screens.

## 2. Independent notes and documents

- A note is a record with Markdown text. It needs no post.
- Tiptap edits it. Markdown remains the stored form, so notes stay readable without Zodrac.
- Live co-editing would add a Yjs document beside the Markdown for chosen notes only.
- **First:** MVP; history in V1; co-editing later.
- **Main risk:** some rich content does not survive Markdown. Limit the editor to what can be stored.

## 3. Tasks and subtasks

- A task has a title, state, optional dates, estimate, importance, parent and review date.
- The database refuses an open, undated task without a review date. The product promise becomes a rule that cannot be forgotten.
- Subtasks are tasks with a parent. Checklists are text inside a task.
- **First:** MVP.

## 4. Several tasks from one post

- Each `SOURCE_LINK` stores the post, the version, the start and end of the words, and a copy of the quoted text.
- Editing the post creates a new version. Links keep pointing to the old one, and Zodrac offers to move them.
- The post shows its records and their states. Finishing one changes nothing in the text.
- **First:** MVP by hand; AI suggestions in V1.
- **Main risk:** wrong positions after edits. The copy of the quoted text allows a check and a repair.

### Deletion and retention

The founder's rule is that posts stay as permanent context, subject to the person's own deletion and retention choices.

| Choice | Post text | Records | Source view |
| --- | --- | --- | --- |
| Keep (default) | Stays | Stay | Opens the words |
| Hide | Stays, out of the feed | Stay | Opens the words |
| Erase | Removed everywhere, including quoted copies, search and AI data | Stay unless also chosen | "Source erased on 3 March" |
| Retention rule | Erased after a set time, with a notice first | Stay | As for erase |

Backups remove erased text when they expire, on a schedule stated on screen.

## 5. Projects and workspaces

- A project is a record that groups others inside one space. A workspace is a space.
- Items can belong to one project and link to others.
- **First:** simple projects in the MVP; goals and areas in V1.

## 6. Reminders and recurring commitments

- `SCHEDULE` holds the rule, the time zone and whether the next date counts from the calendar or from completion.
- Only the next occurrence exists as a real task, so missed ones do not pile up.
- A background job creates `DELIVERY` rows, each with a unique key and a result for each device.
- **First:** single reminders in the MVP; repeats in V1.
- **Main risk:** time zones and daylight saving. A shared test set comes before the code.

## 7. Two-way calendar sync

- One adapter for each kind of calendar: iCal, CalDAV, Google, Microsoft and the iPhone app.
- `REMOTE_COPY` stores the remote ID, version, last synced value and original data. Comparing three values finds true conflicts.
- Nothing is deleted remotely in bulk without confirmation. See [calendar sync](../07-calendar-reminders-focus/calendar-sync.md) and [Apple integration](../07-calendar-reminders-focus/apple-integration.md).
- **First:** reading in the MVP, CalDAV in V1, Google and Microsoft in V2.

## 8. Personal and organizational knowledge

- Posts, notes and files share one search index in PostgreSQL: words first, meaning in V1.
- Every index row carries its space and access rule, so a search cannot return what a screen would hide.
- Decisions are records with a source, reason and date.
- **First:** word search in the MVP.
- **Main risk:** Arabic word search needs its own testing.

## 9. Contacts and relationships

- A contact is a private record in the person's own space, linked to posts, tasks and events.
- "Waiting for" is a task linked to a contact with a check-in date.
- A contact and a Zodrac account can be linked, but private notes about a person are never visible to them.
- **First:** V1.

## 10. Habits and goals

- A habit has a rule such as "three times this week", plus entries. It uses the same scheduler as reminders.
- A goal links to projects and habits, and gets its progress from them.
- **First:** V1.

## 11. Interruption recovery

- Stopping a session, switching tasks or being away writes a `RESUME_POINT`: task, place, open links and an optional line.
- Returning after minutes shows one card. Returning after days runs the calm replan, which is plain code and proposes a new plan.
- **First:** MVP. This and capability 4 are the center of the product.
- **Main risk:** whether it helps is a hypothesis. It must be measured.

## 12. Voice capture and transcription

- Audio is a post with a file. The text arrives later as an added version, and the original audio stays until the person's rule removes it.
- Three routes: on the phone, on the owner's server with whisper.cpp, or by a chosen cloud provider.
- **First:** V1.
- **Main risk:** quality in Arabic and in mixed speech. Test before promising it.

## 13. Intelligent scheduling

- Plain rules produce a valid plan: dates, dependencies, capacity and returning items. AI may reorder and explain it.
- A separate checker rejects any plan that overlaps an event, exceeds capacity or drops a promised item, whoever produced it.
- **First:** rules in the MVP; AI draft in V1; suggested time slots in V2.

## 14. AI memory

- A memory is a sentence with a source link, date, scope and state: proposed, accepted, outdated or forgotten.
- The assistant uses accepted memories only. Forgetting removes the sentence and its search data.
- Personal and organizational memory are in different spaces, so they cannot mix.
- **First:** V1. See [personal memory](../08-projects-memory-people-habits/#personal-memory).

## 15. MCP server and client

- The server exposes a small set of tools over the same access layer. Tokens are capture only, read, propose or change.
- Changes from outside arrive as suggestions unless the token allows direct change, and carry the name of the tool.
- The client, in V2, treats everything it reads as untrusted. Reading untrusted text removes permission for outside actions until the person confirms.
- **First:** server in V1, client in V2. Design for the July 2026 protocol. See [AI and MCP](../12-ai-and-mcp/).

## 16. Modular extensions

- Inside, each module has a public interface, and no module reads another's tables.
- Outside, extension grows in steps: webhooks and API, then MCP, then automation rules, then sandboxed plugins.
- **First:** boundaries from the start; webhooks and API in V1; plugins later.
- **Main risk:** a plugin interface published too early freezes mistakes for ten years.

## 17. Offline-first sync

```mermaid
sequenceDiagram
    participant D as Device
    participant S as Server
    D->>D: Save change and operation locally
    D->>S: Send waiting operations
    S->>S: Check access, merge field by field, number them
    S-->>D: Accepted number, or a reason
    S-->>D: Changes from other devices
    D->>D: Apply, keep both texts on a real conflict
```

- The device answers the person at once. The network comes second.
- The server gives a single order. Different fields merge. The same field keeps the later value and stores the earlier one in history. Conflicting text is kept twice.
- A device offline for longer than the server's log downloads a fresh copy, and then sends what it still has.
- When access is withdrawn, the device removes its copy at the next contact. A device that never reconnects cannot be forced to.
- **First:** offline posts in the MVP; full editing in V1, after a proof.
- **Main risk:** the highest technical risk in the project.

## 18. Automated backups and recovery

- A daily job writes a database dump and files, encrypted, to a place the owner chooses.
- A monthly job restores the latest copy into a temporary database and compares counts and checksums.
- Every upgrade starts with a backup. The health page shows the last success in plain words.
- **First:** MVP.

## 19. Fine-grained permissions

- Three layers: membership role in a space, optional grants on a post or record, and limits on a token.
- Policies are data and tested code, not scattered conditions. PostgreSQL row rules act as a second barrier.
- Every new route must have a test for each role, or the build fails.
- **First:** owner-only rules in the MVP; roles and grants in V2.

## 20. Personal and organizational isolation

| Boundary | Rule |
| --- | --- |
| Storage | Every row carries its space, and row rules enforce it |
| Search and AI | Each space has its own index scope; one question searches one scope unless the person asks for more |
| Memory | No automatic flow from personal to shared, or back |
| Files | Addresses are checked on every request |
| Export | A person exports their own spaces; an organization exports its own |
| Leaving | The organization keeps its space; the person keeps theirs |
| Administration | Account management does not open private content in the interface or API |

**The honest limit:** whoever controls the server can read its database. Employers and families should know this. People who do not trust the operator should run their own server.

- **First:** the space column and tests in the MVP. Strict isolation between organizations starts as one installation each.

## What must exist in the first version

Some things are cheap now and very expensive later. They belong in the first migration even if no screen shows them:

- Spaces and the single access layer
- IDs made on the device, and operations for every change
- Post versions and exact source links
- Time zone stored with every date and time
- Review date rule for undated tasks
- Text direction and language on every text
- Erase and retention states
- A published export format

## Open technical questions

| Question | How to answer | When |
| --- | --- | --- |
| Own sync log or PowerSync? | Same random conflict test on both | Proof stage |
| Does web storage on iPhone survive weeks unused? | Test on real devices | Proof stage |
| Is Arabic word search good enough in PostgreSQL? | 200 real queries | Before MVP is complete |
| Can small local models extract tasks in Arabic and English? | Fixed test set | Before V1 |
| How large does the operation log grow in ten years? | Simulate 100 changes a day | Proof stage |
