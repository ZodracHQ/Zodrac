# Projects, Memory, People, Habits and Contexts

## Projects

A project is an outcome with tasks, notes, people and events. It needs only a name. Three states are enough to begin: active, resting and done.

- An active project with no next task is shown in the review: "What happens next?"
- Areas (such as a business, home or health) group projects. They stay hidden until the person has several projects.
- Boards, timelines and dependencies come later, for teams that ask for them.
- The activity history answers "Where was I?", and is not a performance record.

## Personal memory

Memory is what the assistant may use to help: preferences, people, places, routines and decisions.

| Rule | Reason |
| --- | --- |
| Every memory is a readable sentence with its source and date | The person can check it |
| New memories are proposed, not silently saved | Trust and accuracy (R-15) |
| Edit, forget and "never remember this kind of thing" are easy to find | Control (R-23) |
| Health, money, relationships and beliefs are excluded unless the person adds them | Sensitive by nature |
| Old facts are marked as old | Wrong memory is worse than none |
| Memory is stored separately from notes and tasks | It can be exported or erased alone |

[Mem0](https://github.com/mem0ai/mem0) is an Apache-2.0 option for the memory layer. Its published benchmark scores come from its hosted platform, and its README says that open-source results will differ. A plain table with search is enough for a first version.

**Organizational memory** holds shared decisions and procedures. It must never be filled automatically from anyone's personal space.

## Contacts

A light list of people linked to tasks, notes and events. It answers two questions: "What did I promise this person?" and "What am I waiting for from them?"

- Contacts are private to the user, as they are in [tududi people and roles](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/19-people-and-roles.md).
- Import from phone or CardDAV is opt-in and field by field.
- This is not a sales system.

## Habits

- Goals are flexible: "three times this week", not only "every day".
- Pause days and skipped days are normal, and do not reset progress.
- The main figure is a total or a rate over time. Streaks are optional and off by default (R-14).
- Habits use the same reminder limits as everything else.
- No more than three active habits are suggested at the start.

tududi treats a skipped day as neutral for "build" habits, which is a good base ([habits documentation](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/21-habits.md)).

## Contexts

A context answers "What can I do here, now, as this version of me?" It combines area (Business A), place or tool (phone, office) and energy (low, normal, deep).

- One context is active at a time, chosen by the person or suggested by time and calendar.
- Items outside it go quiet, with a count: "12 in other contexts".
- Real deadlines and critical reminders always come through.
- Capture is never limited by context.
- The context clears or asks again the next morning, so a forgotten filter cannot hide work.

tududi's Focus chip narrows the app by area, project and tags. It is saved to the account until cleared ([Focus documentation](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/25-focus.md)).
