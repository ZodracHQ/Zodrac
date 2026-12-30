# Build Plan

How Zodrac gets built, from the first backend code to a company feed. This plan turns the [study](../study/) into work that can be done in order.

**Started 30 December 2026, when the founder asked for the plan and for the backend to begin.** Step 1 is written and waiting for review. Nothing is deployed.

| Page | What it holds |
| --- | --- |
| [Work items](./work-items.md) | Every step as a list to tick off, each with a test that decides whether it is finished |
| [Backend](./backend.md) | How the backend works, its rules, its API, and how to run it |
| [Server](./server.md) | What the server needs, and how Zodrac would be installed on it |

## What we are building

One application with two sides, with the names and colors the founder chose:

- **Me** (turquoise): a personal feed that looks and feels like Memos, with tasks made from posts. A task without a date always comes back.
- **Zodrac Circle** (orange): the feed of a company or group, with threads, team tasks, and automations through MCP.

Both sides run on the same backend. Me is a space with one person. A Circle is a space with members. The backend has known both since its first migration, so adding Circle does not mean rebuilding Me.

## Order of work

```mermaid
flowchart LR
    B1[1. Core backend] --> B2[2. Complete personal backend]
    B2 --> W[4. Web app: Me]
    S[3. Offline proof] --> W
    W --> U[5. Daily use]
    U --> M[6. MCP and AI]
    M --> C[7. Zodrac Circle]
    C --> A[8. Automations]
    U --> P[9. iPhone app]
```

| Step | Result | Finished when |
| --- | --- | --- |
| **1. Core backend** | Accounts, feed, tasks from posts, returning tasks, undo, export | Reviewed and merged |
| **2. Complete personal backend** | Files, notes, focus and resume, reminders, backups | A restore into an empty server gives the same data |
| **3. Offline proof** | A small throwaway test of two devices editing offline | No lost change in 10,000 random runs |
| **4. Web app: Me** | The turquoise pages, on phone and computer | Capture works offline, and every page in the design exists |
| **5. Daily use** | The founder uses it every day for four weeks | Used on 20 of 28 days with no lost data |
| **6. MCP and AI** | Claude and other assistants can read, capture and suggest | An assistant can never change more than its token allows |
| **7. Zodrac Circle** | Company feed, threads, team tasks | No private item can be reached by another member |
| **8. Automations** | "When this happens, do that", through MCP | Every automatic change shows its cause and can be undone |
| **9. iPhone app** | Share sheet, dependable alarms, Apple Reminders | Alarms arrive on a real phone in a two-week test |

Steps end when their test passes, not on a date. The study's effort estimates are in the [roadmap](../study/13-roadmap/).

## Choices made so that work could begin

The founder has not decided these. Each follows the study's recommendation and can still be changed.

| Choice | Used for now | Cost of changing it later |
| --- | --- | --- |
| Language and database | TypeScript and PostgreSQL | Low until step 2. High after the web app exists |
| First version | Me first, Circle afterwards | Low. Step 7 can move before step 6 |
| Sign-in | The better-auth library | Low. Only one file knows about it |
| New undated task | First returns after three days | None. One number |

### One difference from the study

The study puts the offline proof before any lasting code. The founder asked to start the backend now, so step 1 is lasting code. It holds only the parts that the proof cannot overturn: the data, the rules and the access checks. It already has what either sync method needs: IDs made on the device, and changes numbered in one order. **The proof must still pass before the web app saves anything offline.**

## Open questions for the founder

1. **Is TypeScript with PostgreSQL approved?** Recommended: yes.
2. **Does Circle come first, or after personal use?** Recommended: after, so that the idea is proven before it grows.
3. **Should the Circle feed look like Memos, or closer to Facebook?** This is needed only before step 7.
4. **Who is the experienced developer who reviews access rules, sync and migrations?** Tests cover these, but they do not replace a person. This is needed before anyone else's data is stored.

## Limits that still hold

No merge, deployment, paid service or fork without the founder's approval.
