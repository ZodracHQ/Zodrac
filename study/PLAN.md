# Research Plan

## Purpose

Decide what Zodrac should be, who it serves first, and what it should be built on, before any product code is written.

## Rules for this phase

- Research only: no application code, framework setup, Memos fork, infrastructure or deployment.
- English only, in documents, commits and pull requests.
- Work happens on a research branch with a draft pull request. Nothing is merged before the founder approves it.
- Findings with evidence are kept apart from product hypotheses.
- No medical or therapeutic claims.

## Questions

1. What do people with ADHD and heavy workloads need, and how strong is the evidence?
2. What do existing products do well, and where do they fail these users?
3. Is Memos a suitable foundation?
4. What other foundations exist, and what do their licenses allow?
5. What is the smallest product that tests the idea?
6. Which technology suits ten years of self-hosting, phones and AI-assisted development?
7. What do Apple's systems allow, and what needs a native app?
8. What must be true of architecture, AI, privacy and security from the first release?

## Method

- Read the Memos repository at a fixed commit: schema, API definitions, design documents, API changelog and commit history.
- Read the repositories and documentation of open-source alternatives, including license files.
- Write one profile with the same topics for each of the original 20 applications and seven commercial products.
- Read vendor pricing and product pages.
- Read papers and standards on ADHD, task management, interruption, reminders and accessibility.
- Record how each source was read in [SOURCES.md](./SOURCES.md).

## Scope and structure

| Folder | Topic |
| --- | --- |
| [01-product-vision](./01-product-vision/) | Problem, audiences, positioning |
| [02-competitors](./02-competitors/) | Commercial and open-source products |
| [03-memos](./03-memos/) | Memos code, data model, API, forks |
| [04-feature-catalog](./04-feature-catalog/) | One list of features, with phase and audience |
| [05-build-approaches](./05-build-approaches/) | Fork, extend or build |
| [06-capture-tasks-notes](./06-capture-tasks-notes/) | Inbox, tasks, notes, undated tasks |
| [07-calendar-reminders-focus](./07-calendar-reminders-focus/) | Sync, reminders, focus and recovery |
| [08-projects-memory-people-habits](./08-projects-memory-people-habits/) | Projects, memory, contacts, habits, contexts |
| [09-teams-and-reporting](./09-teams-and-reporting/) | Families, teams, enterprise, reports |
| [10-ux-design](./10-ux-design/) | Interaction model and wireframes |
| [11-architecture](./11-architecture/) | Domain model, sync, deployment |
| [12-ai-and-mcp](./12-ai-and-mcp/) | Assistant behavior, providers, MCP |
| [13-roadmap](./13-roadmap/) | Phases, gates and validation |
| [14-security-and-privacy](./14-security-and-privacy/) | Threats and controls |
| [15-licensing](./15-licensing/) | License review |
| [16-feed](./16-feed/) | The timeline as the center of the product |
| [17-risk-register](./17-risk-register/) | Risks, scores and responses |
| [Total Screenshots](./Total%20Screenshots/) | Interface images of the applications studied |
| [20-adhd-and-high-workload](./20-adhd-and-high-workload/) | Evidence and product requirements |

## How the brief changed

The first brief ended after its first section, and the missing parts were reconstructed. On 27 December 2026 the founder supplied the full scope: the original 20 applications, the commercial benchmarks, the feed as the heart of the product, Apple integration as a critical requirement, the stack comparison, the component inventory and an expanded catalog. Evernote, Twist and a single folder named *Total Screenshots* were added the same day.

Folder numbers 18 and 19 are free.

## What this study does not include

- Hands-on product testing. The live demos were blocked by the research environment, so product findings come from code, documentation and vendor pages.
- Interviews or usability tests. Paid interviews are deferred. The founder's own use comes first, then outside testers ([roadmap](./13-roadmap/)).
- Legal advice. The license review is an engineering reading.
