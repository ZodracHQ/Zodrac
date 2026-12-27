# Product Roadmap

**Proposed, not approved.** Stages end when their gate is met, not on a date. Dates depend on who will build, which has not been decided.

```mermaid
flowchart LR
    A[0. Decide] --> B[1. Listen]
    B --> C[2. Foundation proof]
    C --> D[3. MVP core]
    D --> E[4. MVP complete]
    E --> F[5. Version 1]
    F --> G[6. Version 2]
```

## Stage 0: Decide

The founder reviews this study and answers the [open decisions](../FOUNDER-DECISIONS.md).

**Gate:** scope, first audience and foundation approved in writing.

## Stage 1: Listen

Interview 8 to 12 people: about two thirds adults who identify as having ADHD, and one third with heavy workloads. Show paper versions of the [wireframes](../10-ux-design/), including the feed. Pay participants, and do not ask for medical records.

Learn: How did they lose track of something last week? Where do undated tasks go? How do they return after an interruption? What made them leave earlier apps?

**Gate:** at least two of the three core behaviors match problems most participants describe without prompting. If not, change the product idea.

## Stage 2: Foundation proof

Test the least certain parts of the chosen foundation before building on it. For a new core, these are [offline merging, source links and extraction](../05-build-approaches/new-core.md#a-proof-that-could-be-run-first-if-approved). For an existing project, they are installing it and adding a feed.

**Gate:** no data lost in random conflict tests, and every record opens its exact source. Otherwise, reconsider the foundation.

## Stage 3: MVP core

The smallest version that tests the idea with one user and one server:

| Included | IDs |
| --- | --- |
| Personal feed, with records linked to their source post | FED-1, FED-2 |
| Capture, offline and with simple dates | CAP-1, CAP-2, CAP-5 |
| Tasks, first step, planned and due dates, let go | TSK-1, TSK-3, TSK-4, TSK-9 |
| Undated tasks that return | TSK-2 |
| Now, reasons and calm replan | PLN-1, PLN-2, PLN-4 |
| Focus, resume card, capture during focus | FOC-1, FOC-2, FOC-3 |
| Search, installation, export, web app | NOT-4, PLT-1, PLT-3, PLT-4 |

No AI is needed, which keeps the test clean.

**Gate:** 15 to 20 people use it for four weeks. See the measures below.

## Stage 4: MVP complete

Adds receiving shares from other apps, notes, simple projects, calendar reading, reminders and tested backups (CAP-3, NOT-1, PRJ-1, CAL-1, REM-1, PLT-2).

**Gate:** no lost data in crash, offline and restore tests. A person who is not a developer can install it. Security review passed.

## Stage 5: Version 1

Rich posts with threads and voice, suggested records, forgotten commitments, AI with a choice of provider, voice, MCP server, CalDAV sync, contexts, adaptive reminders, habits, contacts, offline editing, imports and Arabic.

**Gate:** AI meets its [quality targets](../12-ai-and-mcp/), and calendar sync passes its [test list](../07-calendar-reminders-focus/calendar-sync.md).

## Stage 6: Version 2

Shared posts, family and team feeds, handover, reports, Google and Microsoft two-way sync, MCP client and automation rules.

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

## Main risks

| Risk | Likelihood | Effect | Response |
| --- | --- | --- | --- |
| Scope grows before the core is proven | High | High | Hold to the stage gates |
| Another task app that people abandon | High | High | Listen first; measure return after gaps |
| Reminders fail on iPhone web apps | High | High | Email and calendar alerts; native app decision after MVP |
| Dependence on a foundation with one main maintainer | Medium | High | Plan for a permanent split; keep Zodrac modules separate |
| Calendar sync damages real calendars | Medium | High | Read-only first; a separate Zodrac calendar for writing |
| AI errors harm trust | Medium | Medium | Preview, undo, and full use without AI |
| Private data exposed | Low to medium | Severe | Controls in [security and privacy](../14-security-and-privacy/) |
| Medical claims cause legal trouble | Low | High | Copy review; no treatment language |
| Funding and maintenance are undefined | High | High | Founder decision before Stage 3 |
