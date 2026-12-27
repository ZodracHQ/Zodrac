# Product Roadmap

**Proposed, not approved.** Stages end when their gate is met, not on a date. Dates depend on who will build, which has not been decided.

```mermaid
flowchart LR
    A[0. Decide] --> B[1. Proof]
    B --> C[2. Personal use]
    C --> D[3. Outside testers]
    D --> E[4. MVP complete]
    E --> F[5. Version 1]
    F --> G[6. Version 2]
```

Following the founder's decision of 27 December 2026, **paid interviews are deferred**. The first evidence comes from the founder's own daily use, and then from outside testers.

| Stage | Effort, person-months | Result |
| --- | --- | --- |
| 1. Proof | 1 to 2 | Answers on the riskiest parts |
| 2 and 3. MVP core | 5 to 11 | A usable personal product |
| 4. MVP complete | 3 to 6 | Installable by others |
| 5. Version 1 | 10 to 20 | Phone app, offline editing, AI, calendar sync |
| 6. Version 2 | 6 to 14 | Families, teams, wider sync |
| **Total** | **25 to 53** | |

*Estimates with AI help and an experienced developer, spread by judgment from the [effort study](../05-build-approaches/effort-with-ai.md). They exclude upkeep.*

## Stage 0: Decide

The founder reviews this study and answers the [open decisions](../FOUNDER-DECISIONS.md).

**Gate:** architecture, first scope and a named technical reviewer approved in writing.

## Stage 1: Proof

Small, throwaway tests of the parts that could sink the plan. **This is the first step that involves code, so it needs approval.**

| Test | Pass |
| --- | --- |
| Two devices edit offline, with our own log and with PowerSync | No lost change in 10,000 random runs |
| One post becomes three records | Every record opens its exact words after edits |
| Storage and notifications of a web app on a real iPhone | Known limits, measured over three weeks |
| Extraction from 200 sample posts in English and Arabic | Close enough to the [AI targets](../12-ai-and-mcp/#quality) to continue |

**Gate:** the first two pass. If not, reconsider the foundation. Then estimate the effort again.

## Stage 2: Personal use

The founder uses the MVP core every day for four weeks, on a home or small server.

- Keep a short weekly record: what was captured, what came back, what was missed, and which other app was opened instead.
- Write down expectations before starting, to limit wishful reading of the results.

**Gate:** used on at least 20 of 28 days, no lost data, and at least one real task rescued by each of the three behaviors. If the founder does not use it, others will not.

One person's experience, especially the creator's, is weak evidence. It finds faults. It does not prove value.

## The MVP core

Built before stage 2, and improved before stage 3.

The smallest version that tests the idea with one user and one server:

| Included | IDs |
| --- | --- |
| Personal feed, with records linked to their source post | FED-1, FED-2, FED-9, FED-11, FED-18 |
| Capture, offline and with simple dates | CAP-1, CAP-2, CAP-5, CAP-12 |
| Tasks, subtasks, first step, dates, lists, undo, let go | TSK-1, TSK-3, TSK-4, TSK-9, TSK-10, TSK-16, TSK-24 |
| Undated tasks that return | TSK-2 |
| Now, reasons and calm replan | PLN-1, PLN-2, PLN-4 |
| Focus, resume card, capture during focus | FOC-1, FOC-2, FOC-3 |
| Search, installation, export, web app | NOT-4, PLT-1, PLT-3, PLT-4 |
| Automatic backup, because real daily life will be in it | PLT-2 |
| Safe basics: sign-in, sessions, access layer, encryption, deletion | SEC-1, SEC-2, SEC-3, SEC-6, SEC-7, ENT-4 |
| Calm and accessible by default | ACC-1, ACC-2, ACC-4, ACC-5, ACC-6 |

That is 39 of the 48 MVP features. The catalog now lists safety and accessibility basics separately, which is why the count is higher than in earlier drafts. No AI is needed, which keeps the test clean.

## Stage 3: Outside testers

15 to 20 people outside the project use it for four weeks: about two thirds adults who identify as having ADHD, and one third with heavy workloads. They are volunteers. Do not ask for medical records. Short, unpaid conversations at the start and end replace the deferred interviews.

**Gate:** see the measures below.

## Stage 4: MVP complete

Adds receiving shares from other apps, notes, simple projects, calendar reading, reminders with quiet hours, private text and a health page, and safe updates (CAP-3, NOT-1, PRJ-1, CAL-1, REM-1, REM-9, REM-10, REM-11, PLT-9).

**Gate:** no lost data in crash, offline and restore tests. A person who is not a developer can install it. Security review passed.

## Stage 5: Version 1

The iPhone and Android app, dependable alarms, an Apple Reminders inbox, offline editing, rich posts with threads and voice, suggested records, forgotten commitments, AI with a choice of provider, voice, MCP server, CalDAV sync, contexts, adaptive reminders, habits, contacts, imports and Arabic.

**Gate:** AI meets its [quality targets](../12-ai-and-mcp/), and calendar sync passes its [test list](../07-calendar-reminders-focus/calendar-sync.md).

## Stage 6: Version 2

Shared posts, family and team feeds, handover, reports, two-way Apple Reminders, widgets, Google and Microsoft two-way sync, MCP client and automation rules.

Enterprise audit and provisioning, live co-editing and location reminders come later, on demand.

## Measures for the MVP

| Question | Measure | Go | Rethink |
| --- | --- | --- | --- |
| Do people stay? | Still active in week 4 | 40% or more | Under 20% |
| Do people come back after a gap? | Return within 7 days of missing 2 or more | 50% or more | Under 25% |
| Does the return slot help? | Shown items that get an answer | 30% or more | Under 10%, or most call it nagging |
| Does the resume card help? | Used when shown, and rated useful | 50% or more | Under 20% |
| Is it calmer? | Weekly question on feeling in control | Rises for most | Falls for most |

The thresholds are judgments, not benchmarks. With 15 to 20 people the results show direction, not proof. Collect measures only with consent, and never include task content.

## Risks

The full list, with scores and responses, is in the [risk register](../17-risk-register/). The four highest are growing scope, no committed technical reviewer, people leaving after two weeks, and dependence on one maintainer.

## Beyond version 2

| Years | Aim |
| --- | --- |
| 1 to 2 | Prove the three behaviors; reach version 1; find a second maintainer |
| 3 to 5 | Shared spaces proven with real families and teams; plugins only if the inside is stable; decide on funding |
| 6 to 10 | Slow, safe change: long support periods, tested upgrades from any version of the last two years, and open governance |

A ten-year product depends less on the first technology choice than on four habits: a readable export, few dependencies, tested upgrades, and more than one person who understands the core.
