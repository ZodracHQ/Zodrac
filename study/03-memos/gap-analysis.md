# Memos Gap Analysis

How much of each Zodrac need exists in Memos at commit `d45e355`.

| Zodrac need | In Memos | Work needed |
| --- | --- | --- |
| Quick text capture | Yes | Little |
| Voice capture | Partly: audio transcription | Turn speech into separate items |
| Offline capture | Yes, in the release candidate | Little |
| Independent notes | Yes | Little for short notes; long documents are not the focus |
| Independent tasks | No, only checkboxes in text | New entity, API, interface, migrations for three databases |
| Undated tasks that return | No | New entity and scheduler |
| Due dates, recurrence, estimates | No | New fields and rules |
| Reminders and push | No: notifications cover comments, mentions and invitations | Scheduler, push, delivery rules |
| Calendar sync | No | Entire subsystem |
| Focus mode and resume | No | Entire subsystem |
| Projects, goals, habits | No | New entities |
| Contacts | No | New entity |
| Personal memory for AI | Partly: search by meaning over memos | Facts, provenance, review and deletion |
| Families and small teams | Partly: Spaces | Assignment, children, guests |
| Enterprise | Partly: single sign-on and admin roles | Audit log, provisioning, isolation |
| Reports | Partly: memo statistics | New reports |
| MCP server | Yes, for memos | New tools for new entities |
| MCP client | No | New subsystem |
| Backups | Partly: export for administrators, plus file backup | Scheduled backup |

Of 19 needs, four are met, six partly, and nine not at all. The missing ones are the center of the product.

## Has upstream shown interest?

Reminder and task requests recur, and the ones checked were closed without a maintainer reply on the page: [Memos issue 2823](https://github.com/usememos/memos/issues/2823) (tasks and due dates, 2024), [Memos issue 3599](https://github.com/usememos/memos/issues/3599) (reminders, 2024) and [Memos issue 4583](https://github.com/usememos/memos/issues/4583) (reminders, 2025). All carry the `Stale` label. A user comment on the first says a due-date feature is in beta. No due-date field exists in the schema or API at the commit studied.

[Memos 26.10.0](https://usememos.com/changelog/26-10-0) also removed the built-in Tasks view. This points to a product staying focused on notes, although the maintainers have not stated that in the material reviewed.

## Could tasks live in the memo payload?

The payload is JSON, so a fork could store a due date there and avoid a table. This is not recommended:

- A memo with five checkboxes is one row, so tasks still have no identity.
- The payload is recomputed from the text, and custom fields would need protection from upstream code.
- Reminder queries need indexed dates on three databases.
- Editing text and editing a task would compete for the same record.
