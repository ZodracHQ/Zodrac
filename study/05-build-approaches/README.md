# Build Approaches

**Status: planning. Nothing has been forked or built.**

## Second phase: with the feed as a requirement

| Document | Question |
| --- | --- |
| [Decision matrix and rankings](./decision-matrix.md) | Which option is strongest, and how sure are we? |
| [Code review](./code-review.md) | What does the source of the five candidates show? |
| [A new core](./new-core.md) | What would Zodrac look like if designed from the start? |
| [Component inventory](./component-inventory.md) | Which 43 parts to reuse, adapt, connect, rebuild or write, with exact source locations |
| [Component reuse](./component-reuse.md) | What do the licenses allow? |
| [Effort with AI](./effort-with-ai.md) | What would each route cost? |

**Preliminary direction, agreed by the founder on 27 December 2026:** an independent core with selective reuse of compatible parts, and a Memos-style feed at its center. It is not a final architecture approval. It replaces the recommendation below.

---

# First Phase (before the feed was a requirement)

*Kept as a record. Its scores and recommendation have been replaced.*

The [foundation comparison](./foundation-comparison.md) looks at tududi, Memos and a new core in detail, with measurements and cost ranges.

## Options

| | Option | In short |
| --- | --- | --- |
| A | Fork Memos | Add tasks, calendar, reminders and more to Memos |
| B | Companion service beside Memos | Memos keeps notes; a new service holds everything else |
| C | Contribute to Memos upstream | Propose tasks and reminders to the Memos project |
| D | Fork tududi | Start from a working task system and change its behavior |
| E | Fork Super Productivity | Start from an offline, single-user focus app |
| F | New core, reusing MIT parts | Build a small new system around Zodrac's own model |

AGPL projects such as Vikunja and Leantime are not fork candidates while Zodrac stays MIT. See the [license review](../15-licensing/).

## Scores

One to five, higher is better. Scores are judgments based on the code and documentation read. No option was run.

| Criterion | Weight | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fit with planned features | 25 | 2 | 2 | 1 | 4 | 3 | 5 |
| Freedom to build the ADHD behaviors | 15 | 2 | 3 | 1 | 3 | 4 | 5 |
| Data model fit | 15 | 2 | 3 | 1 | 4 | 3 | 5 |
| Long-term maintenance | 15 | 2 | 3 | 5 | 2 | 2 | 4 |
| License | 10 | 5 | 5 | 5 | 5 | 5 | 5 |
| Speed to a testable product | 10 | 2 | 2 | 1 | 5 | 3 | 1 |
| Self-hosting | 5 | 5 | 3 | 5 | 4 | 3 | 4 |
| Low delivery risk | 5 | 3 | 2 | 3 | 3 | 3 | 1 |
| **Weighted total** | **100** | **2.50** | **2.80** | **2.30** | **3.70** | **3.20** | **4.20** |

### How to read this

F scores highest because something unbuilt gets credit for what it could become. If its three fit scores are lowered by one point each, F falls to 3.65, just below D. If speed and delivery risk count double, D and F tie at 3.78. **D and F are too close for the table to decide.** A, B and C stay last in each of these cases.

## Why not Memos

The founder's starting idea was to extend Memos, so this deserves a direct answer.

- Nine of 19 core needs are missing, including tasks, dates, reminders, calendar and projects ([gap analysis](../03-memos/gap-analysis.md)).
- New tables are needed for three databases, in a project with 641 commits in six months.
- The most current fork found stays current by leaving the database alone. Zodrac could not.
- Memos already offers an API and MCP server, so notes can be connected or imported without a fork.

Option B avoids the fork, but gives owners two systems, two sets of accounts and two backups. That works against a product meant to reduce load.

## Recommendation

**Run a two-week trial on tududi (D), with a new core (F) as the fallback. Treat Memos as an import source and optional connection.**

The largest unknown is whether the three core behaviors help people, not whether software can be written. Starting from a working task system answers that question sooner.

### Trial scope, once approved

Work in a private, throwaway copy. Install it, read its core code, and build rough versions of the return slot, the resume card and the calm replan.

| Gate | Pass | Fail |
| --- | --- | --- |
| Installation | Works on a small server in under 30 minutes | Needs repeated manual fixes |
| Data model | Review dates and resume data fit in new tables | Core task tables must be reworked |
| Interface | The main screen can be replaced without breaking the rest | Changes spread through most of the app |
| Quality | Its tests pass, and critical paths are covered | Unexplained failures or unsafe access checks |
| Offline | A route to safe conflict handling exists | Last-write-wins is built in deeply |
| Upstream | A decision to follow or split is practical | Each upstream release conflicts with the new screens |

Two or more failures mean moving to F. The rough features then serve as the specification.

### If D passes

Expect a permanent split, not a fork that follows every release. Take security fixes, and stop following features. Contact the maintainer first, use a different name and design, and keep the MIT notice.

### If F is chosen

Keep the first version to capture, tasks, the day plan, return slot, resume card and calendar reading. Reuse MIT libraries for editing, calendars and recurrence.

## What would change this recommendation

- A decision that Zodrac is mainly a notes product with light tasks. Then Memos (A or B) becomes reasonable.
- A decision to license Zodrac under AGPL-3.0. Then Vikunja becomes a serious candidate.
- A funded team of several engineers. Then F becomes stronger.
