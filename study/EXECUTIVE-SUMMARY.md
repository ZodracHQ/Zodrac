# Executive Summary

**Status: research complete for review, 27 December 2026.** No product code has been written.

## The answer in brief

There is room for Zodrac, but not as another all-in-one list of features. That already exists. The gap is in what happens when life goes wrong: a forgotten task, a missed week, an interruption.

**Current direction:** build Zodrac around a personal feed and three behaviors, and test them with people first. For the foundation, the evidence leans toward **an independent core that reuses MIT parts**. Nothing has been selected, and one input is still missing: the founder's original list of 20 applications.

## The feed at the center

The founder has made a Memos-style timeline a core requirement. A post is saved instantly, stays as the original source, and can lead to tasks, notes, events and other records. No reviewed project does this fully. See [the feed](./16-feed/).

## Three behaviors to build around

1. **Nothing disappears.** Every undated task has a review date and returns in small daily doses. Its age is always visible.
2. **One thing now.** One suggested action, with the reason, and a short plan.
3. **A way back in.** Stopping saves the place. Returning shows the next step.

These are product hypotheses. Research supports the problems behind them more strongly than any specific solution.

## What we found

**Memos has the feed, but little else that Zodrac needs.** It fully meets 4 of the 19 needs checked, partly meets 6, and misses 9. Tasks exist only as checkboxes inside text, with no due dates, reminders or calendar sync. It changes quickly, so a deep fork would be costly to keep current. See the [Memos deep dive](./03-memos/).

**tududi has the task features, but no feed.** It is MIT-licensed and self-hosted, and already has tasks, notes, projects, habits, contacts, a daily plan, calendar feeds, CalDAV task sync, an AI assistant and MCP. The main risks are its dependence on one main contributor and weak handling of offline conflicts. We read its code and documentation, but did not run it. See [open-source alternatives](./02-competitors/open-source.md).

**ADHD evidence supports the direction, with limits.** Difficulties with planning, starting, time and working memory are documented on average, and vary widely between people. Evidence that productivity apps improve daily life is thin. Zodrac should make no medical claims. See [ADHD and high workload](./20-adhd-and-high-workload/).

**Huly is no longer an option to depend on.** Its repository is frozen and its hosted service has closed. See the [code review](./05-build-approaches/code-review.md).

**iPhone is a real constraint.** Web apps need Home Screen installation for notifications and cannot receive shared items. A native app may be needed later.

## Foundation options

How well each option meets the weighted criteria, with the feed included. These are not chances of success.

| Option | Technical, any license | MIT-compatible | Ten-year |
| --- | --- | --- | --- |
| New core, reusing MIT parts | 87% (poor case 58%) | 74% (49%) | 79% (62%) |
| New core, everything original | 81% | 62% | 71% |
| Memos | 61% | 58% | 62% |
| tududi | 57% | 58% | 61% |
| Vikunja | 59% | Not eligible | 58% |
| Super Productivity | 58% | 51% | 53% |
| Huly | 61% | Not ranked | 43% |

The new core's lead depends on it being built well. Done poorly, it is no better than extending Memos or tududi. Full reasoning is in the [decision matrix](./05-build-approaches/decision-matrix.md).

**Cost no longer separates them much.** With the feed, offline use and phone apps, the full scope is roughly 21 to 56 person-months with AI help on any route ([effort](./05-build-approaches/effort-with-ai.md)).

## What comes next

1. The founder shares the original list of 20 applications, which will be scored in the same way.
2. The founder answers the [open decisions](./FOUNDER-DECISIONS.md).
3. Interviews with 8 to 12 people.
4. If approved, a small proof of the riskiest parts, then an MVP without AI.

The full plan is in the [roadmap](./13-roadmap/).

## Confidence

| Finding | Confidence | Why |
| --- | --- | --- |
| Memos lacks a real task system | High | Read in its code and schema |
| tududi covers much of the scope | Medium to high | Read, not run |
| The three behaviors will help | Unknown | Needs testing with people |
| MIT license choices | High for the main candidates | License files read; not legal advice |
| Build effort | Low | No team or trial yet |

The master prompt received was cut off after its first section. [PLAN.md](./PLAN.md) explains how the scope was reconstructed.
