# Calendar and reminders

23 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| CAL-1 | **Read external calendars** | Any private iCal address | tududi, Todoist, Leantime | Plans ignore meetings |
| CAL-2 | **Publish a feed of planned blocks** | See the plan in any calendar | OpenProject, WeKan, Kanboard | The plan lives in one app |
| CAL-3 | **Two-way CalDAV** | Events with Apple, Nextcloud, Radicale and others | Leantime, Nextcloud Tasks, Planify | Entering twice |
| CAL-4 | **Two-way Google and Microsoft** | Edits flow both ways | Any.do, Evernote, Huly | Most work calendars |
| CAL-5 | **Calendar views** | Day, week, month and agenda | TickTick, Todoist, WeKan | Seeing time |
| CAL-6 | **Several calendars and visibility** | Choose which count as busy | Any.do, TickTick | Family events look like meetings |
| CAL-7 | **Conflict and change history** | Shows what sync changed | Super Productivity (conflict journal) | Silent changes destroy trust |
| CAL-8 | **Events from posts** | "Lunch with Omar Tuesday" becomes an event suggestion | Research, Evernote (partly) | Copying by hand |
| CAL-9 | **Tasks over CalDAV** | Zodrac tasks in other CalDAV clients | Vikunja, Nextcloud Tasks, tududi | Preferred client |
| CAL-10 | **Meeting time finder** | Find a common free time | OpenProject (partly) | Long email chains |
| CAL-11 | **Countdowns** | Days until something | TickTick | Distant dates feel unreal |
| REM-1 | **Digest and at-the-time reminders** | Grouped by default, single when it matters | OpenProject, tududi (partly) | Alert overload |
| REM-2 | **Snooze and adaptive reminders** | Moves without a reason, then asks one question | Tasks.org, Super Productivity | Reminders get ignored |
| REM-3 | **Critical reminders on several channels** | Repeats until acknowledged | TickTick, Tasks.org, Any.do | Some things cannot be missed |
| REM-4 | **Location reminders** | On arriving or leaving | Tasks.org, Apple Reminders, Any.do | Remembering in the wrong place |
| REM-5 | **Several reminders for one task** | Including relative ones, such as one hour before | Vikunja, Tasks.org, TickTick | One alert is too early or too late |
| REM-6 | **Random gentle reminder** | "Sometime this week" | Tasks.org | Fixed times become noise |
| REM-7 | **Remind me when talking to someone** | Shown when a meeting or note names the person | Apple Reminders | "I meant to ask you" |
| REM-8 | **Dismissal on every device** | Answer once | Tasks.org | Repeated alerts |
| REM-9 | **Quiet hours** | Nothing but critical items | Many applications | Sleep |
| REM-10 | **Reminder health page** | Last delivery and a test button | Proposed | "Did it fail?" |
| REM-11 | **Private lock-screen text** | Hides content | Common practice | Others see the phone |
| REM-12 | **Phone alarms** | Sounds through silent mode, by choice | Apple Reminders | Silent phones |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| CAL-1 | High | Must | None | Medium | MVP | Repeats, exceptions and time zones match a test set |
| CAL-2 | Medium | Should | PLN-10 | Small | V1 | Secret address that can be replaced |
| CAL-3 | High | Should | CAL-1 | Very large | V1 | Passes the [published sync tests](../07-calendar-reminders-focus/calendar-sync.md#acceptance-tests) |
| CAL-4 | High | Should | CAL-3 | Very large | V2 | Same tests; expired access is explained in plain words |
| CAL-5 | High | Should | CAL-1 | Large | V1 | Usable at 320 pixels wide and by screen reader |
| CAL-6 | Medium | Should | CAL-1 | Small | V1 | Each calendar can be shown, hidden or counted |
| CAL-7 | High | Should | CAL-3 | Medium | V1 | Every remote change can be seen and reversed |
| CAL-8 | High | Should | FED-5, CAL-3 | Medium | V1 | Preview shows time zone and calendar |
| CAL-9 | Low | Could | CAL-3 | Large | V2 | Fields that cannot travel are listed; unknown fields survive |
| CAL-10 | Low | Won't yet | CAL-4 | Large | Later | Shows only free or busy |
| CAL-11 | Medium | Could | CAL-5 | Small | V2 | Shown on request, not as pressure |
| REM-1 | High | Must | TSK-1 | Medium | MVP | Median of five or fewer a day in testing |
| REM-2 | High | Should | REM-1 | Medium | V1 | Never the same reminder more than three times |
| REM-3 | High | Should | REM-1 | Medium | V1 | Shows delivery state for each channel |
| REM-4 | High | Could | MOB-1 | Large | Later | Place is evaluated on the device only |
| REM-5 | High | Should | REM-1 | Small | V1 | Move with the date |
| REM-6 | High | Could | REM-1 | Small | V2 | Never at night |
| REM-7 | High | Could | PEO-1 | Medium | V2 | Appears before the meeting with that person |
| REM-8 | High | Should | REM-1, PLT-5 | Medium | V1 | Cleared elsewhere within one minute when online |
| REM-9 | High | Must | REM-1 | Small | MVP | Follows travel time zones |
| REM-10 | Medium | Must | REM-1 | Small | MVP | Shows the last success for each device |
| REM-11 | Medium | Must | REM-1 | Small | MVP | Default for items marked sensitive |
| REM-12 | High | Should | MOB-4 | Medium | V1 | Works after restart; shows "set on iPhone" |
