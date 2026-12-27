# Executive Summary

**Status: research complete for review, 27 December 2026.** No product code has been written.

## The answer in brief

There is room for Zodrac, but not as another all-in-one list of features. That already exists. The gap is in what happens when life goes wrong: a forgotten task, a missed week, an interruption.

**Recommendation:** build Zodrac around three behaviors, test them with people first, and run a two-week trial on tududi as the foundation. Do not fork Memos.

## Three behaviors to build around

1. **Nothing disappears.** Every undated task has a review date and returns in small daily doses. Its age is always visible.
2. **One thing now.** One suggested action, with the reason, and a short plan.
3. **A way back in.** Stopping saves the place. Returning shows the next step.

These are product hypotheses. Research supports the problems behind them more strongly than any specific solution.

## What we found

**Memos is a good notes product and a poor base for Zodrac.** It fully meets 4 of the 19 needs checked, partly meets 6, and misses 9. Tasks exist only as checkboxes inside text, with no due dates, reminders or calendar sync. It changes quickly, so a deep fork would be costly to keep current. See the [Memos deep dive](./03-memos/).

**tududi is much closer.** It is MIT-licensed and self-hosted, and already has tasks, notes, projects, habits, contacts, a daily plan, calendar feeds, CalDAV task sync, an AI assistant and MCP. The main risks are its dependence on one main contributor and weak handling of offline conflicts. We read its code and documentation, but did not run it. See [open-source alternatives](./02-competitors/open-source.md).

**ADHD evidence supports the direction, with limits.** Difficulties with planning, starting, time and working memory are documented on average, and vary widely between people. Evidence that productivity apps improve daily life is thin. Zodrac should make no medical claims. See [ADHD and high workload](./20-adhd-and-high-workload/).

**iPhone is a real constraint.** Web apps need Home Screen installation for notifications and cannot receive shared items. A native app may be needed later.

## Foundation options

| Option | Score out of 5 | Verdict |
| --- | --- | --- |
| New core using MIT parts | 4.20 | Best fit, slowest and riskiest; the fallback |
| Fork tududi | 3.70 | **Trial first** |
| Fork Super Productivity | 3.20 | Strong focus tools, but built for one user |
| Service beside Memos | 2.80 | Two systems to run |
| Fork Memos | 2.50 | Too much missing |
| Contribute to Memos | 2.30 | Outside its direction |

The top two are close, and small changes in the assumptions reverse them. The trial is meant to settle that. See [build approaches](./05-build-approaches/) and the detailed [foundation comparison](./05-build-approaches/foundation-comparison.md).

## What comes next

1. The founder answers the [open decisions](./FOUNDER-DECISIONS.md).
2. Interviews with 8 to 12 people.
3. The foundation trial, with clear pass and fail checks.
4. A small MVP without AI, used by 15 to 20 people for four weeks.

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
