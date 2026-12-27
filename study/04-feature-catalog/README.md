# Feature Catalog

**223 features in 11 modules**, gathered from the original 20 applications, the commercial benchmarks, Memos, tududi and the other projects studied. Duplicates were merged. **Nothing here is implemented in Zodrac, and a place in this list is not a promise to build it.**

## Modules

| Module | Features | MVP | V1 | V2 | Later |
| --- | --- | --- | --- | --- | --- |
| [Capture](./capture.md) | 14 | 5 | 5 | 3 | 1 |
| [Feed](./feed.md) | 20 | 5 | 8 | 7 | 0 |
| [Tasks](./tasks.md) | 28 | 8 | 13 | 6 | 1 |
| [Notes and knowledge](./notes.md) | 18 | 2 | 8 | 5 | 3 |
| [Planning](./planning.md) | 16 | 3 | 9 | 4 | 0 |
| [Calendar and reminders](./calendar-and-reminders.md) | 23 | 5 | 11 | 5 | 2 |
| [Focus and recovery](./focus.md) | 12 | 3 | 5 | 3 | 1 |
| [Projects, people and habits](./projects-people-habits.md) | 21 | 1 | 10 | 8 | 2 |
| [Assistant and automation](./assistant.md) | 20 | 0 | 12 | 7 | 1 |
| [Families, teams and organizations](./teams.md) | 16 | 1 | 0 | 10 | 5 |
| [Platform, security and access](./platform.md) | 35 | 15 | 11 | 6 | 3 |
| **Total** | **223** | **48** | **92** | **64** | **19** |

## How to read an entry

| Field | Meaning |
| --- | --- |
| ID | Stable. The first 76 keep their earlier numbers |
| Seen in | Products where the feature was found in the material read. "Partly" means a limited form. "Proposed" and "Research" mean no reviewed product showed it |
| ADHD relevance | High, Medium or Low. **This is a judgment**, based on the [requirements](../20-adhd-and-high-workload/recommended-product-principles.md), and not proof of benefit |
| Priority | Must, Should, Could, or Won't yet |
| Needs | Features that must exist first |
| Complexity | Small: under one person-week. Medium: one to three. Large: four to eight. Very large: more than eight. *Estimates* |
| Phase | MVP, V1, V2 or Later. See the [roadmap](../13-roadmap/) |
| Accepted when | A test that decides whether it is finished |

## What stands out

- 108 of 223 features have high relevance for adults with ADHD. 31 of those are in the MVP.
- The MVP has 48 features. 16 are small. The roadmap delivers them in two steps.
- **Rarely or never seen elsewhere:** FED-2, FED-6, FED-9, TSK-2, PLN-4, FOC-2 and ENT-4. These carry the product idea.
- **Common everywhere, so expected:** lists, projects, dates, search, repeats and calendar views. They bring no advantage, but their absence would drive people away.
- **Deliberately not planned now:** chat, sprints, whiteboards, custom fields, public pages and group ranking. They serve large teams, or add noise.

## Merged duplicates

| Kept as | Includes |
| --- | --- |
| CAP-1 | Quick add, inbox, intake, brain dump |
| TSK-10 | Sub-items, child items, nested to-dos |
| TSK-15 | Defer, wait, snooze until, start date used as hiding |
| TSK-19 | Smart lists, filters, saved views, queries |
| PLN-1 | Today, My Day, daily focus, "one thing" |
| REM-3 | Constant, nonstop and persistent reminders |
| FED-18 | Activity, history, audit trail for people |
| AI-7 | Rules, automatic actions, automations |
| TEA-1 | Workspaces, organizations, teams, Spaces |

## Limits

- Features come from documents and source code. Products were not used hands-on.
- A product missing from "Seen in" may still have the feature.
- Complexity assumes the [recommended stack](../11-architecture/technology-stack.md) and an experienced developer.
