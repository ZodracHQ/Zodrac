# Undated Tasks

**The founder's rule: a task without a date must not disappear.**

This page turns that rule into behavior that can be built and tested. The rule is a requirement. The numbers are starting guesses for user testing.

## Two guarantees

1. **Always findable.** Every open item belongs to exactly one state, and every state has a visible place and a count.
2. **Always returns.** Every open item without a date has a next review date, set by the system. It cannot be empty.

## States

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Inbox: captured
    Inbox --> Open: sorted, or 7 days pass
    Open --> Planned: chosen for a day
    Planned --> Open: day ends, not done
    Open --> Waiting: depends on someone
    Waiting --> Open: check-in date arrives
    Open --> Resting: "not now"
    Resting --> Open: review date arrives
    Planned --> Done
    Open --> Done
    Open --> LetGo: person decides
    Resting --> LetGo: person decides
    LetGo --> Open: restored
    Done --> [*]
```

Only the person can move an item to Done or Let go. The system never deletes, closes or archives an open item.

## Daily return slot

Each day, the plan includes up to **three** undated items, separate from the day's commitments. Each offers four answers:

- **Today**: adds it to the plan.
- **Not now**: rests it. The gap grows: 3, 7, 14, 30, then 60 days.
- **Make it smaller**: suggests a first step.
- **Let go**: moves it to a list that can be restored.

Not answering is fine. The item returns to the queue and is not counted as a failure.

## Which items return first

1. Items at their review limit, oldest first. These cannot be outranked.
2. Then a score from importance, links to active projects, someone waiting, fit with free time and context, and time since last seen.
3. At least one of the three comes from the oldest unseen items, so high-priority work cannot starve the rest.

Items marked sensitive are never shown on a shared screen or in a notification.

## When there are too many

Three a day cannot cover everything. With 300 undated items, one full pass takes at least 100 days, and a 60-day limit would be broken. The guarantee has to survive this:

- When items at their limit exceed the slot, Zodrac says so plainly and offers a five-minute review, one card at a time.
- Similar items can be answered together ("these six are about the garage").
- If the review is declined, the limits extend, and a count stays visible: "42 resting, oldest 71 days".
- The slot size can be set from one to seven.

So the promise is precise: **an item may wait, but it is never invisible, and its age is never hidden.**

## Compared with other products

[tududi suggestion rules](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/02-today-page-sections.md) puts higher-priority tasks first and reserves one place for an old, unprioritized task after 60 days. Zodrac's difference is a review date on every undated item, and a count of what is waiting.

[Bellotti et al. 2004](https://www.academia.edu/4323375/What_a_to_do_studies_of_task_management_towards_the_design_of_a_personal_task_list_manager) recommended letting old, unimportant items fade. Longer rest periods do this, while keeping the founder's guarantee.

## Tests that must always pass

- Every open item is in exactly one state, and state counts add up to the total.
- Every undated open item has a next review date.
- Deleting a project, context or person never leaves an item without a place.
- Import, sync conflict and restore from backup keep both guarantees.
- An item cannot be hidden by a filter without the count showing it.

## Open questions for users

- Is three a day helpful or nagging?
- Do people answer "Not now" forever, and is that acceptable?
- Does "Let go" bring relief or guilt?
