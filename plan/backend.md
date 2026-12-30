# Backend and Web App

One server program and one PostgreSQL database. The server also hands out the web app, so there is one address for everything.

| Folder | Holds |
| --- | --- |
| [`packages/core`](../packages/core) | Rules shared by the server and every app |
| [`apps/server`](../apps/server) | API, access rules, database |
| [`apps/web`](../apps/web) | The pages, in React |
| [`e2e`](../e2e) | The main path, tested in a real browser |

## Rules the code must keep

1. **A live task always has a review day.** The database refuses anything else, so no bug can make a task disappear.
2. **A post is never turned into a task.** The task is a separate record that points at the exact words.
3. **Everything belongs to one space.** Links cannot cross spaces, and the database enforces it.
4. **Access is decided in one file**, `access.ts`. Someone outside a space gets the same answer as for something that does not exist.
5. **Every change is logged and numbered** in one order for each space. The log never holds the text of a post.
6. **The device makes the IDs.** Sending the same thing twice saves it once.

## Data

```mermaid
erDiagram
    SPACE ||--o{ MEMBERSHIP : has
    SPACE ||--o{ POST : holds
    SPACE ||--o{ RECORD : holds
    SPACE ||--o{ CHANGE : logs
    POST ||--|{ POST_REVISION : "keeps versions"
    POST ||--o{ POST : "has replies"
    RECORD ||--|| TASK : "is a"
    RECORD ||--o{ SOURCE_LINK : "came from"
    SOURCE_LINK }o--|| POST_REVISION : "exact words"
    TASK ||--o{ TASK : "has subtasks"
    TASK ||--o{ RETURNED_TASK : "came back on"
```

The full definition, with comments, is in [`0002_core.sql`](../apps/server/migrations/0002_core.sql).

## How a task comes back

- A new undated task returns after 3 days. "Not now" rests it for 3, 7, 14, 30, and then 60 days.
- A task with a date returns on its earliest date. Resting never goes past a deadline.
- Each day, up to three undated tasks return. The longest wait goes first, so no task can be pushed back forever by newer or more important ones.
- The page says how many tasks are still waiting for their turn.
- Missing a "do on" day is called "planned earlier", never "late".

The return page covers the personal space only. How undated tasks return in a team is part of step 5.

## API

Everything under `/v1` needs a signed-in person. A signed-in person can read the full description at `/v1/openapi.json`.

| Request | Does |
| --- | --- |
| `POST /auth/sign-up/email`, `/auth/sign-in/email`, `/auth/sign-out` | Account and session |
| `GET /v1/me`, `PATCH /v1/me/settings` | Person, spaces, time zone, tasks returned per day |
| `GET /v1/today` | Promises, returning tasks, and one thing now |
| `GET`, `POST /v1/spaces/:space/posts` | Feed, search (`q`), `tag`, `day`, hidden posts; new post or reply |
| `GET /v1/spaces/:space/tags` | Tags with counts |
| `GET /v1/spaces/:space/days` | Posts per day in a month |
| `GET /about` | Whether an account can be made |
| `GET`, `PATCH /v1/posts/:id` | Post with replies, versions and tasks; edit or hide |
| `POST /v1/posts/:id/erase` | Remove the words for good |
| `GET`, `POST /v1/spaces/:space/tasks` | Tasks with a count for every state; new task, from a post or not |
| `GET`, `PATCH /v1/tasks/:id` | Task with its sources and subtasks; edit |
| `POST /v1/tasks/:id/answer` | Answer a returning task: `today`, `not_now` or `let_go` |
| `POST /v1/spaces/:space/changes/:number/undo` | Undo a change to a task |
| `GET /v1/export` | Everything in the personal space, as JSON |

## Run it

To install it for use, follow the [server guide](./server.md). For development it needs Node.js 22.18 or later, pnpm and Docker.

```sh
pnpm install
docker run -d --name zodrac-db -p 127.0.0.1:5432:5432 \
  -e POSTGRES_USER=zodrac -e POSTGRES_PASSWORD=dev postgres:18

export DATABASE_URL=postgres://zodrac:dev@127.0.0.1:5432/zodrac
export ZODRAC_SECRET=only-for-development-0123456789abcdef

# The server, then the web app in a second terminal, at http://localhost:5173
ZODRAC_URL=http://localhost:5173 pnpm dev
pnpm --filter @zodrac/web dev
```

To check a change:

```sh
pnpm typecheck
pnpm test                       # makes its own databases, and removes them
pnpm build && pnpm test:browser # needs an empty database in DATABASE_URL
```

The browser test needs Chromium once: `pnpm exec playwright install chromium`.

## Known limits of 0.1

- Saving needs a connection. Unsaved words stay in the capture box on that device.

- One layer checks access. PostgreSQL row rules come in step 2 as a second one.
- No email is sent, so a forgotten password cannot be reset yet, and email addresses are not confirmed.
- Arabic search finds whole words as written. It does not yet match a word with and without "ال", or different forms of the same letter.
- Erased words stay in daily copies made earlier, which are removed after 14 days.
- Shared spaces work in the data and access rules, but there is no way yet to create one or invite people.

## Measured

On the development machine, with 50,000 posts and 10,000 tasks waiting to return: the feed took about 10 ms, search 10 to 60 ms, and Today about 50 ms. The study's target for search is 300 ms. A small server will be slower.
