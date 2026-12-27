# A New Core for Zodrac

A design study, not an approved plan. It asks what Zodrac would look like if it were designed for its own needs and expected to last ten years.

## The shape

**One modular application, one PostgreSQL database, and a copy on each device.** Posts, records and the links between them form the center.

```mermaid
flowchart TB
    subgraph Devices
        WEB[Web app]
        MOB[iPhone and Android app]
        LOC[(Local database and change queue)]
        WEB --- LOC
        MOB --- LOC
    end
    subgraph "One server program"
        SYNC[Sync and API]
        POL[Access rules]
        FEED[Feed]
        REC[Records]
        ATT[Attention]
        TIME[Time and calendar]
        KNOW[Search and memory]
        AIG[AI gateway]
        EXT[Extensions]
        JOB[Background jobs]
    end
    PG[(PostgreSQL)]
    FILES[(Files)]
    LOC <--> SYNC --> POL
    POL --> FEED & REC & KNOW
    FEED --> REC
    ATT --> REC
    TIME --> REC
    AIG --> KNOW
    EXT --> POL
    JOB --> ATT & TIME & AIG
    REC --> PG
    FEED --> PG
    FEED --> FILES
```

## How it answers each need

| Need | Design choice | Learned from |
| --- | --- | --- |
| Feed | Posts with versions, linked to records ([data model](../16-feed/#data-model)) | Memos |
| ADHD-friendly productivity | The attention module owns the return slot, resume card and replan. It uses plain rules that can be tested | [Study requirements](../20-adhd-and-high-workload/recommended-product-principles.md) |
| Many tasks | Indexed review dates and states; long lists load in parts; target of 100,000 records per person | Vikunja, tududi |
| Personal knowledge | Notes, links, word search and search by meaning in one database | Memos |
| AI-native workflows | AI reads through the access rules, and writes only suggestions. Every suggestion stores its source | [AI rules](../12-ai-and-mcp/) |
| MCP | A small tool set over the same access rules; separate permission to capture only | Vikunja, tududi |
| Offline first | IDs made on the device; changes sent as small operations; fields merged one by one | Super Productivity |
| Native mobile | One shared app for iPhone and Android, with share sheet, widgets, voice and local reminders | Super Productivity |
| Organizations | Every row belongs to a space; the server checks access on every read | Vikunja, Huly |
| Extensions | Start with webhooks, API and MCP. Add sandboxed plugins once the inside is stable | Super Productivity, Huly |
| Ten years of self-hosting | Two containers, open formats, tested upgrades and restore | Memos |

## Choices to settle later

These are starting positions to test, not selections. The full comparison is in the [technology stack](../11-architecture/technology-stack.md).

| Question | Leaning | Why | Main alternative |
| --- | --- | --- | --- |
| Language | TypeScript for server, web and mobile | One language, shared rules on device and server | Go server: smaller and simpler to run |
| Database | PostgreSQL only | Search, JSON, vectors and jobs in one place | SQLite, for the simplest personal setup |
| Mobile | React Native with Expo | Native widgets and share sheet from shared code | Capacitor around the web app |
| Sync | Test an existing Apache-2.0 engine against a small one of our own | Sync is the hardest part to get right | Everything original |
| Text in notes | Plain Markdown, with a CRDT only for shared long documents | Portable for ten years | CRDT everywhere |
| Encryption | In transit, and for backups and secrets | Server-side AI, search and reminders need to read content | End-to-end for a private vault later |

"Offline first" and "end-to-end encrypted" pull against team feeds, server reminders and AI. The first is a requirement. The second cannot be promised for the whole product.

## Built to last ten years

- **Open data.** A complete export with a published format, tested in every release.
- **Few moving parts.** Each new service needs a written reason.
- **Replaceable edges.** AI providers, calendars, sync and mobile sit behind Zodrac's own interfaces.
- **Decisions on record.** A short note for each major choice, as Super Productivity does.
- **Slow core, faster edges.** The post, record and link model changes rarely and always with migrations.
- **More than one maintainer.** All the task projects reviewed depend heavily on one person. This is a people problem that architecture cannot solve.

## Where a new core would most likely fail

| Risk | Early warning | Response |
| --- | --- | --- |
| Endless building before anyone uses it | No outside user after the first slice | One narrow slice first: post, task, return, resume |
| Sync loses data | A random conflict test fails | Prove sync alone, before screens |
| Common features take longer than expected | Recurrence, time zones and permissions slip | Use proven libraries; limit options |
| Mobile doubles the work | Fixes made twice | Share rules; keep mobile to capture, Now and feed |
| AI-written code nobody understands | Changes merged without review | A named person reviews every core change |
| Money or motivation runs out | Releases stop | Usable export and simple hosting from the start |

## A proof that could be run first, if approved

The three least certain parts can be tested without building the product: two devices editing offline and merging correctly; a post becoming three records with exact source links; and extraction quality on sample posts in English and Arabic. Together these would show whether the "good" or "poor" case in the [decision matrix](./decision-matrix.md) is more realistic. **This needs the founder's approval, because it is implementation work.**
