# Effort with Claude Code and Codex

**Planning judgments, not quotes.** This page replaces the cost table in the first [foundation comparison](./foundation-comparison.md), which covered a smaller product without the feed, native apps or full offline use.

## What the evidence says about AI speed

- An early 2025 trial found experienced developers took 19% longer with AI tools. A late 2025 follow-up with newer tools estimated 18% less time for returning developers and 4% less for new ones. Both later results were uncertain enough to include no gain at all. The authors call the evidence very weak and think the real gain is probably larger ([METR update, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)).
- A study of 302,600 AI-written commits found that they introduced more correctness and security problems than they fixed. It had no human-only comparison ([Debt Behind the AI Boom 2026](https://arxiv.org/html/2603.28592v2)).
- A study of 1,210 merged agent pull requests concluded that being merged is not a reliable sign of quality ([Post-merge quality of agent pull requests 2026](https://arxiv.org/html/2601.20109)).

These studies cover existing projects. New code may go faster, but no strong measurement of that was found.

## Assumption used here

| Type of work | Share of effort | Time saved with AI |
| --- | --- | --- |
| Writing code | 45% | 25% to 50% |
| Testing, security, design, review, release | 55% | 10% to 20% |
| **Overall** | **100%** | **About 17% to 33%** |

This is more optimistic than the trials prove. It assumes experienced developers who review the output. Without them, assume no saving.

## Effort for the full scope

In person-months, for the feed, tasks, calendar, offline use, phone apps, organizations, AI and MCP.

| Work | tududi | Memos | Vikunja | New core with reuse |
| --- | --- | --- | --- | --- |
| Feed, sources and links | 4 to 7 | 3 to 5 | 4 to 7 | 4 to 6 |
| Tasks, planning, reminders | 1 to 3 | 6 to 10 | 2 to 4 | 5 to 9 |
| Calendar | 1 to 3 | 3 to 5 | 2 to 4 | 3 to 5 |
| Offline sync | 5 to 9 | 5 to 9 | 5 to 9 | 4 to 7 |
| Phone apps | 5 to 9 | 5 to 9 | 5 to 9 | 5 to 8 |
| Organizations and sharing | 2 to 4 | 2 to 4 | 1 to 2 | 3 to 5 |
| AI, memory and MCP | 3 to 5 | 3 to 5 | 3 to 5 | 3 to 6 |
| ADHD planning, focus, resume | 3 to 5 | 3 to 5 | 3 to 5 | 3 to 5 |
| Platform, backup, extensions | 2 to 4 | 2 to 4 | 2 to 3 | 4 to 7 |
| Security and testing | 3 to 5 | 3 to 5 | 3 to 5 | 3 to 6 |
| Reworking inherited code | 3 to 6 | 3 to 6 | 3 to 6 | 0 |
| **Total without AI** | **32 to 60** | **38 to 67** | **33 to 59** | **37 to 64** |
| **Total with AI** | **21 to 50** | **25 to 56** | **22 to 49** | **25 to 53** |

The AI range combines the best case with the larger saving, and the worst case with the smaller one.

**The options cost about the same to build in full.** Once the feed, offline use and phone apps are required, an existing application no longer saves much. Most of the expensive work is new in every case.

Super Productivity and Huly are not estimated. The first would need a new server side, and the second would mean adopting a frozen platform.

## Ten years

| | tududi | Memos | Vikunja | New core with reuse |
| --- | --- | --- | --- | --- |
| Yearly upkeep | 4 to 8 | 4 to 8 | 4 to 8 | 3 to 6 |
| Build plus nine years of upkeep | 57 to 122 | 61 to 128 | 58 to 121 | 52 to 107 |

Upkeep is assumed to fall little with AI, because it is mostly judgment, support, security and testing. The ranges overlap heavily, so ten-year cost favors a new core only slightly. **Upkeep is the larger cost in most cases**, whichever option is chosen.

## First usable version

A single-user version with the feed, basic tasks, the return slot and the resume card. It leaves out phone apps, teams and AI.

| | tududi | Memos | New core with reuse |
| --- | --- | --- | --- |
| With AI help | 4 to 10 | 5 to 10 | 6 to 13 |

Existing code still wins here, by perhaps two to three person-months. That is the price of starting fresh.

## What must not be cut

Even when code arrives faster, these stay with people:

- A named reviewer for every change to access rules, sync, encryption and migrations.
- Automated tests for each access role, and random conflict tests for sync.
- An outside security review before public release.
- Restore and upgrade tests in every release.
- Small changes. Large AI-written changes are hard to review.
- Tests with real users, which AI cannot replace.
