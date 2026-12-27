# Executive Summary and Final Recommendation

**Status: research complete for the founder's review, 27 December 2026.** No product code exists. The direction below is preliminary until the founder approves it.

## Recommendation

**Build Zodrac as an independent, MIT-licensed core with a personal feed at its center, and reuse proven open-source parts around it.** Start with a small proof of the riskiest parts, then a web app the founder uses every day, then outside testers. Do not fork any existing application.

| Question | Recommendation | Confidence |
| --- | --- | --- |
| What to build on? | An independent core with selective reuse. None of the original 20 applications is a better base | Medium to high |
| What makes it different? | Posts as lasting sources, tasks that always return, and a way back after interruption | Medium for novelty; **unknown** for benefit |
| Which technology? | TypeScript, PostgreSQL, React, and React Native with Expo | Medium; Go for the server is nearly equal |
| What to reuse? | 12 libraries installed, 11 parts adapted, 7 programs connected | Medium; read, not tested |
| Apple? | Web app first; a native iPhone app in version 1 is necessary | High |
| First step after approval? | A proof of one to two person-months, thrown away afterwards | High |

## Why an independent core

- **No product has the center Zodrac needs.** None of the products reviewed keeps a post as the lasting source of many linked records.
- **The original 20 were scored on the same criteria.** The best for ten years are Vikunja and Kanboard at 58%. Memos reaches 62%, tududi 61%, and an independent core 79%.
- **That 79% describes a plan.** If it is built poorly the figure is 62%, level with Memos. The decision depends on people and care more than on technology.
- **Building on an existing application would not cost clearly less** for the full scope: about 25 to 53 person-months with AI help for the new core, against 21 to 56 for the others.

See the [decision matrix](./05-build-approaches/decision-matrix.md) and [effort study](./05-build-approaches/effort-with-ai.md).

## The product idea

1. **Nothing disappears.** Every undated task has a review date and returns, three a day by default.
2. **One thing now.** One suggested action with its reason, and a short plan.
3. **A way back in.** Stopping saves the place. Returning shows the next step.

All three grow from [the feed](./16-feed/), where anything can be written without organizing it first.

## What the research found

- **The 27 products are strong at lists and weak at return.** Taskwarrior raises old tasks by age, and Tasks.org can remind at a random moment. None guarantees that an undated task comes back. See the [profiles](./02-competitors/apps/) and [Total Screenshots](./Total%20Screenshots/).
- **MCP is now ordinary.** Todoist, Any.do, Google Tasks, OpenProject, Vikunja and others offer it. Zodrac needs it, but it is not an advantage.
- **Apple Reminders is closed to servers.** Only an app on the device can reach it, and not its subtasks, tags or sections. iCloud Calendar can be synced from a server today. See [Apple integration](./07-calendar-reminders-focus/apple-integration.md).
- **Offline sync is the hardest part.** Super Productivity's MIT code and PowerSync are the two best starting points. They should be compared first. See the [component inventory](./05-build-approaches/component-inventory.md).
- **Some products are poor to depend on.** Huly is frozen, Focalboard is unmaintained, Taskcafe is abandoned, and Twist closes on 1 March 2027.
- **ADHD research supports the problems more than any solution.** Planning, starting, time and working memory are harder on average, and vary widely between people. Zodrac should make no medical claims. See [ADHD and high workload](./20-adhd-and-high-workload/).

## What is evidence, and what is not

| Kind | Examples |
| --- | --- |
| **Verified** in code, license files or official documents | License of each repository, features in the source, Apple's interfaces, library versions |
| **Reported by others** | Vendor features and prices, benchmarks, research findings |
| **Assumption** | An experienced reviewer will be available; the founder will use it daily |
| **Estimate** | Effort, weeks saved, running costs, risk scores, all matrix scores |
| **Proposed design** | Architecture, data model, roadmap, return rules, screens |
| **Unknown** | Whether the three behaviors help people; Arabic speech and extraction quality; storage behavior on real iPhones |

No product was run, no device was tested, and nobody was interviewed.

## Plan

| Stage | Effort, person-months | Gate |
| --- | --- | --- |
| 0. Decide | | Stack, scope and reviewer approved |
| 1. Proof | 1 to 2 | No lost data; exact source links |
| 2. MVP core and personal use | 5 to 11, shared with stage 3 | Founder uses it on 20 of 28 days |
| 3. Outside testers | | 40% still active after four weeks |
| 4. MVP complete | 3 to 6 | Others can install it; security review |
| 5. Version 1 | 10 to 20 | Phone app, AI, offline editing, calendar sync |
| 6. Version 2 | 6 to 14 | Families and teams |

These are estimates. The catalog holds [223 features](./04-feature-catalog/), of which 48 are in the MVP and 39 in its first usable form. See the [roadmap](./13-roadmap/).

## Largest risks

1. Scope grows before the idea is proven.
2. No experienced person reviews AI-written changes to the core.
3. People leave after two weeks, as they do with other task apps.
4. The project depends on one maintainer.

Responses are in the [risk register](./17-risk-register/).

## What is needed from the founder

Three answers before any code: approve the [stack](./FOUNDER-DECISIONS.md#1-is-the-technology-stack-approved), name a [technical reviewer](./FOUNDER-DECISIONS.md#2-who-reviews-the-core), and approve the [proof stage](./FOUNDER-DECISIONS.md#3-is-the-proof-stage-approved). Merging this study also needs approval.
