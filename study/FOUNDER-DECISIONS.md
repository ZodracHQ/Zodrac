# Founder Decisions

Decisions only the founder can make. Each has a recommendation. Nothing starts until the first three are answered.

## Needed now

### 1. What should Zodrac be built on?

**Not ready to decide.** The original list of 20 applications still has to be scored. The current lean is the first row.

| Option | Result |
| --- | --- |
| **New core, reusing MIT parts (current lean)** | Built around the feed. Needs a committed developer for about a year |
| Extend Memos | The feed exists on the first day. Tasks, planning, offline editing and phone apps must be added |
| Extend tududi | Tasks exist on the first day. The feed and its links must be added |

The question that matters most is **who will build and maintain it**. Without a committed developer, extending Memos is more realistic. See the [decision matrix](./05-build-approaches/decision-matrix.md).

### 2. Who comes first?

**Recommended:** individual adults with ADHD or heavy workloads. Families and teams follow in version 2. Serving everyone at once would make the first release much larger.

### 3. Are interviews approved before building?

**Recommended:** yes, 8 to 12 paid conversations. Decide the budget and who will run them.

## Needed before the MVP

### 4. Who builds and maintains it?

Zodrac needs at least one responsible maintainer, and time or money for security updates. Without this, choose a smaller scope.

### 5. Does Zodrac stay MIT?

**Recommended:** yes for now. This also affects decision 1: with AGPL-3.0, Vikunja becomes a real candidate. MIT lets others offer hosted copies without sharing changes. AGPL-3.0 prevents that, but discourages some companies. See the [license review](./15-licensing/).

### 6. Will there be a paid service?

**Recommended:** publish the self-hosted version first, and decide later. A hosted service adds legal duties for sensitive data.

### 7. Is the first release a web app?

**Recommended:** yes for the first test, with iPhone and Android apps planned from the start. Native apps are part of the long-term design, but building them before the idea is tested would delay the first users.

### 8. Should the first test have no AI?

**Recommended:** yes for the MVP core. AI suggestions arrive in version 1. The public description, "personal AI assistant", would run ahead of the product until then, so it must be labeled clearly as planned.

### 9. Is the undated task rule right?

**Recommended starting point:** up to three returning tasks a day, rests of 3 to 60 days, and no automatic deletion. See [undated tasks](./06-capture-tasks-notes/undated-tasks.md).

## Can wait

- When Arabic is released. Recommended: version 1, with right-to-left layout considered from the start.
- Trademark search for the name. Recommended before spending on branding.
- The legal owner named in the license.

## Information needed

- The original list of 20 open-source applications.
- The rest of the original master prompt, which ended after section 1.

## Record

| # | Decision | Date |
| --- | --- | --- |
| 1 | Open. On 27 December 2026 the founder asked for a [detailed comparison](./05-build-approaches/foundation-comparison.md) first, and then a second research phase. No trial or implementation | |
| Feed | **Decided:** a Memos-style feed is a mandatory architectural requirement, and original posts stay as the source | 27 December 2026 |
| 2 to 9 | Open | |
