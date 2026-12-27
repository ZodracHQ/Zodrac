# Application Profiles

One page for each application the founder named. Every page covers the same points: overview, architecture, license, maintenance, features by area, strengths, weaknesses, what to adopt and avoid, interface images and evidence.

Also studied: [Memos](../../03-memos/) has its own section. [tududi and other open-source projects](../open-source.md) and [other commercial products](../commercial.md) stay as supplementary research.

## The original 20

| Application | License | Notes | Feed | Calendar sync | Reminders | Offline | Phone app | MCP | Teams |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Plane](./plane.md) | AGPL-3.0 | Yes | No | No | No | No | No | Part | Yes |
| [Huly](./huly.md) | EPL-2.0 | Yes | Part | Part | Part | No | No | No | Yes |
| [Focalboard](./focalboard.md) | Mixed | No | No | No | No | Part | No | No | Yes |
| [Super Productivity](./super-productivity.md) | MIT | Part | No | Part | Yes | Yes | Yes | Part | No |
| [WeKan](./wekan.md) | MIT | No | No | Part | Part | No | No | No | Yes |
| [OpenProject](./openproject.md) | GPL-3.0 | Yes | No | Part | Yes | No | Beta | Yes | Yes |
| [Habitica](./habitica.md) | GPL-3.0 | No | No | No | Yes | ? | Yes | No | Part |
| [Leantime](./leantime.md) | AGPL-3.0 | Yes | No | Yes | Yes | No | Yes | Yes | Yes |
| [Kanboard](./kanboard.md) | MIT | No | No | Part | Part | No | No | No | Yes |
| [Taskbook](./taskbook.md) | MIT | Part | Part | No | No | Yes | No | No | No |
| [Vikunja](./vikunja.md) | AGPL-3.0 | No | No | Part | Yes | Part | Coming | Yes | Yes |
| [Taskwarrior](./taskwarrior.md) | MIT | No | No | No | No | Yes | No | No | No |
| [Kan](./kan.md) | AGPL-3.0 | No | No | No | No | No | Yes | Yes | Yes |
| [Redmine](./redmine.md) | GPL-2.0 or later | Yes | No | No | Part | No | No | No | Yes |
| [Planify](./planify.md) | GPL-3.0 | No | No | Part | Yes | Yes | No | No | No |
| [Tasks.org](./tasks-org.md) | GPL-3.0 | No | No | Part | Yes | Yes | Yes | Yes | Part |
| [Taskcafe](./taskcafe.md) | MIT, unclear holder | No | No | No | Part | No | No | No | Yes |
| [Dooit](./dooit.md) | MIT | No | No | No | No | Yes | No | No | No |
| [Tasks.md](./tasks-md.md) | MIT | Part | No | No | No | No | No | No | No |
| [Nextcloud Tasks](./nextcloud-tasks.md) | AGPL-3.0 | No | No | Yes | Yes | No | Part | No | Part |

## Commercial products

| Application | License | Notes | Feed | Calendar sync | Reminders | Offline | Phone app | MCP | Teams |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Todoist](./todoist.md) | Commercial | No | Part | Part | Yes | ? | Yes | Yes | Yes |
| [Any.do](./any-do.md) | Commercial | Part | No | Yes | Yes | ? | Yes | Yes | Yes |
| [TickTick](./ticktick.md) | Commercial | Yes | No | Part | Yes | ? | Yes | Yes | Part |
| [Apple Reminders](./apple-reminders.md) | Commercial | Part | No | Part | Yes | Yes | Yes | No | Part |
| [Google Tasks](./google-tasks.md) | Commercial | No | No | Part | Yes | ? | Yes | Yes | Part |
| [Evernote](./evernote.md) | Commercial | Yes | No | Part | Yes | Yes | Yes | Yes | Yes |
| [Twist](./twist.md) | Commercial | No | Yes | No | Part | ? | Yes | No | Yes |

**Yes, Part, No** describe what was found in code, documentation or vendor pages. **?** means the pages read did not say. In the phone column, Beta and Coming are the projects' own words. "Calendar sync" is Yes only for two-way sync with outside calendars or, for Nextcloud Tasks, a shared open standard.

## What the 27 products teach

1. **No product has the feed Zodrac needs.** Taskbook mixes notes and tasks by day, Twist gives conversations a title and an end, and Huly links chat to documents. None keeps a personal post as the source of many records.
2. **Undated tasks are handled badly almost everywhere.** Taskwarrior is the exception: age raises its urgency score. Tasks.org can remind at a random time. Neither guarantees a return.
3. **Only Leantime names ADHD as a design goal** among the 20. Its most relevant daily tools are paid plugins or cloud only.
4. **MCP has become normal.** Five of the 20 include a server (Vikunja, OpenProject, Leantime, Kan and Tasks.org), and most of the commercial products have one too. It is no longer a point of difference.
5. **Reliable reminders live in native apps.** Tasks.org, Habitica and Apple Reminders deliver what web-only projects do not.
6. **Kan shows that the TypeScript route works**, from web to phone to MCP, although it is young.
7. **Maintenance varies greatly.** Huly is frozen, Focalboard and Taskcafe are abandoned, and Twist closes on 1 March 2027.

## Which of the 20 could be a foundation?

None changes the current direction. The two strongest MIT candidates are Super Productivity, which has no server model or feed, and Kanboard, which is in maintenance mode. WeKan is MIT but too wide and depends on one person. The remaining strong projects use AGPL or GPL, which does not fit an MIT core. Scores are in the [decision matrix](../../05-build-approaches/decision-matrix.md#the-original-20).
