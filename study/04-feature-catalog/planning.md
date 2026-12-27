# Planning

16 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| PLN-1 | **One Now item with a short plan** | One suggested action, then three to five more | tududi, Leantime | Choosing is exhausting |
| PLN-2 | **Reason for each suggestion** | "Because Sara is waiting since Monday" | Taskwarrior | Suggestions feel random |
| PLN-3 | **Capacity check** | Compares work with free time | Amazing Marvin, Sunsama, tududi (partly) | Too much is planned |
| PLN-4 | **Calm replan after missed days** | One action rebuilds the plan | Habitica (resting), tududi (partly) | A wall of red causes avoidance |
| PLN-5 | **AI draft of the day** | A proposed plan with reasons | tududi, Motion, Reclaim | Planning takes energy |
| PLN-6 | **Contexts** | Filter by area, place and energy | Taskwarrior, tududi | Work intrudes at home |
| PLN-7 | **Daily opening** | Short, optional walk through the day | Any.do, Sunsama | The day starts without direction |
| PLN-8 | **Daily closing** | Shows what was done, moves the rest | Super Productivity, Sunsama | The day never ends |
| PLN-9 | **Weekly review** | Projects without a next step, waiting items, resting items | Leantime, tududi | Slow drift is not noticed |
| PLN-10 | **Time blocks** | Place a task on the calendar | Super Productivity, Akiflow, Huly | Tasks never get time |
| PLN-11 | **Suggested best time** | Offers slots from habits and calendar | Motion, Reclaim | Finding a slot |
| PLN-12 | **Protected buffers** | Travel, meals and rest between events | Reclaim | No time to change over |
| PLN-13 | **Importance and urgency grid** | Four boxes to sort | TickTick, Super Productivity | Everything feels urgent |
| PLN-14 | **Random pick** | One suitable task by chance | Amazing Marvin | Stuck choosing |
| PLN-15 | **Pause mode** | Holiday or illness: everything waits quietly | Habitica | Return to a mountain |
| PLN-16 | **Timeline of projects** | Bars over weeks | Plane, OpenProject, Vikunja | Long work overlaps |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| PLN-1 | High | Must | TSK-1 | Large | MVP | One item at the top; a different one is a tap away |
| PLN-2 | High | Must | PLN-1 | Small | MVP | Every suggestion has one plain sentence that matches the rule used |
| PLN-3 | High | Should | CAL-1, TSK-5 | Medium | V1 | Warns over 80% of free time and offers what to move |
| PLN-4 | High | Must | PLN-1 | Medium | MVP | After seven missed days, a usable plan in under 30 seconds, with no overdue total |
| PLN-5 | High | Should | PLN-3, AI-2 | Large | V1 | Never overlaps an event; nothing changes until accepted |
| PLN-6 | High | Should | TSK-14 | Medium | V1 | Clears each morning; hidden items are counted |
| PLN-7 | High | Should | PLN-1 | Medium | V1 | Under two minutes; skipping costs nothing |
| PLN-8 | High | Should | PLN-1 | Small | V1 | Starts with what was done; one tap moves the rest |
| PLN-9 | High | Should | TSK-2 | Medium | V1 | Under 10 minutes; can stop halfway and resume |
| PLN-10 | High | Should | CAL-1 | Medium | V1 | Moving an event offers to move the block |
| PLN-11 | Medium | Could | PLN-10 | Large | V2 | Offers three slots with reasons; never moves work alone |
| PLN-12 | High | Could | PLN-10 | Medium | V2 | Included in the capacity check |
| PLN-13 | Medium | Could | TSK-13 | Small | V2 | Works by keyboard |
| PLN-14 | High | Could | PLN-1 | Small | V1 | Never picks blocked or hidden work |
| PLN-15 | High | Should | REM-1 | Medium | V1 | Only critical reminders pass; ends with a calm replan |
| PLN-16 | Low | Could | PRJ-1 | Large | V2 | Readable without dragging |
