# Technology Stack

**A recommendation for the founder to review, not a selection.** No language was excluded. Library versions and licenses come from the npm registry and each project's license file on 27 December 2026. Scores are judgments. Nothing was built or measured.

## Recommendation

**TypeScript throughout, with PostgreSQL.** One language runs the server, the web app and the phone app, so the rules that merge offline changes are written and tested once.

| Layer | Choice | License | Main alternative |
| --- | --- | --- | --- |
| Language | TypeScript | Apache-2.0 | Go for the server |
| Server | Node.js with Fastify, one modular program | MIT | Hono |
| Database | PostgreSQL 18 or later | PostgreSQL License | SQLite on the server |
| Search by meaning | pgvector | PostgreSQL License | None needed at first |
| Database access | Kysely, with plain SQL migrations | MIT | Drizzle (Apache-2.0) |
| Background jobs | pg-boss, inside PostgreSQL | MIT | Graphile Worker (MIT) |
| Web app | React with Vite, installable, with local storage | MIT | None of equal reach |
| Phone app | React Native with Expo, plus small Swift modules for alarms, widgets and Reminders | MIT | Native Swift |
| Device database | SQLite: `expo-sqlite` on phones; SQLite or IndexedDB on the web | MIT | PGlite |
| Sync | A small operation log of our own, informed by Super Productivity's MIT `sync-core`. Compare with PowerSync before deciding | MIT | PowerSync (Apache-2.0) |
| Rich text | Tiptap, stored as Markdown | MIT | `@usememos/editor` (MIT) |
| Shared long documents | Yjs, only when that feature arrives | MIT | Automerge (MIT) |
| Accessible controls | React Aria Components | Apache-2.0 | Radix (MIT) |
| Styling | Tailwind CSS | MIT | Plain CSS |
| Sign-in | better-auth, behind our own interface | MIT | OpenID Connect to an outside provider |
| Calendar | tsdav and ts-ics; rrule-temporal for repeats | MIT | ical.js (MPL-2.0) |
| AI gateway | Our own thin interface; Ollama or any compatible server, or a cloud key | MIT | A gateway library |
| MCP | Official TypeScript SDK | MIT or Apache-2.0 | None |
| Speech to text | whisper.cpp in an optional container | MIT | On-device speech |
| Tests | Vitest, Playwright, axe | MIT, Apache-2.0, MPL-2.0 | |
| Packaging | Docker Compose, two containers | | One program with SQLite |
| Backup | `pg_dump` with restic, and a scheduled restore test | BSD-2-Clause for restic | |

## How close was it?

Seven complete stacks were scored from 0 to 5 on the founder's eight criteria. Offline sync was added as a ninth, because the product depends on it.

| Criterion | Weight | TypeScript throughout | Go server | Rust server and core | Python/Django server | Next.js as the server | Flutter, Go server | TypeScript, native phone apps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Performance | 5 | 3 | 5 | 5 | 2 | 3 | 5 | 3 |
| Maintainability | 15 | 4 | 4 | 3 | 3 | 3 | 3 | 2 |
| AI-assisted development | 15 | 4 | 4 | 3 | 4 | 4 | 3 | 4 |
| Self-hosting | 10 | 4 | 5 | 5 | 3 | 3 | 5 | 4 |
| Mobile support | 15 | 4 | 4 | 4 | 4 | 4 | 4 | 5 |
| Extensibility | 10 | 5 | 3 | 3 | 4 | 4 | 2 | 5 |
| Operating costs | 5 | 4 | 5 | 5 | 3 | 3 | 5 | 4 |
| Long-term sustainability | 10 | 3 | 5 | 4 | 5 | 2 | 4 | 4 |
| Offline sync | 15 | 5 | 3 | 4 | 2 | 4 | 3 | 3 |
| **Result** | | **82%** | **81%** | **76%** | **68%** | **69%** | **71%** | **75%** |

The Go, Rust and Django rows use React on the web and React Native on phones.

**TypeScript and Go are tied.** With all weights equal, Go leads, 84% to 80%. Without the offline criterion Go also leads, 85% to 79%. When scores and weights were varied at random 20,000 times, TypeScript came first in 47% of runs and Go in 35%.

**The tie is broken by one judgment:** merging offline edits is the riskiest part of Zodrac, and with a Go server that logic would exist twice, in Go and in TypeScript, and could drift apart. Go would be the better answer if an experienced Go developer leads the work, or if the smallest possible server matters more than shared rules.

## Evidence for each option

### Go

- One small program with low memory use. Memos and Vikunja prove that it suits self-hosting for years.
- The phone and web apps would still be TypeScript, so there are two languages.
- Go promises that old code keeps compiling across version 1 releases, which suits a ten-year plan.

### Rust

- The fastest option, and its strictness catches mistakes. A shared core could run on the server, phones and the web.
- Fewer contributors know it, and reviewing AI-written Rust needs expertise the project may not have.

### Python and Django

- The most settled web framework here, with a built-in administration site and the strongest AI libraries.
- Sharing merge rules with devices is not possible, and long-lived sync connections are less natural. Python services can still be added for special AI work.

### TypeScript and Node.js

- One language and one set of types from the database to the phone.
- Node.js is moving to one major version a year, each with long-term support ([Node.js release schedule change](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule)). That makes planning upgrades simpler.
- Fastify handled about 82,000 simple requests a second in its own benchmark ([Fastify benchmarks](https://fastify.dev/benchmarks/)). A self-hosted Zodrac needs a tiny fraction of that, so language speed does not decide this.
- **Its weakness is dependencies.** The npm ecosystem changes fast and has had supply-chain attacks. See the rules below.

### React and Next.js

- React is the common base of the web and phone choices, with the richest accessible components.
- Next.js suits public websites that need server rendering. Zodrac sits behind a sign-in and must work offline, so it would gain little, and it would tie the server to a fast-moving framework. A later public site can use it separately.

### Flutter

- One set of screens on every platform. Its own documentation says the web version suits app-like pages and is less suited to text-rich documents ([Flutter web FAQ](https://docs.flutter.dev/platform-integration/web/faq)). Zodrac is mostly text.
- Widgets and share extensions still need Swift ([Flutter iOS app extensions](https://docs.flutter.dev/platform-integration/ios/app-extensions)).

### React Native

- Shares rules, types and some components with the web app. Expo now builds widgets, and Live Activities on iOS ([Expo Widgets](https://docs.expo.dev/versions/v58.0.0/sdk/widgets/)).
- Expo's calendar library reads and writes Apple Calendar and Reminders ([Expo Calendar](https://docs.expo.dev/versions/latest/sdk/calendar/)). Its reminder record has no priority field and documents no change notice, so a small Swift module is needed. AlarmKit also needs one: the community package found is young and has a single author.

### Native Swift

- The best result on Apple devices, but it covers only Apple. Android would need a second app. For a small team this doubles the upkeep.
- Use it for small modules, not the whole app. Revisit if the phone app becomes the main product.

### PostgreSQL and SQLite

- SQLite allows one writer at a time and is recommended for sites under about 100,000 hits a day. Its authors suggest a client/server database when many programs write at once or data sits across a network ([When to use SQLite](https://sqlite.org/whentouse.html)). A family server would fit easily.
- PostgreSQL adds row-level security, jobs, text search and vectors in one place. Each major version is supported for five years ([PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/)).
- **Supporting both means testing everything twice for ten years.** Recommendation: PostgreSQL on the server, SQLite on devices. The cost is one extra container.

## Does AI write one language better?

The evidence does not settle this. Two benchmarks of real repository problems disagree:

| Benchmark | Best to worst |
| --- | --- |
| [SWE-bench Multilingual](https://www.swebench.com/multilingual), one 2025 model | Rust 58%, Java 53%, PHP 49%, Ruby 43%, JavaScript and TypeScript 35%, Go 31%, C and C++ 29% |
| [Multi-SWE-bench](https://arxiv.org/abs/2504.02605), best of several 2025 models | Python 52%, Java 23%, Rust 16%, C++ 15%, TypeScript 12%, C 9%, Go 7%, JavaScript 5% |

Both use older models and small or uneven samples, so the differences mostly reflect which problems were chosen. Other factors matter more here: strict types, fast tests, one language to review, and plentiful examples. JavaScript was the most used language in the 2026 developer survey at 62%, with Python at 58% ([Stack Overflow survey 2026](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/)).

## Sync: build or adopt?

| Option | Offline writes | License | Fit |
| --- | --- | --- | --- |
| Own small operation log | Yes, by design | MIT | Fits the source-link model; the most work and the most risk |
| PowerSync | Yes; web and React Native clients | Service moved to Apache-2.0 on 3 November 2026 ([PowerSync relicensing notice](https://www.powersync.com/blog/new-open-era-for-powersync)); one of its legal pages still showed the old license | The strongest ready option; one more service to run |
| Electric | Syncs reads only; the application must handle writes ([Electric guide to writes](https://electric.ax/docs/sync/guides/writes.md)) | Apache-2.0 | Half the problem |
| Zero | **Not supported** ([When to use Zero](https://zero.rocicorp.dev/docs/when-to-use)) | Apache-2.0 | Not suitable |
| Yjs or Automerge for everything | Yes | MIT | Good for text, awkward for permissions and reports |

**Recommendation:** the first proof should compare our own log with PowerSync on the same conflict tests. Whichever wins sits behind Zodrac's own interface.

## Rules for living with this choice for ten years

1. **Limit direct dependencies.** Each one needs a written reason and a named replacement.
2. **Prefer the platform.** Use web standards, SQL and Node.js features before packages.
3. **Wait before updating.** Take security fixes quickly, and let other releases age for two weeks. Block install scripts by default.
4. **Keep rules free of frameworks.** Merging, return dates, repeats and access live in plain TypeScript packages with no React or Fastify inside.
5. **SQL is the contract.** The published schema and export must be readable without Zodrac.
6. **Strict types, checked borders between modules, and tests for every rule** before AI-written code is accepted.

## Running costs

*Estimates, not measurements.* One user or family should fit a small server with 1 to 2 GB of memory, or a home computer. Local AI needs far more memory and stays optional. Costs a public release would bring: an Apple developer membership, a one-time Google Play registration, a domain, and a small push relay. **None of these has been started.**

## What would change this recommendation

- The sync proof fails with TypeScript on phones, for speed or storage reasons.
- An experienced developer in another stack commits to leading the project.
- The founder decides the iPhone is the main product. Then native Swift deserves a second look.
