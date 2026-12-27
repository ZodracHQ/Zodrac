# Component Inventory

Every component worth reusing, adapting, connecting or building for Zodrac. **Nothing has been copied, installed or run.** Code locations are fixed to the version read on 27 December 2026.

- **Reused:** installed as a library, unchanged.
- **Adapted:** code copied into Zodrac and changed, keeping the notice.
- **Integrated:** a separate program that Zodrac talks to.
- **Rebuilt:** written new from observed behavior.
- **Original:** no usable source exists.
- **Avoided:** looked useful, but should not be used.

*Effort saved* is an estimate in person-weeks compared with writing it ourselves. The estimates are judgments, overlap in places and should not be added up. For license meaning, see [what can be reused](./component-reuse.md) and the [license review](../15-licensing/).

## Summary

| ID | Component | Module | Verdict | License | Weeks saved |
| --- | --- | --- | --- | --- | --- |
| [CMP-01](#cmp-01-sync-building-blocks) | Sync building blocks | Sync | Adapted | MIT | 6 to 12 |
| [CMP-02](#cmp-02-encrypted-backup-format) | Encrypted backup format | Platform | Adapted | MIT | 1 to 2 |
| [CMP-03](#cmp-03-plugin-interface) | Plugin interface | Extensions | Adapted | MIT | 1 to 3 |
| [CMP-04](#cmp-04-todoist-ticktick-and-microsoft-to-do-importers) | Todoist, TickTick and Microsoft To Do importers | Import | Adapted | MIT | 3 to 5 |
| [CMP-05](#cmp-05-stuck-task-helper) | Stuck-task helper | Focus | Adapted | MIT | 1 |
| [CMP-06](#cmp-06-focus-break-and-idle-rules) | Focus, break and idle rules | Focus | Rebuilt | MIT | 0 to 1 |
| [CMP-07](#cmp-07-short-text-syntax-for-tasks) | Short text syntax for tasks | Capture | Adapted | MIT | 1 to 2 |
| [CMP-08](#cmp-08-rich-text-editor-for-posts) | Rich text editor for posts | Feed | Reused | MIT | 4 to 8 |
| [CMP-09](#cmp-09-timeline-screens) | Timeline screens | Feed | Adapted | MIT | 2 to 4 |
| [CMP-10](#cmp-10-offline-queue-for-new-posts) | Offline queue for new posts | Feed | Adapted | MIT | 1 to 3 |
| [CMP-11](#cmp-11-memory-with-sources-and-review) | Memory with sources and review | Memory | Rebuilt | MIT | 1 to 2 |
| [CMP-12](#cmp-12-repeat-rules-and-time-zone-cases) | Repeat rules and time-zone cases | Tasks | Rebuilt | MIT in LICENSE | 1 to 2 |
| [CMP-13](#cmp-13-task-to-calendar-format) | Task to calendar format | Calendar | Adapted | MIT, as above | 2 to 3 |
| [CMP-14](#cmp-14-inbox-text-parsing-with-languages) | Inbox text parsing with languages | Capture | Adapted | MIT, as above | 1 |
| [CMP-15](#cmp-15-day-ranking-rules) | Day ranking rules | Planning | Rebuilt | MIT, as above | 0 to 1 |
| [CMP-16](#cmp-16-urgency-formula) | Urgency formula | Planning | Rebuilt | MIT | 0 to 1 |
| [CMP-17](#cmp-17-automation-rules) | Automation rules | Automation | Rebuilt | MIT | 0 to 1 |
| [CMP-18](#cmp-18-board-importers) | Board importers | Import | Adapted | MIT | 1 to 2 |
| [CMP-19](#cmp-19-focalboard-importers) | Focalboard importers | Import | Avoided | Source is AGPL-3.0 or commercial | 0 |
| [CMP-20](#cmp-20-calendar-connection-caldav) | Calendar connection (CalDAV) | Calendar | Reused | MIT | 4 to 6 |
| [CMP-21](#cmp-21-repeat-rules) | Repeat rules | Tasks, calendar | Reused | MIT | 3 to 5 |
| [CMP-22](#cmp-22-calendar-file-format) | Calendar file format | Calendar | Reused | MIT | 2 to 3 |
| [CMP-23](#cmp-23-dates-in-plain-language) | Dates in plain language | Capture | Reused | MIT | 2 to 4 |
| [CMP-24](#cmp-24-background-jobs) | Background jobs | Platform | Reused | MIT | 2 to 4 |
| [CMP-25](#cmp-25-sign-in) | Sign-in | Platform | Reused | MIT | 4 to 8 |
| [CMP-26](#cmp-26-accessible-controls) | Accessible controls | Interface | Reused | Apache-2.0 | 6 to 10 |
| [CMP-27](#cmp-27-web-notifications) | Web notifications | Reminders | Reused | MPL-2.0 | 1 to 2 |
| [CMP-28](#cmp-28-rich-text-for-long-notes) | Rich text for long notes | Notes | Reused | MIT core | 6 to 10 |
| [CMP-29](#cmp-29-phone-and-device-functions) | Phone and device functions | Phone | Reused | MIT | 10 to 20 |
| [CMP-30](#cmp-30-mcp-server) | MCP server | Assistant | Reused | MIT or Apache-2.0, by package | 2 to 4 |
| [CMP-31](#cmp-31-sync-service) | Sync service | Sync | Integrated (candidate) | Apache-2.0 since November 2026 | 8 to 16 |
| [CMP-32](#cmp-32-database-and-search-by-meaning) | Database and search by meaning | Platform | Integrated | PostgreSQL License | Not counted |
| [CMP-33](#cmp-33-speech-to-text) | Speech to text | Capture | Integrated | MIT | 8 or more |
| [CMP-34](#cmp-34-local-ai-models) | Local AI models | Assistant | Integrated | MIT | Not counted |
| [CMP-35](#cmp-35-backup) | Backup | Platform | Integrated | BSD-2-Clause | 3 to 5 |
| [CMP-36](#cmp-36-push-without-apple-or-google) | Push without Apple or Google | Reminders | Integrated (optional) | Apache-2.0 or GPL-2.0, at our choice | 1 to 2 |
| [CMP-37](#cmp-37-calendar-server) | Calendar server | Calendar | Integrated (optional) | GPL-3.0 | Not counted |
| [CMP-40](#cmp-40-post-record-and-source-link) | Post, record and source link | Feed | Original | MIT, ours | 0 |
| [CMP-41](#cmp-41-return-guarantee-for-undated-tasks) | Return guarantee for undated tasks | Attention | Original | MIT, ours | 0 |
| [CMP-42](#cmp-42-resume-card-and-calm-replan) | Resume card and calm replan | Attention | Original | MIT, ours | 0 |
| [CMP-43](#cmp-43-forgotten-commitments) | Forgotten commitments | Assistant | Original | MIT, ours | 0 |
| [CMP-44](#cmp-44-access-rules-and-separate-feeds) | Access rules and separate feeds | Security | Original | MIT, ours | 0 |
| [CMP-45](#cmp-45-apple-alarms-and-reminders-module) | Apple alarms and Reminders module | Phone | Original | MIT, ours | 0 to 1 |

**Count:** 12 reused, 11 adapted, 7 integrated, 6 rebuilt, 6 original and 1 avoided.

## What this shows

1. **Libraries save more than copied application code.** The largest savings come from Expo, accessible controls, the editor, sign-in and sync.
2. **Copying whole screens is rarely worth it.** The best applications use Angular, Vue, Go templates or Meteor. Their tests and rules carry over better than their code.
3. **The six original parts have no substitute.** They need the most care and the first tests.
4. **Three pairs compete.** Choose one from each after a short test: CMP-01 or CMP-31 for sync, CMP-08 or CMP-28 for the editor, and CMP-07 or CMP-14 for text parsing.

## Part of an application

### CMP-01 Sync building blocks

**Adapted.** Copy the parts for vector clocks, conflict resolution, upload planning and encryption, together with their tests. Zodrac needs its own server log, because this server cannot read task content.

| | |
| --- | --- |
| Source | [packages/sync-core](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/packages/sync-core); design in [docs/sync-and-op-log](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/docs/sync-and-op-log) |
| License and obligations | MIT. Keep the Super Productivity notice |
| Dependencies | `@noble/ciphers`, `hash-wasm`; no framework |
| Maintenance | Very active; about 4,800 lines and 14 test files |
| Integration complexity | High |
| Estimated weeks saved | 6 to 12 |
| Risks and alternatives | Its own notes describe past data loss. Alternative: PowerSync, or an original log |

### CMP-02 Encrypted backup format

**Adapted.** Use for encrypted exports. Do not write new cryptography.

| | |
| --- | --- |
| Source | [packages/sync-core/src/encryption](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/packages/sync-core/src/encryption) |
| License and obligations | MIT |
| Dependencies | As CMP-01 |
| Maintenance | Very active |
| Integration complexity | Low |
| Estimated weeks saved | 1 to 2 |
| Risks and alternatives | Needs outside security review |

### CMP-03 Plugin interface

**Adapted.** Use its shape and permission ideas when plugins arrive in V2.

| | |
| --- | --- |
| Source | [packages/plugin-api](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/packages/plugin-api) |
| License and obligations | MIT |
| Dependencies | None found beyond types |
| Maintenance | Very active |
| Integration complexity | Medium |
| Estimated weeks saved | 1 to 3 |
| Risks and alternatives | Tied to that application's concepts |

### CMP-04 Todoist, TickTick and Microsoft To Do importers

**Adapted.** Keep the parsing code and tests. Write new mapping to Zodrac records.

| | |
| --- | --- |
| Source | [todoist-import](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/packages/plugin-dev/todoist-import), [ticktick-import](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/packages/plugin-dev/ticktick-import), [ms-todo-import](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/packages/plugin-dev/ms-todo-import) |
| License and obligations | MIT |
| Dependencies | Its plugin interface only |
| Maintenance | Active; 20 test files together |
| Integration complexity | Low |
| Estimated weeks saved | 3 to 5 |
| Risks and alternatives | Export formats change without notice |

### CMP-05 Stuck-task helper

**Adapted.** Reuse the flow: name what blocks you, then see matching suggestions. Rewrite the text and check its claims.

| | |
| --- | --- |
| Source | [packages/plugin-dev/procrastination-buster](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/packages/plugin-dev/procrastination-buster) |
| License and obligations | MIT |
| Dependencies | Its plugin interface |
| Maintenance | Active |
| Integration complexity | Low |
| Estimated weeks saved | 1 |
| Risks and alternatives | Wording must avoid treatment claims |

### CMP-06 Focus, break and idle rules

**Rebuilt.** Rebuild from the behavior. Use its tests as a list of edge cases.

| | |
| --- | --- |
| Source | [focus-mode](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/src/app/features/focus-mode), [take-a-break](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/src/app/features/take-a-break), [idle](https://github.com/johannesjo/super-productivity/tree/d45542b09c3627ba492a766785c5f504270e0d14/src/app/features/idle) |
| License and obligations | MIT |
| Dependencies | Angular and NgRx |
| Maintenance | Very active |
| Integration complexity | High to extract |
| Estimated weeks saved | 0 to 1 |
| Risks and alternatives | The code is bound to Angular |

### CMP-07 Short text syntax for tasks

**Adapted.** Take the parsing and its test cases. Add Arabic.

| | |
| --- | --- |
| Source | [src/app/features/tasks/short-syntax.ts](https://github.com/johannesjo/super-productivity/blob/d45542b09c3627ba492a766785c5f504270e0d14/src/app/features/tasks/short-syntax.ts) |
| License and obligations | MIT |
| Dependencies | chrono-node |
| Maintenance | Active, with tests |
| Integration complexity | Low to medium |
| Estimated weeks saved | 1 to 2 |
| Risks and alternatives | Many options; keep only a few |

### CMP-08 Rich text editor for posts

**Reused.** Install as a package behind our own editor interface. Compare with Tiptap in a short test.

| | |
| --- | --- |
| Source | [usememos/editor](https://github.com/usememos/editor), used in [web/src/components/MemoEditor](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613/web/src/components/MemoEditor) |
| License and obligations | MIT |
| Dependencies | React 18 or later |
| Maintenance | Very new: first release 12 October 2026, 44 releases since |
| Integration complexity | Low |
| Estimated weeks saved | 4 to 8 |
| Risks and alternatives | Fast-changing, one organization. Alternative: Tiptap |

### CMP-09 Timeline screens

**Adapted.** Borrow parts of the layout and behavior. Replace data access, and end the list instead of loading forever.

| | |
| --- | --- |
| Source | [PagedMemoList](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613/web/src/components/PagedMemoList), [ActivityCalendar](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613/web/src/components/ActivityCalendar), [MemoReactionListView](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613/web/src/components/MemoReactionListView), [MemoMetadata](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613/web/src/components/MemoMetadata) |
| License and obligations | MIT |
| Dependencies | React, `@usememos/ui` |
| Maintenance | Very active |
| Integration complexity | Medium |
| Estimated weeks saved | 2 to 4 |
| Risks and alternatives | Copied parts stop receiving updates |

### CMP-10 Offline queue for new posts

**Adapted.** Study first. Take the queue, draft and pending file handling if CMP-01 does not cover them.

| | |
| --- | --- |
| Source | [web/src/lib/offline](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613/web/src/lib/offline) |
| License and obligations | MIT |
| Dependencies | Browser storage |
| Maintenance | New, in a release candidate |
| Integration complexity | Medium |
| Estimated weeks saved | 1 to 3 |
| Risks and alternatives | Covers new posts only, not edits |

### CMP-11 Memory with sources and review

**Rebuilt.** Rebuild in TypeScript from its documented behavior: sources, review and retention.

| | |
| --- | --- |
| Source | [core/memory](https://github.com/amrelhusseiny/seshat/tree/b45208bc797fc4d779d1bf4bfe2fd30ac9d10dd7/core/memory), [docs/memory.md](https://github.com/amrelhusseiny/seshat/blob/b45208bc797fc4d779d1bf4bfe2fd30ac9d10dd7/docs/memory.md) |
| License and obligations | MIT. Notices for both Seshat and Memos |
| Dependencies | Go, SQLite, model providers |
| Maintenance | Weeks old, one author |
| Integration complexity | High to extract |
| Estimated weeks saved | 1 to 2 |
| Risks and alternatives | Young and mostly AI-written. Alternative: a plain table; Mem0 (Apache-2.0) |

### CMP-12 Repeat rules and time-zone cases

**Rebuilt.** Turn the test cases into our own. Use a library for the rules (CMP-21).

| | |
| --- | --- |
| Source | [backend/modules/tasks/recurringTaskService.js](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/backend/modules/tasks/recurringTaskService.js) and [its tests](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/backend/tests/integration/recurring-tasks-dst.test.js) |
| License and obligations | MIT in LICENSE; `package.json` says ISC. Ask the maintainer to confirm |
| Dependencies | Sequelize, Node.js |
| Maintenance | Very active, one main author |
| Integration complexity | Medium |
| Estimated weeks saved | 1 to 2 |
| Risks and alternatives | The stored model differs from the calendar standard |

### CMP-13 Task to calendar format

**Adapted.** Take the field mapping and time-zone handling for `VTODO`.

| | |
| --- | --- |
| Source | [backend/modules/caldav/icalendar](https://github.com/chrisvel/tududi/tree/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/backend/modules/caldav/icalendar) |
| License and obligations | MIT, as above |
| Dependencies | Node.js |
| Maintenance | Active |
| Integration complexity | Medium |
| Estimated weeks saved | 2 to 3 |
| Risks and alternatives | Apple Reminders no longer uses this path |

### CMP-14 Inbox text parsing with languages

**Adapted.** Compare with CMP-07 on a shared set of sentences and keep one.

| | |
| --- | --- |
| Source | [backend/modules/inbox/nlpParsers.js](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/backend/modules/inbox/nlpParsers.js), [backend/modules/inbox/nlpLocales.js](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/backend/modules/inbox/nlpLocales.js) |
| License and obligations | MIT, as above |
| Dependencies | None found beyond Node.js |
| Maintenance | Active |
| Integration complexity | Low |
| Estimated weeks saved | 1 |
| Risks and alternatives | Two parsers would confuse people |

### CMP-15 Day ranking rules

**Rebuilt.** Its clear, written ordering is a good pattern. Zodrac's order must include the return guarantee.

| | |
| --- | --- |
| Source | [backend/modules/daily-plan/ranking.js](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/backend/modules/daily-plan/ranking.js) |
| License and obligations | MIT, as above |
| Dependencies | Node.js |
| Maintenance | Active |
| Integration complexity | Low |
| Estimated weeks saved | 0 to 1 |
| Risks and alternatives | Copying the order would copy its gaps |

### CMP-16 Urgency formula

**Rebuilt.** Rebuild the idea in a few lines: every factor visible, and age raises old tasks.

| | |
| --- | --- |
| Source | [src/Task.cpp](https://github.com/GothenburgBitFactory/taskwarrior/blob/4acdfb73c74f3a6d304c0967a492905f14336588/src/Task.cpp), [doc/man/taskrc.5.in](https://github.com/GothenburgBitFactory/taskwarrior/blob/4acdfb73c74f3a6d304c0967a492905f14336588/doc/man/taskrc.5.in) |
| License and obligations | MIT |
| Dependencies | C++ |
| Maintenance | Active |
| Integration complexity | Low |
| Estimated weeks saved | 0 to 1 |
| Risks and alternatives | Its age factor alone is too weak to guarantee a return |

### CMP-17 Automation rules

**Rebuilt.** Use the 49 small rules as a catalog of triggers and actions.

| | |
| --- | --- |
| Source | [app/Action](https://github.com/kanboard/kanboard/tree/6cefec6b612f91009a759f5a1689167f9199aa51/app/Action) |
| License and obligations | MIT |
| Dependencies | PHP |
| Maintenance | Maintenance mode, still patched |
| Integration complexity | Low |
| Estimated weeks saved | 0 to 1 |
| Risks and alternatives | Too many rules overwhelm. Offer about ten |

### CMP-18 Board importers

**Adapted.** Take the field mapping as a reference and rewrite the storage part.

| | |
| --- | --- |
| Source | [models/trelloCreator.js](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/models/trelloCreator.js), [models/jiraCreator.js](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/models/jiraCreator.js), [models/csvCreator.js](https://github.com/wekan/wekan/blob/bcea6b702cec496f0b1df28ed0e800db491b9f4a/models/csvCreator.js) |
| License and obligations | MIT |
| Dependencies | Meteor |
| Maintenance | Very active, one main author |
| Integration complexity | Medium |
| Estimated weeks saved | 1 to 2 |
| Risks and alternatives | Bound to Meteor. Trello JSON is easy to read directly |

### CMP-19 Focalboard importers

**Avoided.** Do not copy. CMP-04 and CMP-18 cover the need.

| | |
| --- | --- |
| Source | [import](https://github.com/mattermost-community/focalboard/tree/a84bbb65e32edf972856b329417096ac413518e9/import) |
| License and obligations | Source is AGPL-3.0 or commercial; only compiled releases are MIT |
| Dependencies | Node.js |
| Maintenance | Not maintained |
| Estimated weeks saved | 0 |
| Risks and alternatives | License risk |

## Libraries

### CMP-20 Calendar connection (CalDAV)

**Reused.** Use behind our own calendar interface.

| | |
| --- | --- |
| Source | [natelindev/tsdav](https://github.com/natelindev/tsdav) |
| License and obligations | MIT |
| Dependencies | 2 packages |
| Maintenance | 2.5.3, 22 December 2026; one publisher |
| Integration complexity | Medium |
| Estimated weeks saved | 4 to 6 |
| Risks and alternatives | One publisher. Alternative: a small client of our own |

### CMP-21 Repeat rules

**Reused.** Use for the calendar standard, with our own rule for "after completion".

| | |
| --- | --- |
| Source | [ggaabe/rrule-temporal](https://github.com/ggaabe/rrule-temporal) |
| License and obligations | MIT |
| Dependencies | 1 package |
| Maintenance | 2.3.2, 14 December 2026; one publisher |
| Integration complexity | Low |
| Estimated weeks saved | 3 to 5 |
| Risks and alternatives | One publisher. Alternative: rrule (BSD-3-Clause, last release 2023) |

### CMP-22 Calendar file format

**Reused.** Read and write iCalendar data. Keep the original text for unknown fields.

| | |
| --- | --- |
| Source | [Neuvernetzung/ts-ics](https://github.com/Neuvernetzung/ts-ics) |
| License and obligations | MIT |
| Dependencies | 1 package |
| Maintenance | 2.4.10, 17 December 2026 |
| Integration complexity | Low |
| Estimated weeks saved | 2 to 3 |
| Risks and alternatives | Alternative: ical.js (MPL-2.0) |

### CMP-23 Dates in plain language

**Reused.** Use for English; add an Arabic module.

| | |
| --- | --- |
| Source | [wanasit/chrono](https://github.com/wanasit/chrono) |
| License and obligations | MIT |
| Dependencies | None |
| Maintenance | 2.10.3, October 2026 |
| Integration complexity | Low |
| Estimated weeks saved | 2 to 4 |
| Risks and alternatives | Arabic support not confirmed |

### CMP-24 Background jobs

**Reused.** Reminders, sync and backups run as jobs in PostgreSQL.

| | |
| --- | --- |
| Source | [timgit/pg-boss](https://github.com/timgit/pg-boss) |
| License and obligations | MIT |
| Dependencies | 4 packages |
| Maintenance | 12.43.0, 17 December 2026; one publisher |
| Integration complexity | Low |
| Estimated weeks saved | 2 to 4 |
| Risks and alternatives | Alternative: Graphile Worker (MIT) |

### CMP-25 Sign-in

**Reused.** Passwords, passkeys, two-factor and single sign-on. Keep access rules in our own code.

| | |
| --- | --- |
| Source | [better-auth](https://github.com/better-auth/better-auth) |
| License and obligations | MIT |
| Dependencies | 17 packages |
| Maintenance | 1.7.32, 23 December 2026 |
| Integration complexity | Medium |
| Estimated weeks saved | 4 to 8 |
| Risks and alternatives | Security-critical. Pin versions and watch advisories |

### CMP-26 Accessible controls

**Reused.** Menus, dialogs, date fields and right-to-left behavior.

| | |
| --- | --- |
| Source | [adobe/react-spectrum](https://github.com/adobe/react-spectrum) |
| License and obligations | Apache-2.0 |
| Dependencies | 8 packages |
| Maintenance | 1.23.0, December 2026; Adobe |
| Integration complexity | Low |
| Estimated weeks saved | 6 to 10 |
| Risks and alternatives | Alternative: Radix (MIT) |

### CMP-27 Web notifications

**Reused.** Use unchanged.

| | |
| --- | --- |
| Source | [web-push](https://github.com/web-push-libs/web-push) |
| License and obligations | MPL-2.0: changes to its own files must be shared |
| Dependencies | 4 packages |
| Maintenance | 4.0.0, November 2026 |
| Integration complexity | Low |
| Estimated weeks saved | 1 to 2 |
| Risks and alternatives | Low |

### CMP-28 Rich text for long notes

**Reused.** Use only the MIT packages. Store Markdown.

| | |
| --- | --- |
| Source | [ueberdosis/tiptap](https://github.com/ueberdosis/tiptap) |
| License and obligations | MIT core; some paid extensions are not |
| Dependencies | ProseMirror |
| Maintenance | 3.35.3, December 2026; company-backed |
| Integration complexity | Medium |
| Estimated weeks saved | 6 to 10 |
| Risks and alternatives | Choose either this or CMP-08, not both |

### CMP-29 Phone and device functions

**Reused.** Notifications, storage, calendar, widgets and share sheet.

| | |
| --- | --- |
| Source | [expo/expo](https://github.com/expo/expo) |
| License and obligations | MIT |
| Dependencies | React Native |
| Maintenance | 58, December 2026; company-backed |
| Integration complexity | Medium |
| Estimated weeks saved | 10 to 20 |
| Risks and alternatives | Yearly upgrades take work. Build on our own machines, not only the paid service |

### CMP-30 MCP server

**Reused.** Zodrac defines the tools and permissions.

| | |
| --- | --- |
| Source | [Official TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) |
| License and obligations | MIT or Apache-2.0, by package |
| Dependencies | Small |
| Maintenance | Active |
| Integration complexity | Low |
| Estimated weeks saved | 2 to 4 |
| Risks and alternatives | The protocol changed greatly in July 2026 |

## Separate programs

### CMP-31 Sync service

**Integrated (candidate).** Test against CMP-01 in the first proof.

| | |
| --- | --- |
| Source | [powersync-ja/powersync-service](https://github.com/powersync-ja/powersync-service) |
| License and obligations | Apache-2.0 since November 2026 |
| Dependencies | Its own service and storage |
| Maintenance | 1.32.4; company-backed |
| Integration complexity | Medium |
| Estimated weeks saved | 8 to 16 |
| Risks and alternatives | Another service to run; dependence on one company |

### CMP-32 Database and search by meaning

**Integrated.** Runs as the second container.

| | |
| --- | --- |
| Source | [PostgreSQL](https://www.postgresql.org/), [pgvector](https://github.com/pgvector/pgvector) |
| License and obligations | PostgreSQL License |
| Dependencies | None |
| Maintenance | Mature |
| Integration complexity | Low |
| Estimated weeks saved | Not counted |
| Risks and alternatives | Major upgrades need a guided step |

### CMP-33 Speech to text

**Integrated.** Optional container, or the phone's own speech function.

| | |
| --- | --- |
| Source | [ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp) |
| License and obligations | MIT; model terms are separate |
| Dependencies | A model file |
| Maintenance | 1.9.6; active |
| Integration complexity | Low |
| Estimated weeks saved | 8 or more |
| Risks and alternatives | Arabic quality must be tested |

### CMP-34 Local AI models

**Integrated.** The owner installs it. Zodrac connects over the network.

| | |
| --- | --- |
| Source | [ollama/ollama](https://github.com/ollama/ollama) |
| License and obligations | MIT; model terms are separate |
| Dependencies | Much memory |
| Maintenance | Active |
| Integration complexity | Low |
| Estimated weeks saved | Not counted |
| Risks and alternatives | Small models may extract poorly |

### CMP-35 Backup

**Integrated.** Encrypted copies to a chosen place, with a restore test.

| | |
| --- | --- |
| Source | [restic/restic](https://github.com/restic/restic) |
| License and obligations | BSD-2-Clause |
| Dependencies | None |
| Maintenance | 0.20.0; active |
| Integration complexity | Low |
| Estimated weeks saved | 3 to 5 |
| Risks and alternatives | The person must keep the key safe |

### CMP-36 Push without Apple or Google

**Integrated (optional).** A second channel for critical reminders.

| | |
| --- | --- |
| Source | [binwiederhier/ntfy](https://github.com/binwiederhier/ntfy) |
| License and obligations | Apache-2.0 or GPL-2.0, at our choice |
| Dependencies | None |
| Maintenance | 2.39.0; active |
| Integration complexity | Low |
| Estimated weeks saved | 1 to 2 |
| Risks and alternatives | Needs its own phone app |

### CMP-37 Calendar server

**Integrated (optional).** For owners who want their own calendar server.

| | |
| --- | --- |
| Source | [Kozea/Radicale](https://github.com/Kozea/Radicale) |
| License and obligations | GPL-3.0: separate program only |
| Dependencies | Python |
| Maintenance | 3.9.4; active |
| Integration complexity | Low |
| Estimated weeks saved | Not counted |
| Risks and alternatives | Never copy its code |

## No reuse found: original work

### CMP-40 Post, record and source link

**Original.** The center of Zodrac. Build first, with the most tests.

| | |
| --- | --- |
| Source | None of the reviewed projects does this |
| License and obligations | MIT, ours |
| Dependencies | PostgreSQL |
| Integration complexity | High |
| Estimated weeks saved | 0 |
| Risks and alternatives | Design errors here are the most expensive |

### CMP-41 Return guarantee for undated tasks

**Original.** Plain rules with automatic checks.

| | |
| --- | --- |
| Source | Ideas from Taskwarrior, tududi and Tasks.org |
| License and obligations | MIT, ours |
| Dependencies | None |
| Integration complexity | Medium |
| Estimated weeks saved | 0 |
| Risks and alternatives | Too much returning feels like nagging |

### CMP-42 Resume card and calm replan

**Original.** Rules and screens.

| | |
| --- | --- |
| Source | Partial ideas in Super Productivity and Leantime |
| License and obligations | MIT, ours |
| Dependencies | None |
| Integration complexity | Medium |
| Estimated weeks saved | 0 |
| Risks and alternatives | The benefit is a hypothesis |

### CMP-43 Forgotten commitments

**Original.** Suggestions with the original words.

| | |
| --- | --- |
| Source | Research only |
| License and obligations | MIT, ours |
| Dependencies | AI gateway |
| Integration complexity | High |
| Estimated weeks saved | 0 |
| Risks and alternatives | Wrong suggestions reduce trust |

### CMP-44 Access rules and separate feeds

**Original.** One rule layer used by every route, with tests for each role.

| | |
| --- | --- |
| Source | Design ideas from Vikunja and Kan (AGPL-3.0: read, not copied) |
| License and obligations | MIT, ours |
| Dependencies | PostgreSQL row security |
| Integration complexity | High |
| Estimated weeks saved | 0 |
| Risks and alternatives | A mistake exposes private data |

### CMP-45 Apple alarms and Reminders module

**Original.** Small Swift module.

| | |
| --- | --- |
| Source | [expo-alarm-kit](https://www.npmjs.com/package/expo-alarm-kit) (MIT) is a young example |
| License and obligations | MIT, ours |
| Dependencies | Swift, AlarmKit, EventKit |
| Maintenance | One author |
| Integration complexity | Medium |
| Estimated weeks saved | 0 to 1 |
| Risks and alternatives | Apple changes its rules yearly |

## Obligations checklist

- `THIRD_PARTY_NOTICES` with the full text of every license, from the first commit.
- A note at the top of every copied file: source, version and license.
- Automatic license checks on direct and indirect packages in every build.
- MPL-2.0 packages stay unchanged, or their changed files are published.
- GPL and AGPL programs are only contacted over the network, and are never bundled into the application image without advice.
- Confirm the tududi license mismatch with its maintainer before copying any of its code.

## Limits

- Dependencies were read from package files. Indirect dependencies were not audited.
- No component was tested, so integration complexity is a reading, not a finding.
- Licenses can change between versions. Check again at the moment of use.
