# Founder Decisions

Decisions only the founder can make. The first table records what has been decided. The rest need an answer.

## Decided on 27 December 2026

These are **preliminary directions, not final architecture approval**.

| Topic | Decision | Where it is applied |
| --- | --- | --- |
| Foundation | An independent Zodrac core with selective reuse of compatible open-source parts | [New core](./05-build-approaches/new-core.md), [inventory](./05-build-approaches/component-inventory.md) |
| Feed | A Memos-style feed is the heart of the product. Original posts stay as the source, subject to the person's own deletion and retention choices | [Feed](./16-feed/), [deletion rules](./11-architecture/capabilities.md#deletion-and-retention) |
| Primary audience | Adults with ADHD, and professionals with demanding workloads | [Vision](./01-product-vision/) |
| Secondary audience | Families, teams and organizations | [Teams](./09-teams-and-reporting/) |
| License | MIT preferred | [Licensing](./15-licensing/) |
| Distribution | Open-source self-hosting first | [Architecture](./11-architecture/) |
| Development | AI-assisted, supervised by the founder, with human review | [Effort](./05-build-approaches/effort-with-ai.md) |
| Interviews | Paid interviews deferred | [Roadmap](./13-roadmap/) |
| First validation | The founder's own daily use, then outside testers | [Roadmap](./13-roadmap/#stage-2-personal-use) |
| First platform | Responsive web app. Mobile, AI and MCP architecture planned from the first day | [Stack](./11-architecture/technology-stack.md) |
| Undated tasks | Three returning tasks a day by default, adjustable by the person | [Undated tasks](./06-capture-tasks-notes/undated-tasks.md) |
| Apple | Integration is a critical requirement | [Apple integration](./07-calendar-reminders-focus/apple-integration.md) |
| Limits | No implementation, scaffolding, fork, deployment, paid service or merge without approval | [Plan](./PLAN.md) |

## Update of 30 December 2026

The founder asked for a build plan and for the backend to begin. The [build plan](../plan/README.md) follows the recommendations below and lists what is still unanswered. The founder then confirmed PostgreSQL, asked for one milestone that holds the backend and the web app, and said to carry on with the proposed TypeScript and with the personal side first. Question 2, the technical reviewer, remains open. The proof stage has not started, and must still pass before the web app saves anything offline.

The founder also chose the name Zodrac Circle for the company feed, turquoise for the personal side, and orange for Circle.

## Needed before any code

### 1. Is the technology stack approved?

**Recommended:** TypeScript throughout, with PostgreSQL on the server, React on the web, and React Native with Expo on phones. Go for the server is a very close second, and becomes the better choice if an experienced Go developer leads. See the [comparison](./11-architecture/technology-stack.md).

### 2. Who reviews the core?

**Recommended:** name one experienced developer who reviews every change to sync, access rules, encryption and migrations. Founder supervision of AI-written code needs this skill beside it. Without such a person, choose a smaller scope or extend Memos.

### 3. Is the proof stage approved?

**Recommended:** yes, as the first step involving code. It is estimated at one to two person-months, and its code is thrown away. It answers whether offline sync, source links and iPhone behavior work as planned. **Nothing has been started.**

## Needed before version 1

### 4. Is a native iPhone app approved for version 1?

**Recommended:** yes. Apple Reminders cannot be reached any other way, and alarms through silent mode need a native app. It requires a paid Apple developer membership, which has not been started.

### 5. May the project run a small push relay?

**Recommended:** yes, forwarding encrypted IDs only, optional for each owner. Without it, self-hosted servers cannot send native push notifications through one shared app.

### 6. How will ten years of upkeep be paid for?

**Recommended:** decide before the public release. Options are donations, sponsorship, paid support, or an optional hosted service. A hosted service brings legal duties for sensitive data.

## Can wait

- When Arabic is released. Recommended: version 1, with right-to-left layout considered from the start.
- Trademark search for the name. Recommended before spending on branding.
- The legal owner named in the license.
- Terms for outside contributors. Recommended before accepting the first one.
