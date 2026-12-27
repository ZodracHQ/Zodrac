# Decision Matrix and Rankings

**No foundation has been selected.** Scores are judgments from code and documents, not measurements. They include the feed as a mandatory requirement. Everything was read, and nothing was run.

## Results

Percentages show how well each option meets the weighted criteria. They are not chances of success.

| Option | 1. Technical, any license | 2. MIT-compatible | 3. Ten-year |
| --- | --- | --- | --- |
| **New core, reusing MIT parts** | **87%** (58% if done poorly) | **74%** (49%) | **79%** (62%) |
| New core, everything original | 81% (52%) | 62% (45%) | 71% (61%) |
| Memos | 61% | 58% | 62% |
| tududi | 57% | 58% | 61% |
| Vikunja | 59% | Not eligible | 58% |
| Super Productivity | 58% | 51% | 53% |
| Huly | 61% | Unclear; not ranked | 43% |

In brackets is a poor result for the new core: lower technical scores, slower delivery, higher risk and more upkeep. **The high figures describe a plan, while the other rows describe software that exists.** For the everything-original option, only the technical scores were lowered, because its delivery scores were already near the minimum.

### What the three rankings say

1. **Best technical foundation, any license.** Among existing software the five are within four points, which is a tie. Huly and Memos come first for opposite reasons: Huly for its object model, Memos for its feed and clean code. Huly is frozen, so **Memos is the strongest maintained option once the feed is required**. Without the feed, Vikunja leads.
2. **Best foundation for an MIT core.** A new core reusing MIT parts leads if it is built well. If built poorly, Memos and tududi are ahead of it, tied at 58%.
3. **Best long-term foundation.** A new core reusing MIT parts leads. In the poor case it ties with Memos.

**Building everything from scratch is the weaker form of a new core.** Reusing proven parts scores better in every ranking.

## Criteria and evidence

Each is scored from 0 to 5. Evidence is in the [code review](./code-review.md).

| Technical criterion | Weight | tududi | Vikunja | Super Prod. | Memos | Huly | New, reuse | New, original |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Feed as source of records | 20 | 1 | 1 | 1 | 4 | 3 | 5 | 5 |
| Data model and extending it | 15 | 3 | 4 | 2 | 3 | 5 | 5 | 5 |
| Offline and sync | 13 | 2 | 1 | 5 | 2 | 2 | 4 | 3 |
| Task depth | 12 | 5 | 4 | 4 | 1 | 4 | 4 | 4 |
| Families, teams, organizations | 10 | 4 | 5 | 2 | 3 | 5 | 4 | 4 |
| Code quality and debt | 10 | 3 | 4 | 3 | 5 | 2 | 4 | 3 |
| Phone apps | 8 | 2 | 2 | 5 | 2 | 1 | 4 | 3 |
| AI and MCP | 7 | 4 | 3 | 3 | 3 | 2 | 4 | 4 |
| Self-hosting | 5 | 4 | 5 | 3 | 5 | 1 | 4 | 4 |

Poor-case technical scores, in the same order: new core with reuse 4, 4, 2, 2, 2, 3, 2, 3, 3; everything original 4, 4, 1, 2, 2, 2, 1, 3, 3.

| Long-term criterion | Weight | tududi | Vikunja | Super Prod. | Memos | Huly | New, reuse | New, original |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Technical score, from above | 35 | 2.9 | 2.9 | 2.9 | 3.1 | 3.1 | 4.4 | 4.0 |
| Control over direction | 15 | 3 | 3 | 2 | 3 | 2 | 5 | 5 |
| Upkeep effort | 15 | 2 | 3 | 2 | 2 | 1 | 4 | 3 |
| License freedom | 10 | 5 | 2 | 5 | 5 | 3 | 5 | 5 |
| Speed to first users | 10 | 4 | 3 | 2 | 3 | 2 | 2 | 1 |
| Low delivery risk | 10 | 3 | 3 | 2 | 3 | 1 | 2 | 1 |
| Health of what we depend on | 5 | 2 | 3 | 3 | 4 | 1 | 4 | 5 |

The poor case for the new core with reuse also lowers upkeep to 3, and speed and risk to 1.

**The MIT ranking** uses the technical score (60), upkeep (15), speed (15) and risk (10). A license that prevents MIT reuse excludes the option.

## Sensitivity

| Change | Technical | MIT | Ten-year |
| --- | --- | --- | --- |
| Base | New core 87, Huly and Memos 61 | New core 74, tududi and Memos 58 | New core 79, Memos 62, tududi 61 |
| Feed not counted | New core 84, Vikunja 68 | New core 72, tududi 64 | New core 78, tududi 64 |
| Feed weight doubled | New core 89, Memos 64 | New core 76, Memos 60 | New core 80, Memos 63 |
| All weights equal | New core 84, Vikunja 64 | New core and tududi 61 | New core 75, Memos 66 |
| Speed and risk weighted three times | No change | tududi and new core 63 | New core 68, tududi 64 |
| New core done poorly | Huly and Memos 61, new core 58 | tududi and Memos 58, new core 49 | New core and Memos 62, tududi 61 |

"New core" here means the version that reuses MIT parts.

A second test changed every score by up to one point and every weight by up to half, at random, 20,000 times:

| | New core with reuse ranks first | With only its technical scores set to the poor case |
| --- | --- | --- |
| Technical | 81% | 17% |
| MIT | 90% | 30% |
| Ten-year | 90% | 67% |

These shares show how stable the arithmetic is. They do not show how likely a new core is to succeed.

## How to read this

- **Weights hardly matter. One assumption does:** that a new core would be built well. This is the same weakness found in the first version of this study.
- **The feed changes the order of the existing options.** tududi was the leading existing choice. Now Memos is level with it or slightly ahead, because it has the feed and tududi does not.
- **The case for tududi was speed.** With the wider scope, the full build costs about the same either way ([effort](./effort-with-ai.md)). It keeps a small lead only for the first usable version.
- **The five existing options are too close to separate** by reading alone.

## Current position

The evidence now leans toward **an independent core that reuses MIT parts, with a Memos-style feed at its center**. Confidence is medium: high that no existing project provides the needed center, and low that a new core will be delivered well.

**This replaces the earlier recommendation to try tududi first.** It is a lean, not a selection. It should change if:

- no committed developer is available for about a year. Then Memos, extended in the way Seshat was, is the realistic choice;
- early sync tests fail;
- the founder's original list of 20 applications, still awaited, contains a stronger candidate.

## Limits

- One reviewer gave all scores. A second opinion from an experienced developer would help.
- The new core's scores come from the same study that designed it, which invites bias. The poor case is shown for that reason.
- The founder's original 20 applications have not been scored, because the list has not been received.
