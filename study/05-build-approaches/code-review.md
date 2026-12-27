# Code Review of the Five Candidates

What the source code shows at fixed versions read on 27 December 2026. License is left out here on purpose. Everything was read, and nothing was run.

## Most important new fact: Huly is frozen

Huly's README now says: "This repository is frozen and is no longer actively maintained." It also says that the hosted service has shut down ([Huly source and README](https://github.com/hcengineering/platform)). Its last commit is from 9 November 2026. It remains a useful source of ideas, but Zodrac would be taking over about 688,000 lines alone.

## Measurements

| | tududi | Vikunja | Super Productivity | Memos | Huly |
| --- | --- | --- | --- | --- | --- |
| Version read | 1d514ad | bf67b88 | d45542b | d45e355 | November 2026 |
| First commit | Nov 2023 | Jun 2018 | Dec 2016 | Dec 2021 | Aug 2021 |
| Commits, six months | 705 | 3,186 | 2,536 | 641 | 131 |
| Source lines, about | 226,000 | 260,000 | 448,000 | 139,000 | 688,000 |
| Test lines, about | 118,000 | 181,000 | 745,000 | 102,000 | 135,000 |
| Test lines per source line | 0.5 | 0.7 | 1.7 | 0.7 | 0.2 |
| `any` types per 1,000 lines | 1.4 | Under 0.1 | 0.9 | Under 0.1 | 5.9 |
| Switched-off checks per 1,000 lines | Under 0.1 | 0.5 | 1.0 | 0.2 | 0.6 |

Counts come from simple scripts that leave out obvious generated code. `any` applies to TypeScript only, so it understates risk in tududi, whose backend is plain JavaScript with no type checks. These figures suggest where to look. They do not prove quality.

## tududi

| Topic | Finding |
| --- | --- |
| Architecture | One Express server with about 40 feature modules, plus a React app. Schedulers run inside the server |
| Database | PostgreSQL through Sequelize. Tasks are one wide table that also holds recurrence and more than 20 habit fields. Model definitions, not migrations, create a new database |
| API | REST with Swagger notes, plus CalDAV and 65 MCP tools |
| Sync | Browser queue replayed later; last write wins. New tasks get their ID from the server |
| Extending it | Webhooks, API and MCP. No plugin system was found |
| Technical debt | JavaScript backend, combined task and habit table, and one 3,500-line capture component |
| Feed fit | Weak. The inbox keeps original text, but an item is marked "processed" after conversion, and its table has no link to the resulting task. Reactions exist only on task comments |

## Vikunja

| Topic | Finding |
| --- | --- |
| Architecture | One Go program with a Vue app. Permission checks sit in the models, so every route shares them |
| Database | SQLite, MySQL or PostgreSQL. Clear tables, and about 200 migration files showing long care |
| API | Version 1 is frozen, and version 2 generates its own client. CI checks that both rules hold. MCP is built in |
| Sync | CalDAV and live updates. No offline editing was found |
| Extending it | An early plugin interface for routes, events and migrations, plus webhooks |
| Technical debt | Two API versions to support, and three databases to test |
| Feed fit | Weak. Reactions and comments exist, but tasks are the center and there are no free posts |

## Super Productivity

| Topic | Finding |
| --- | --- |
| Architecture | Angular app where the device holds the main copy. Desktop, Android and iPhone from one codebase |
| Database | Browser storage on the device. The server stores a log of operations, not tasks it can query |
| API | Rich plugin interface; local API and MCP on desktop only |
| Sync | The most advanced reviewed: operation log, vector clocks, encryption, and conflict tests |
| Extending it | The best plugin system reviewed, used by its own integrations |
| Technical debt | Large and complex. Its own design notes describe data lost during conflicts and the fixes made, a warning about how hard sync is |
| Feed fit | Weak. A server that cannot read tasks is hard to use for team feeds and server-side AI |

## Memos

| Topic | Finding |
| --- | --- |
| Architecture | One Go program with enforced layers. The cleanest code reviewed |
| Database | 14 tables on three database types. A comment is a memo with a parent, which gives simple threads |
| API | Defined once and published as REST, Connect and gRPC. Breaking changes are frequent |
| Sync | Reading copy and queue for new posts in the release candidate. Offline editing is ruled out for now |
| Extending it | API, webhooks and MCP. No plugin system |
| Technical debt | Low. The cost is upstream change, not poor code |
| Feed fit | **Strong for posts:** timeline, threads, reactions, relations, files and Spaces. **Missing:** every record type |

**[Seshat](https://github.com/amrelhusseiny/seshat) is an important precedent.** This MIT fork adds tasks, a calendar, reviewable AI memory and 57 MCP tools to Memos. It also gave up multiple users to do so, treats a task as a specially formatted post, and is only weeks old in public. It shows that Memos can be extended, and what gets traded away.

## Huly

| Topic | Finding |
| --- | --- |
| Architecture | More than 30 services, with CockroachDB, Elasticsearch, Redpanda, MinIO and Redis |
| Database | Every change is a stored transaction on typed objects. Types can be extended by modules at run time |
| API | A typed client over WebSocket |
| Sync | Live updates and shared document editing. No offline mode was found |
| Extending it | The strongest object model reviewed, with about 190 plugin packages |
| Technical debt | Many untyped values, few tests for its size, and no maintainer |
| Self-hosting | At least 2 processor cores and 8 GB of memory; 16 GB advised ([Huly self-hosting guide](https://github.com/hcengineering/huly-selfhost)) |
| Feed fit | Good parts: threads, reactions, saved messages and an activity stream. Built for teams, not private capture |

## What the review teaches

1. **No candidate has the needed center.** Four are organized around tasks or documents, and Memos around posts. None links one post to many records.
2. **Each is best at one thing:** Memos at posts, tududi at task breadth, Vikunja at permissions and API discipline, Super Productivity at offline sync, and Huly at an extensible model.
3. **Combining them by merging code will not work.** They use Go, JavaScript, Angular, Vue, React and Svelte. Ideas and small libraries carry over; application code mostly does not.
4. **Changing the center is the expensive part.** Putting posts under tududi or Vikunja touches permissions, search, sync, API and nearly every screen.
