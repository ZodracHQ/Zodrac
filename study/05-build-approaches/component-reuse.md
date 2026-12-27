# What Can Be Reused, Integrated or Reimplemented

An engineering reading of the licenses, not legal advice. Versions and licenses were checked on 27 December 2026.

## Three different routes

| Route | What it means | What to watch |
| --- | --- | --- |
| **Reuse** | Code goes into Zodrac | License terms and notices |
| **Integrate** | A separate program is connected through a network interface | The user installs it separately; do not mix code |
| **Reimplement** | Zodrac builds the idea itself from documentation and observed behavior | Copyright protects code, text and artwork, not ideas. Do not copy or closely translate source |

**An important caution:** this study read AGPL and GPL source code. If a similar feature is built from scratch, the safest practice is to write a plain requirements document first. The people, or AI tools, writing the code should then work from that document and not from the original source. Asking an AI tool to "rewrite" AGPL code does not remove its license.

## Applications

| Source | License | Reuse in MIT Zodrac | Integrate | Reimplement |
| --- | --- | --- | --- | --- |
| Memos | MIT | Yes, with notice. Best parts: `@usememos/editor` and `@usememos/ui` packages, and its export format | Import and API | Timeline, threads, Spaces |
| Seshat | MIT | Yes, with notices for Seshat and Memos | Not needed | Memory with sources and review |
| tududi | MIT, after confirming the mismatch | Yes, with notice. Mostly rules: recurrence, text parsing, planning | Import and MCP | Daily plan, focus scopes |
| Super Productivity | MIT | Yes, with notice. Its `sync-core` package deserves study; it includes some third-party material under other licenses | Import, plugin | Operation log, focus tools |
| Vikunja | AGPL-3.0 | No | API, CalDAV, MCP | Permission design, API rules |
| Huly | EPL-2.0 | Possible file by file; changed EPL files must stay EPL. Get legal advice first | Weak choice, since it is frozen | Typed, extensible records |
| Blinko | GPL-3.0 | No | Import | Card types |
| NoteTrace, Ech0 | AGPL-3.0 | No | Import | Offline outbox, timeline |
| Rote | PolyForm Noncommercial | No | No clear need | General ideas only |

## Libraries worth testing

All of these allow use in an MIT project. Names and licenses come from the npm registry or the project's license file.

| Need | Candidate | License |
| --- | --- | --- |
| Rich text | Tiptap, ProseMirror | MIT |
| Shared document editing | Yjs, Automerge | MIT |
| Sync engine | PowerSync, Electric, Zero, LiveStore | Apache-2.0 |
| Recurrence | rrule | BSD-3-Clause; last update in 2023 |
| Calendar formats | ical.js | MPL-2.0; changes to its files stay MPL |
| CalDAV | tsdav | MIT |
| Dates in text | chrono-node | MIT; Arabic support must be checked |
| Sign-in | better-auth | MIT |
| Background jobs | pg-boss, Graphile Worker | MIT |
| Search by meaning | pgvector | PostgreSQL License |
| Speech to text | whisper.cpp | MIT; model licenses are separate |
| Web push | web-push | MPL-2.0 |
| Mobile | Expo, Capacitor | MIT |
| MCP | Official SDK | MIT or Apache-2.0, depending on package |

## What must be original

No reviewed project supplies these, and they are what makes Zodrac different:

- Posts as a permanent source, linked to many records.
- The guarantee that undated tasks return.
- The resume card and calm replan.
- Finding forgotten commitments, with the original words as proof.
- Personal and organizational feeds that never leak into each other.

## Practical rules

1. Keep a `THIRD_PARTY_NOTICES` file from the first commit.
2. Check licenses automatically in every build, including indirect dependencies.
3. Record the source of any copied file.
4. Prefer a maintained library over copied application code.
5. Decide on contributor terms before accepting outside work.
