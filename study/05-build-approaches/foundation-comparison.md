# Foundation Comparison: tududi, Memos and a New Core

**First phase, 27 December 2026. No trial or implementation has started.**

> **Replaced in part.** This was written before the feed became mandatory. Its recommendation and cost table are replaced by the [decision matrix](./decision-matrix.md) and [effort estimate](./effort-with-ai.md). Its measurements still stand.

## Summary

- **Nothing has been selected.** tududi is the candidate recommended for a trial, because it is the only project of the 20 reviewed that is MIT-licensed, has several users sharing one server, and already treats tasks as dated records.
- **License was the deciding filter, not quality.** Vikunja is more mature than tududi in several ways. It was set aside because using its code would require Zodrac to change from MIT to AGPL-3.0.
- **A new core is the best long-term fit, and the slowest start.** Over three years its estimated cost overlaps with tududi's.
- **Memos is the healthiest community project of the three, and the weakest fit.** Its tasks are checkboxes in text.
- **The choice depends mainly on one unknown:** how much of tududi would have to be rewritten. Only a trial can answer that.

## Comparison at a glance

| Area | tududi | Memos | New core | Strongest |
| --- | --- | --- | --- | --- |
| Architecture fit | Good model, large JavaScript backend | Clean code, wrong model | Designed for Zodrac | New core |
| Licensing | MIT, one mismatch to clarify | MIT | Founder's choice | Even |
| Maintainability | One main author, very fast change | Best structured, fast change | Smallest code, all of it ours | New core, with a stable team |
| Community | Small | Very large | None | Memos |
| Scalability | Suits families and small teams | Suits more setups | Unproven | Memos |
| AI and MCP | Broad | Good for notes | Must be built | tududi |
| Mobile | Web app | Web app and third-party apps | Must be built | Memos, slightly |
| Synchronization | CalDAV tasks; weak offline edits | No calendar or offline edits | Can be designed well | tududi today; new core later |
| Time to a testable product | Shortest | Long | Longest | tududi |
| Three-year effort | 19 to 34 person-months | 27 to 46 | 25 to 43 | tududi, but ranges overlap |

The first two columns describe software that exists. The new core column describes intentions, so it should be read with more doubt.

## Why tududi, out of 20 candidates?

The [20 open-source projects](../02-competitors/open-source.md) include tududi and Memos. They were judged against four needs:

1. A license that lets Zodrac stay MIT.
2. Tasks stored as records with dates and reminders.
3. Several users on one self-hosted server.
4. Active development.

| Project | License allows an MIT Zodrac? | Main reason for the result |
| --- | --- | --- |
| **tududi** | Yes | **Meets all four needs** |
| Super Productivity | Yes | Closest second: built for one person, with sharing through a separate beta service |
| Memos | Yes | No task records, dates or reminders |
| Mem0 | Yes | A memory component, not an application |
| AFFiNE | Part of the code | Documents and whiteboards; mixed license |
| Vikunja | No, AGPL-3.0 | Strong tasks and teams, but license; no notes or habits found |
| Leantime | No, AGPL-3.0 | License; centered on team projects |
| Plane | No, AGPL-3.0 | License; built for software teams |
| Nextcloud Tasks | No, AGPL-3.0 | License; needs Nextcloud |
| Tasks.org | No, GPL-3.0 | License; a mobile client, not a server |
| Radicale | No, GPL-3.0 | License; a calendar server only |
| AppFlowy | No, AGPL-3.0 | License; document workspace |
| Logseq | No, AGPL-3.0 | License; outliner |
| Joplin | No, AGPL-3.0 with exceptions | License; notes |
| SiYuan | No, AGPL-3.0 | License; notes |
| Trilium | No, AGPL-3.0 | License; notes |
| Docmost | No, AGPL-3.0 | License; team wiki |
| Khoj | No, AGPL-3.0 | License; in maintenance mode |
| Anytype | No, not open source | License |
| Outline | No, not open source yet | License; team wiki |

Fifteen of the 20 fall at the license need. Of the five left, only tududi meets the other three.

### Why not Super Productivity?

It is the most mature MIT option, with 23.2k stars, Android and iPhone apps, end-to-end encrypted sync and the best offline design of those reviewed.

It is also the closest second choice. Three things keep it behind tududi for Zodrac's stated scope:

1. **Sharing is an add-on.** Its README says it is "built for one person's focused work, not team management". A newer beta feature shares a project through a separate service, Plainspace. Titles, done states and times are shared, while notes, subtasks and estimates stay on one person's device ([integration guide](https://github.com/johannesjo/super-productivity/blob/master/docs/wiki/3.07-Issue-Integration-Comparison.md)). Plainspace's own license was not confirmed.
2. **The device is the center.** This is excellent for offline use, but family accounts, server-side reminders and permissions would need a new server side. Its MCP access also works only while the desktop app is running ([Super Productivity assistant docs](https://super-productivity.com/docs/how-to/connect-an-ai-assistant/)).
3. **Size.** It has about 448,000 lines of source code, roughly twice tududi.

It has real advantages over tududi: phone apps, better offline sync, and the option to write planned tasks to Google Calendar ([calendar guide](https://github.com/johannesjo/super-productivity/blob/master/docs/wiki/2.07-Manage-Task-Integrations.md)).

**It becomes the better choice if Zodrac stays a personal app.** Since individuals are the recommended first audience, a short hands-on look at it belongs in any approved trial.

### Why not Vikunja?

On engineering alone, Vikunja competes well with tududi:

- It started in 2018, tududi in 2023.
- It has about 181,000 lines of tests, against tududi's 118,000.
- It runs on SQLite, MySQL or PostgreSQL.
- It gained a built-in MCP server in version 2.7, in October 2026 ([Vikunja changelog](https://vikunja.io/changelog)).

Two things count against it. The **license** would require Zodrac to use AGPL-3.0. And its **scope** is task management: no notes or habits were found in its data model, and no offline editing was found in its web app.

It also depends on one main author, and offers paid features for its administration panel, time tracking and audit log ([Vikunja Pro announcement](https://vikunja.io/changelog/vikunja-2.4.0-pro-and-a-new-api)).

**If the founder is willing to use AGPL-3.0, Vikunja should be compared in the same trial.** Zodrac has no outside code yet, so the license is easiest to change now.

## Project measurements

Counted from each repository on 27 December 2026. "Six months" means since 27 June 2026.

| Measure | tududi | Memos | Super Productivity | Vikunja |
| --- | --- | --- | --- | --- |
| First commit | Nov 2023 | Dec 2021 | Dec 2016 | Jun 2018 |
| Commits, total | 1,695 | 5,212 | 23,767 | 17,546 |
| Commits, six months | 705 | 641 | 2,536 | 3,186 |
| Author names, six months | 34 | 130 | 191 | 62 |
| Top author's share, bots excluded | 92% | Unclear; three top names total 53% | 73% | About 94% |
| Version tags, six months | 91 | 15 | 25 | 8 |
| Source lines, about | 226,000 | 139,000 | 448,000 | 260,000 |
| Test lines, about | 118,000 | 102,000 | 745,000 | 181,000 |
| GitHub stars | 3.6k | 65.2k | 23.2k | 5.8k |
| Main languages | JavaScript, TypeScript | Go, TypeScript | TypeScript | Go, Vue, TypeScript |

*How to read this:* author names are not unique people, and some bots may be counted. Line counts leave out obvious generated and translation files. Test lines show effort, not quality. No test suite was run. Star counts come from page copies dated October to December 2026.

**A correction to the first version of this study.** It presented dependence on one author as a special weakness of tududi. Vikunja is just as concentrated, and Super Productivity is close. Among these four, Memos shows the widest spread. The real difference is that tududi is younger, with fewer users.

## Detailed comparison

### Architecture

**tududi** has an Express backend in JavaScript, a React interface in TypeScript, and PostgreSQL. Code is grouped by feature, which helps when adding Zodrac modules. The backend has no TypeScript checks, so large changes depend more on tests. Several screens are very large; one capture component has about 3,500 lines. Zodrac would replace the main screens anyway.

**Memos** has the cleanest structure: Go layers with enforced boundaries and three database options. Its center is a text memo. Tasks, projects, reminders and calendars would all be new, as shown in the [gap analysis](../03-memos/gap-analysis.md).

**A new core** can put review dates, resume points and change history in the first design. See the [proposed model](../11-architecture/). Every ordinary part, such as sign-in, recurrence, permissions and backup, must also be built and secured.

### Licensing

All three routes allow Zodrac to remain MIT and to be sold or hosted.

- **tududi:** the `LICENSE` file says MIT and `package.json` says ISC. Ask the maintainer to confirm. It also sells a hosted service ([tududi hosted mode docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/17-hosted-mode.md)), so it is a possible competitor.
- **Memos:** MIT, with no conflict found.
- **New core:** full ownership, plus notices for any MIT parts reused.

Both forks need a new name and logo. See the [license review](../15-licensing/).

### Maintainability

| Concern | tududi | Memos | New core |
| --- | --- | --- | --- |
| Code to own | About 226,000 lines | About 139,000 lines, plus everything added | Only what is needed |
| Following upstream | Impractical after the main screens change | Hard, because of new tables | Not applicable |
| Security fixes | Must be watched and copied by hand | The same | Found and fixed alone |
| If upstream stops | Zodrac continues alone | Lower risk | Not applicable |
| Documentation | Over 40 documents, detailed | Strong design documents | Must be written |

tududi's 91 version tags in six months mean about one every two days. A fork should not try to follow that. Its `SECURITY.md` also lists 0.85.x as the supported version while the project is at 2.1.10, which suggests that policy is not kept up to date.

### Community activity

Memos leads clearly in stars and in number of contributors. tududi's community is active but small: 51 commits in six months came from people other than the main author and bots.

A fork does not inherit a community. Zodrac must attract its own in every option.

### Scalability

No product was load-tested, so this covers design only.

- **tududi** advises running a single copy of the application. Its schedulers run inside it, although they coordinate through database locks ([tududi Kubernetes docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/22-kubernetes.md)). It also supports a public multi-user mode. This should suit families and small teams.
- **Memos** runs on a small SQLite file or a larger database, and its code considers several copies running together. A Space is not an isolated tenant.
- **New core** can plan for growth, but should not pay for it early.

None offers ready enterprise isolation. For the first audience, individuals, all three are likely to be sufficient.

### AI and MCP

| | tududi | Memos | New core |
| --- | --- | --- | --- |
| Providers | Any OpenAI-compatible service; Ollama when set by the server owner | Six named providers and compatible services | To choose |
| AI features | Daily brief, task and project insights, day draft | Transcription and tag help; search by meaning in the release candidate | To build |
| MCP server | 65 tools, with OAuth sign-in | 18 tools, for notes | To build |
| Approval, preview and undo | Partial | Partial | Designed in |

tududi has the head start. Zodrac would still need its own [approval rules](../12-ai-and-mcp/), and fewer tools. AI is not part of the first test, so this should not decide the foundation.

### Mobile support

| | tududi | Memos | New core |
| --- | --- | --- | --- |
| Installable web app | Yes | Yes | Planned |
| Dedicated phone app | None found | Third-party, such as [Moe Memos app listing](https://apps.apple.com/app/moe-memos/id1643902185) | None |
| Push | Yes; iPhone needs Home Screen installation | No web push found in the code | To build |
| Share into the app | Android and desktop | Not found | To build |
| Other route | Tasks.org or Apple Reminders through CalDAV | API clients | To build |

No option solves iPhone sharing without a native app. That cost is similar for all three. Among the main candidates, Super Productivity is the strongest on mobile. Vikunja has an unofficial iPhone app ([Vikunja iPhone app listing](https://apps.apple.com/us/app/vikunja/id6751271029)).

### Synchronization

| | tududi | Memos | New core |
| --- | --- | --- | --- |
| Reading external calendars | Yes | No | To build |
| Two-way tasks over CalDAV | Yes | No | To build |
| Writing events to Google or Microsoft | No | No | To build |
| Offline capture | Yes | In the release candidate | Planned |
| Offline editing | Queued; last write wins | Ruled out for now | Can merge field by field |

This is tududi's biggest technical gap. New tasks get their ID from the server, so an edit made offline to a task created offline can fail ([tududi PWA docs](https://github.com/chrisvel/tududi/blob/1d514ad280aeadbeebf4d746b417b0c9fbb80d33/docs/15-pwa.md)). Correcting this may reach deep into the code, so it is one of the trial's gates. A new core can avoid the problem from the first day.

## Long-term development cost

**These are planning judgments, not quotes.** They count effort by experienced developers, in person-months. They cover the 24 MVP features, version 1, and two years of maintenance. They leave out design, user research, a native app, legal work and hosting.

| Work | tududi | Memos | New core |
| --- | --- | --- | --- |
| Trial | 0.5 | None | None |
| MVP | 4 to 7 | 8 to 13 | 9 to 15 |
| Version 1 | 6 to 10 | 9 to 15 | 10 to 16 |
| Maintenance, two years | 8 to 16 | 10 to 18 | 6 to 12 |
| **Three-year total** | **18.5 to 33.5** | **27 to 46** | **25 to 43** |

For money, multiply by the monthly cost of a developer. At an example rate of $6,000, chosen only to show the arithmetic, the totals are about $111,000 to $201,000 for tududi, $162,000 to $276,000 for Memos, and $150,000 to $258,000 for a new core. Volunteer work or AI coding tools could lower the building cost. Reviewing, securing and supporting the code remains.

**What moves these numbers:**

- tududi saves most in the first year. If about half of what it provides must be rewritten, the saving is likely gone.
- A new core costs more at first and less to maintain, because it is smaller.
- Memos costs most in most cases, because nearly everything must be added while a large codebase is also kept up.

Hosting is not a deciding factor. All are designed to run on a modest server, though memory use was not measured.

## When each choice is right

| Choose | If |
| --- | --- |
| **tududi trial** | Getting the three core behaviors to users soon matters most, and a permanent split is acceptable |
| **New core** | A committed developer or team is available for at least a year, and offline quality matters from the start |
| **Memos** | Zodrac becomes a notes product with light tasks |
| **Super Productivity** | Zodrac stays a single-person product |
| **Vikunja** | Zodrac moves to AGPL-3.0 and puts tasks and teams first |

## Recommendation

The recommendation is unchanged, with **medium confidence**: trial tududi before committing, look briefly at Super Productivity in the same period, and keep a new core as the fallback. The trial costs about half a person-month and tests the largest unknown before money is committed.

It rests on two choices only the founder can make: staying with MIT, and serving families and teams later. Changing either one changes the shortlist.

## Limits of this comparison

- All projects were read, not run. Performance, installation and test results are unknown.
- "Not found" means a search of the code or documentation found nothing. It does not prove absence.
- Costs depend on people who have not been hired.
- tududi's maintainer has not been contacted.
