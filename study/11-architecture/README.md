# Architecture

> The feed became the center of the design on 27 December 2026. For the current shape, read [a new core](../05-build-approaches/new-core.md) and the [feed data model](../16-feed/#data-model). This page still covers operations, quality targets and general principles.

- [Architecture for each capability](./capabilities.md)
- [Technology stack comparison and recommendation](./technology-stack.md)

The direction is an independent core with selective reuse. It is preliminary. No technology has been selected.

## Principles

1. One server process and one database for a normal installation.
2. The core works with no AI and no internet services.
3. The device saves first, then syncs.
4. Every change can be traced and undone.
5. Modules have clear borders inside one application. Separate services come only when scale demands them.

## Overview

```mermaid
flowchart LR
    subgraph Clients
        W[Web app with local store]
        C[Chat, email, MCP clients]
    end
    subgraph Server
        API[API and access control]
        CORE[Core: items, tasks, notes, plan]
        ATT[Attention: return slot, resume, replan]
        SCH[Scheduler and reminders]
        CAL[Calendar sync]
        AI[AI gateway]
        MCP[MCP server]
    end
    DB[(Database)]
    FS[(Files)]
    W --> API
    C --> MCP --> API
    API --> CORE
    API --> ATT
    ATT --> CORE
    SCH --> CORE
    CAL --> CORE
    AI --> CORE
    CORE --> DB
    CORE --> FS
    AI -.optional.-> P[Local or cloud model]
    CAL <-.-> X[CalDAV, Google, Microsoft]
    SCH -.-> N[Push, email]
```

The **attention** module holds what makes Zodrac different. Keeping it separate lets it be tested alone and carried from a trial foundation to another one.

## Core model

```mermaid
erDiagram
    SPACE ||--o{ ITEM : contains
    ITEM ||--o| TASK : "may be"
    ITEM ||--o| NOTE : "may be"
    ITEM }o--o{ ITEM : links
    PROJECT ||--o{ ITEM : groups
    CONTEXT ||--o{ ITEM : filters
    PERSON }o--o{ ITEM : "is linked to"
    TASK ||--o{ REMINDER : has
    TASK ||--o{ FOCUS_SESSION : has
    FOCUS_SESSION ||--o| RESUME_POINT : saves
    EVENT }o--o{ TASK : "gives time to"
    ITEM ||--o{ CHANGE : records
```

A shared `ITEM` base gives everything one identity, owner, history and trash. Each task also carries its state, next review date and times shown. The database should enforce the rule that an undated open task always has a review date.

## Database

| | SQLite | PostgreSQL |
| --- | --- | --- |
| Setup | Nothing to install | Second service |
| Suits | One person or a family | Teams |
| Vector search | Extension or in memory | Mature extension |

Supporting both costs testing time forever. Memos supports several, and tududi moved to PostgreSQL only. **Recommendation:** PostgreSQL on the server and SQLite on devices. See the [stack comparison](./technology-stack.md#postgresql-and-sqlite).

## Offline and sync

- The client keeps a local copy and a queue of changes. Each has an ID made on the device, so a retry cannot duplicate it.
- Task fields merge one by one: changing the title on one device and the date on another keeps both.
- If the same field changed twice, the latest wins and the earlier value is kept in history.
- Note text that conflicts is kept as two versions for the person to choose from.
- Live co-editing needs a different method, and is left for later.

The Memos design rules out offline editing for now, and tududi uses last-write-wins. Super Productivity uses vector clocks to detect conflicts, and [documents the design](https://github.com/johannesjo/super-productivity/blob/master/docs/sync-and-op-log/vector-clocks.md).

## Clients

Start with an installable web app. Two known limits on iPhone affect the core promise: web push needs Home Screen installation, and web apps cannot appear in the share sheet. A native app is needed for Apple Reminders and dependable alarms, and is planned for version 1. See [Apple integration](../07-calendar-reminders-focus/apple-integration.md).

## Operations

| Topic | Target |
| --- | --- |
| Install | One Docker Compose file and a guided first run |
| Hardware | 1 CPU and 1 GB of memory without local AI, to be measured |
| Updates | Automatic backup before migration, and a documented way back |
| Backup | Daily, encrypted, to a chosen place, with a monthly automatic restore test |
| Health | One page showing sync, reminders, backup and AI status in plain words |
| Export | All data as JSON, Markdown, CSV and iCal, at any time |

Local AI models need far more memory than the application. They should run separately and stay optional.

## Quality targets

Main screen in under one second on a mid-range phone. Search in under 300 ms for 50,000 items. Reminder accuracy within 30 seconds on the server. These are goals to check with a prototype.
