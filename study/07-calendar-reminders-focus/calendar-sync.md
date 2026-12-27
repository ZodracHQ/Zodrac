# Calendar Sync

"Real sync" means that a change on either side appears on the other, including edits, deletions, repeats and time zones. This is one of the hardest parts of the product, and should be delivered in stages.

## Stages

| Stage | What works | Why this order |
| --- | --- | --- |
| 1. Read | External events appear in Zodrac through a private iCal link | Gives planning its most important input at low risk |
| 2. Publish | Zodrac offers its own feed of planned blocks | Lets people see the plan on their phone |
| 3. Two-way CalDAV | Events and tasks sync with Nextcloud, Radicale, Apple and others | Open standard that suits self-hosting |
| 4. Two-way Google and Microsoft | Edits flow both ways | Largest reach, most setup and policy work |

tududi already offers stage 1, and CalDAV for tasks ([tududi daily plan docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/20-daily-plan.md), [tududi CalDAV docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/11-caldav-sync.md)).

## Technical notes

- **Google** gives a sync token after a full read, then returns only changes, including deletions. If the token becomes invalid the server answers 410, and the client must clear its copy and start again ([Google Calendar sync guide](https://developers.google.com/workspace/calendar/api/guides/sync)).
- **Microsoft** has a similar change query ([Microsoft Graph event delta](https://learn.microsoft.com/en-us/graph/api/event-delta?view=graph-rest-1.0)).
- **CalDAV** is defined in [RFC 4791 (CalDAV)](https://datatracker.ietf.org/doc/rfc4791/). Tasks travel as `VTODO` items, and clients differ in what they support.
- Every synced event needs the remote ID, the version last seen and the original data, so unknown fields survive a round trip.
- Repeating events need the series and its exceptions. Use a tested library.

## The self-hosting problem with Google

Each self-hosted owner would need Google credentials. Google limits apps in testing to 100 listed users, and test sign-ins expire after seven days. Apps requesting unapproved sensitive scopes are limited to 100 new users over the project's lifetime. A personal mode avoids both limits, but only works for the account that created the app ([Google app audience rules](https://support.google.com/cloud/answer/15549945?hl=en)).

Options:

1. The owner creates their own Google project. Private, but hard for non-technical people.
2. Zodrac runs a verified sign-in service. Easier, but adds a hosted dependency and a verification process.
3. Start with iCal links and CalDAV, which need neither.

**Recommendation:** option 3 first, then option 1 with a guided setup. Consider option 2 only if a hosted service is planned.

## Conflict rules

- For events that came from outside, the external calendar wins, and the local change is kept in history.
- For Zodrac's own blocks, Zodrac wins.
- If both sides changed the same field since the last sync, ask once. Never silently drop a change.
- Never delete more than ten remote events in one run without confirmation.

## Acceptance tests

Create, edit, move and delete on both sides; edit one date in a series; daylight-saving changes; travel across time zones; offline edits on two devices; an expired token; and a calendar with 10,000 events.
