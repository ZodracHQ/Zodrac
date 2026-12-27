# Recommended Product Principles

Twenty-four requirements drawn from this directory. Other parts of the study refer to them by number.

**Basis:** E means supported by research on the underlying problem or method. G means published guidance. H means product hypothesis. F means set by the founder. Even where the basis is E, Zodrac's own version still needs testing.

| ID | Requirement | Basis | Acceptance measure |
| --- | --- | --- | --- |
| R-01 | Capture needs only text or voice. No project, date or type is required. | E, F | Two interactions or fewer; median under 5 seconds |
| R-02 | Capture works offline and never loses input. | H | Zero losses in crash and offline tests |
| R-03 | Every open item has a visible home, and totals reconcile. | F | Automated check finds zero orphans |
| R-04 | Undated tasks return through a small daily slot. | F, H | No undated item passes its review limit without the person being told |
| R-05 | The main screen shows one suggested action and a short plan. | H | One Now item; three to five commitments by default |
| R-06 | A task can have a first step of five minutes or less. | H | Start rate rises within person |
| R-07 | If-then plans are available, never required. | E | Created in under 15 seconds |
| R-08 | Stopping saves the place, and returning shows it. | E, H | Restart time falls within person |
| R-09 | Time is shown as elapsed and remaining, without false precision. | H | Understood at a glance by 5 of 6 testers |
| R-10 | Estimates are ranges, informed by the person's own history. | E, H | Planned-to-actual ratio moves toward 1 |
| R-11 | Planning compares work with free time, and offers what to move. | H | Planned time is 80% or less of free time by default |
| R-12 | Most reminders arrive in digests. Only chosen items interrupt. | E | Median of five or fewer notifications a day |
| R-13 | Snoozing needs no reason. Repeated ignoring changes the approach. | H | No identical reminder more than three times |
| R-14 | No punishing streaks. Progress adds up, and pause days are normal. | E, H | Return rate after a missed day |
| R-15 | AI suggests and the person decides. Changes are previewed and reversible. | C, G | No silent AI change to user data |
| R-16 | After missed days, one action rebuilds the plan. No wall of red. | H | Replan in under 30 seconds |
| R-17 | Importance is separate from urgency, and suggestions explain themselves. | E | "I understand why" rated 4 of 5 or higher |
| R-18 | The core is small. Other modules are off until wanted. | C, H | Seven or fewer controls on the default screen |
| R-19 | WCAG 2.2 AA, cognitive guidance, reduced motion and right-to-left support. | G | Passes every release |
| R-20 | Every destructive action can be undone, and deleted items stay for 30 days. | G | All deletes restorable in tests |
| R-21 | One active context at a time. Hidden work is still counted. | H | Zero missed critical items |
| R-22 | No diagnosis, health inference or treatment claims. | G | Copy review before release |
| R-23 | Sensitive data stays private, including from team administrators. | G | Access tests for every role |
| R-24 | Shared presence and accountability are optional and mutual. | C | Off by default; either side can end it |

C marks findings from interviews or surveys.

## When principles conflict

1. Never lose user data.
2. Never make the person feel judged.
3. Show less before showing more.
4. Let the person override the system.
