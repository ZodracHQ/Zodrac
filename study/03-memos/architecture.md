# Memos Architecture and Data Model

## Stack

| Layer | Technology |
| --- | --- |
| Server | Go 1.27, Connect RPC, gRPC-Gateway, Protocol Buffers |
| Web | React 19, TypeScript 7, Vite 8, Tailwind CSS 4, React Query |
| Storage | SQLite, MySQL, PostgreSQL; MariaDB through the MySQL driver |
| AI providers | OpenAI, Gemini, Anthropic, DeepSeek, OpenRouter, Ollama and compatible endpoints |
| Size | About 71,000 lines of Go without tests or generated code; about 73,000 lines in the web source |

Imports are layered and enforced by lint rules: `cmd` to `server` to `core` to `store` to `provider`, `markdown` and `filter`, then `internal`. This is a clean codebase to learn from.

## Data model

The [Memos SQLite schema](https://github.com/usememos/memos/blob/d45e355dfd0b7c292b8e25dfdbf005816b562613/store/migration/sqlite/LATEST.sql) has 14 tables: settings, users, user settings, spaces, space members, memos, memo relations, attachments, identity providers, inbox, reactions, shares, user identities and memo embeddings.

```mermaid
erDiagram
    USER ||--o{ MEMO : writes
    SPACE ||--o{ MEMO : contains
    USER ||--o{ SPACE_MEMBER : joins
    SPACE ||--o{ SPACE_MEMBER : has
    MEMO ||--o{ ATTACHMENT : carries
    MEMO ||--o{ MEMO_RELATION : references
    MEMO ||--o| MEMO_EMBEDDING : "indexed by"
    USER ||--o{ INBOX : receives
```

A memo holds Markdown text, a visibility, a pinned flag and a JSON payload. The payload stores tags, a location and properties computed from the text, including `has_task_list` and `has_incomplete_tasks`.

**A task in Memos is a checkbox inside text.** It has no identity, due date, status, owner, estimate, recurrence or reminder. This one fact drives most of the gap analysis.

The `inbox` table stores notifications for comments, mentions and space invitations. It is not a capture inbox.

## Extension points

| Point | What it allows | Limit |
| --- | --- | --- |
| REST, Connect and gRPC API | Full memo, user, space and attachment access | Broken often; see below |
| MCP server at `/mcp` | 18 memo-centered tools with a personal access token | Tools only, and access is the token owner's full access |
| Webhooks | Signed events for memo created, updated, deleted and commented | No task or time events |
| Filters | CEL expressions over memo fields | Cannot filter by due date, because there is none |
| Plugins | None in upstream | One fork added its own |

## API stability

The API is versioned by release, and breaking changes are frequent:

- [Memos 26.10.0](https://usememos.com/changelog/26-10-0) moved REST paths from `/api/v1/` to `/api/`, renamed procedures, removed member export and removed the built-in Tasks view.
- The unreleased section of the [Memos API changelog](https://github.com/usememos/memos/blob/d45e355dfd0b7c292b8e25dfdbf005816b562613/proto/api/CHANGELOG.md) removes the comment endpoints and their two MCP tools, and changes how AI settings behave.
- The [Memos migration baseline](https://github.com/usememos/memos/blob/d45e355dfd0b7c292b8e25dfdbf005816b562613/store/migration/README.md) requires old installations to pass through specific versions before upgrading.

An external service built on this API should expect regular maintenance.

## Offline model

The [Memos offline design](https://github.com/usememos/memos/blob/d45e355dfd0b7c292b8e25dfdbf005816b562613/docs/design/offline-mode.md) adds a reading copy and an outbox for new memos and comments. It rules out a sync protocol, conflict resolution and offline editing for now. Zodrac needs to complete and reschedule tasks offline, which goes beyond this design.

## Collaboration model

Spaces group members and memos. The [Memos multi-spaces design](https://github.com/usememos/memos/blob/d45e355dfd0b7c292b8e25dfdbf005816b562613/docs/design/multi-spaces.md) states that a Space is not a tenant, and excludes collaborative editing, guests and per-space settings. This suits families and small groups. It does not give an enterprise tenant isolation.
