# Memos Activity, Forks and License

## Project health

| Measure | Value |
| --- | --- |
| Stars, forks, open issues | 65.2k, 5.1k, 30 ([Memos on GitHub](https://github.com/usememos/memos), copy of 2026-12-21) |
| Commits on main since 27 June 2026 | 641 |
| Commits in December 2026, to the 27th | 172, the busiest month of the past year |
| Lines changed since 27 June 2026 | About 383,000 added and 197,000 removed, including generated and translation files |
| Concentration | The four most frequent author names account for 370 of these commits |

Two conclusions follow. The project is very active, which lowers the risk of it being abandoned. The same activity raises the cost of keeping a deep fork in step.

## Forks

GitHub reports about 5,100 forks. Most forks found by search are plain copies. This is a sample, not a census.

| Fork | What it shows |
| --- | --- |
| [9retirement6irk/memos](https://github.com/9retirement6irk/memos) | Adds journaling, moods, a reminder job, Immich and Home Assistant links, themes and zip plugins. Merges upstream almost daily, and keeps the database exactly as stock Memos expects. Last commit seen: 2026-12-24. |
| [k8sautom8/memos](https://github.com/k8sautom8/memos) | Adds Ollama tag generation, a writing assistant and text-to-speech. Last commit seen: 2026-01-12, so it has missed a year of upstream changes. |
| [xiaot623/memos](https://github.com/xiaot623/memos) | A personal fork. The commits seen were upstream's, ending 2026-09-08. |

The first fork is the most useful precedent. It stays current by **not changing the database**. Zodrac cannot follow that rule, because tasks, reminders and projects need new tables. A later search found [Seshat](https://github.com/amrelhusseiny/seshat), a recent single-user fork that does add task and calendar tables. It dropped multi-user support, and no calendar sync was found in its documentation. No fork was found that adds these while keeping several users.

## License

Memos is under the MIT License, copyright 2025 Memos. The separately published packages it depends on, `@usememos/ui`, `@usememos/editor` and `@usememos/canvas`, also declare MIT in the npm registry.

MIT allows forking, modification, commercial use and combination with other code if the copyright and license notice are kept. It does not grant rights to the Memos name or logo, so a fork needs its own name and branding. More in the [license review](../15-licensing/).
