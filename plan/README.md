# Build Plan

How Zodrac gets built, from the first backend code to a company feed. This plan turns the [study](../study/) into work that can be done in order.

**Started 30 December 2026.** The founder asked for one milestone that holds the backend and the web app together, so that a single install starts the whole application on PostgreSQL.

## The milestone: Zodrac 0.1

**[Zodrac 0.1: install and use](https://github.com/ZodracHQ/Zodrac/milestone/1)** is written, tested and waiting for review. Nothing is deployed.

| In 0.1 | After 0.1 |
| --- | --- |
| Accounts, on a server that closes sign-up after its owner | Zodrac Circle for companies and groups |
| The turquoise Me pages: timeline, post, today, tasks, archive, settings | Files, map, saved views, reactions and a full-page calendar |
| Tasks made from the words of a post, and undated tasks that come back | AI, MCP and automations |
| English and Arabic, on a computer and a phone browser | Saving while offline |
| One command that starts the web app, the backend and PostgreSQL | The iPhone and Android app |
| A copy of the database every day | Encrypted backups, password reset by email |

It is the smallest version that one person can install and use every day.

| Page | What it holds |
| --- | --- |
| [Work items](./work-items.md) | Every step as a list to tick off, each with a test that decides whether it is finished |
| [Backend and web app](./backend.md) | How they work, their rules, the API, and how to run them |
| [Server](./server.md) | What the server needs, and how Zodrac would be installed on it |

## What we are building

One application with two sides, with the names and colors the founder chose:

- **Me** (turquoise): a personal feed that looks and feels like Memos, with tasks made from posts. A task without a date always comes back.
- **Zodrac Circle** (orange): the feed of a company or group, with threads, team tasks, and automations through MCP.

Both sides run on the same backend. Me is a space with one person. A Circle is a space with members. The backend has known both since its first migration, so adding Circle does not mean rebuilding Me.

## Order of work

```mermaid
flowchart LR
    V[0.1: backend and web app] --> U[Daily use]
    U --> B[Complete personal side]
    B --> M[MCP and AI]
    S[Offline proof] --> O[Offline saving]
    M --> C[Zodrac Circle]
    C --> A[Automations]
    O --> P[iPhone app]
```

| Step | Result | Finished when |
| --- | --- | --- |
| **0.1** | Install once, and use the personal side | Reviewed and merged |
| **1. Daily use** | The founder uses it every day for four weeks | Used on 20 of 28 days with no lost data |
| **2. Complete personal side** | Files, notes, focus and resume, reminders | Every page in the design exists |
| **3. Offline proof** | A small throwaway test of two devices editing offline | No lost change in 10,000 random runs |
| **4. MCP and AI** | Claude and other assistants can read, capture and suggest | An assistant can never change more than its token allows |
| **5. Zodrac Circle** | Company feed, threads, team tasks | No private item can be reached by another member |
| **6. Automations** | "When this happens, do that", through MCP | Every automatic change shows its cause and can be undone |
| **7. iPhone app** | Share sheet, dependable alarms, Apple Reminders | Alarms arrive on a real phone in a two-week test |

Steps end when their test passes, not on a date. The study's effort estimates are in the [roadmap](../study/13-roadmap/).

## Choices

| Choice | State |
| --- | --- |
| PostgreSQL | Confirmed by the founder on 30 December 2026 |
| One milestone for the backend and the web app | Asked for by the founder on 30 December 2026 |
| TypeScript, and Me before Circle | Put to the founder on 30 December 2026, who said to carry on |
| better-auth for sign-in | Follows the study. Only one file knows about it |
| Plain CSS and native controls in the web app | Differs from the study, which suggested Tailwind and React Aria. It means fewer parts to keep up to date |
| A new undated task first returns after three days | A starting guess. One number |

### One difference from the study

The study puts an offline proof before any lasting code. The founder asked to build now, so 0.1 is lasting code. It already has what either sync method needs: IDs made on the device, and changes numbered in one order. **0.1 needs a connection to save.** Unsaved words in the capture box stay on the device, but real offline saving waits for the proof.

## Open questions for the founder

1. **Who is the experienced developer who reviews access rules and migrations?** Tests cover these, but they do not replace a person. This is needed before anyone else's data is stored.
2. **Should the Circle feed look like Memos, or closer to Facebook?** This is needed only before step 5.

## Limits that still hold

No merge, deployment, paid service or fork without the founder's approval.
