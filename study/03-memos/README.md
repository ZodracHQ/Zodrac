# Memos Deep Dive

Memos was read at commit `d45e355` (2026-12-26), after release candidate 26.12.0-rc.1. File paths below refer to that commit.

## Conclusion

Memos is a healthy, well-engineered, MIT-licensed note timeline. It is not a task system, and its maintainers have designed it around short notes on purpose. Building Zodrac inside it would mean adding almost every core Zodrac entity to a codebase that changes quickly and does not plan for them. **Memos is a good companion and import source, and a weak foundation for tasks.** Since the feed became mandatory, its timeline makes it the closest existing match on that point; see the [decision matrix](../05-build-approaches/decision-matrix.md).

- [Architecture and data model](./architecture.md)
- [Gap analysis against Zodrac](./gap-analysis.md)
- [Forks, activity and license](./forks-and-license.md)

## What Memos is today

[Memos source at d45e355](https://github.com/usememos/memos/tree/d45e355dfd0b7c292b8e25dfdbf005816b562613) describes itself as a self-hosted note-taking app with a personal timeline. It is a single Go binary with a React interface, and it runs on SQLite, MySQL or PostgreSQL.

It has moved a long way in 2026, so older reviews are unreliable:

| Capability | State | Source |
| --- | --- | --- |
| Spaces: shared timelines with members and roles | Released | [Memos multi-spaces design](https://github.com/usememos/memos/blob/d45e355dfd0b7c292b8e25dfdbf005816b562613/docs/design/multi-spaces.md) |
| Built-in MCP server with 18 tools | Released since v0.27.0 | [Memos MCP docs](https://usememos.com/docs/integrations/mcp) |
| AI tag suggestions and audio transcription | Released | [Memos 26.11.3](https://usememos.com/changelog/26-11-3) |
| Offline reading and queued new memos | Release candidate | [Memos 26.12.0-rc.1](https://usememos.com/changelog/26-12-0-rc-1) |
| Search by meaning | Release candidate, off by default | [Memos semantic search design](https://github.com/usememos/memos/blob/d45e355dfd0b7c292b8e25dfdbf005816b562613/docs/design/memo-semantic-search.md) |
| Calendar page listing memos per day | Released | [Memos 26.11.3](https://usememos.com/changelog/26-11-3) |

The calendar page shows when memos were written. It is not a schedule and does not sync with calendars.
