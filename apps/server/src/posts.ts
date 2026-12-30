import { isStorable, tagsIn } from "@zodrac/core";
import { sql } from "kysely";
import type { Static } from "typebox";
import type { Person } from "./access.ts";
import { inSpace, recordChange } from "./changes.ts";
import type { Db, Tx } from "./db.ts";
import { notFound, Problem } from "./problem.ts";
import { timeZone } from "./settings.ts";
import type { FeedQuery, NewPost, PostEdit } from "./schemas.ts";

const PAGE = 50;

function basePosts(db: Db | Tx) {
  return db
    .selectFrom("post as p")
    .innerJoin("post_revision as r", (j) => j.onRef("r.post_id", "=", "p.id").onRef("r.number", "=", "p.revision"))
    .innerJoin("user as u", "u.id", "p.author_id")
    .select([
      "p.id",
      "p.space_id",
      "p.author_id",
      "u.name as author_name",
      "p.reply_to",
      "r.body as text",
      "p.revision",
      "p.tags",
      "p.created_at",
      sql<Date | null>`case when p.revision > 1 then r.created_at end`.as("edited_at"),
      "p.hidden_at",
      "p.erased_at",
      sql<number>`(select count(*) from post c where c.reply_to = p.id and c.erased_at is null and c.hidden_at is null)`.as("reply_count"),
    ]);
}

type PostRow = Awaited<ReturnType<ReturnType<typeof basePosts>["execute"]>>[number];

/** Adds the records made from each post, with their present state. */
async function withRecords(db: Db | Tx, posts: PostRow[]) {
  if (posts.length === 0) return [];
  const links = await db
    .selectFrom("source_link as l")
    .innerJoin("task as t", "t.id", "l.record_id")
    .select([
      "l.post_id",
      "l.record_id as id",
      sql<"task">`'task'`.as("kind"),
      "t.title",
      "t.status",
      "l.revision",
      "l.start_at as start",
      "l.end_at as end",
    ])
    .where("l.post_id", "in", posts.map((p) => p.id))
    .orderBy("l.post_id")
    .orderBy("l.start_at")
    .orderBy("l.id")
    .execute();
  return posts.map((post) => ({
    ...post,
    records: links.filter((l) => l.post_id === post.id).map(({ post_id: _, ...record }) => record),
  }));
}

export async function readPost(db: Db | Tx, person: Person, id: string) {
  const [post] = await withRecords(
    db,
    await basePosts(db).where("p.id", "=", id).where("p.space_id", "in", person.spaceIds).execute(),
  );
  if (!post) throw notFound();
  return post;
}

export async function readPostWithContext(db: Db, person: Person, id: string) {
  const post = await readPost(db, person, id);
  const replies = await basePosts(db)
    .where("p.reply_to", "=", id)
    .where("p.erased_at", "is", null)
    .where("p.hidden_at", "is", null)
    .orderBy("p.created_at").orderBy("p.id").execute();
  const revisions = await db
    .selectFrom("post_revision")
    .select(["number", "body as text", "created_at"])
    .where("post_id", "=", id)
    .orderBy("number")
    .execute();
  return { ...post, replies: await withRecords(db, replies), revisions };
}

/** Newest first, in pages, with an end. No ranking. */
export async function readFeed(db: Db, person: Person, spaceId: string, query: Static<typeof FeedQuery>) {
  person.mayRead(spaceId);
  let posts = basePosts(db)
    .where("p.space_id", "=", spaceId)
    .where("p.erased_at", "is", null)
    .where("p.hidden_at", query.hidden ? "is not" : "is", null);
  if (query.q !== undefined) {
    if (!isStorable(query.q)) throw new Problem(400, "bad_text", "The search contains characters that cannot be used.");
    posts = posts.where(sql<boolean>`r.words @@ websearch_to_tsquery('simple', ${query.q})`);
  }
  if (query.tag !== undefined) {
    const tag = query.tag.normalize("NFC").toLowerCase();
    if (!isStorable(tag)) throw new Problem(400, "bad_text", "The tag contains characters that cannot be used.");
    posts = posts.where(sql<boolean>`p.tags @> array[${tag}]::text[]`);
  }
  if (query.day !== undefined) {
    const zone = await timeZone(db, person);
    posts = posts.where(
      sql<boolean>`p.created_at >= ${query.day}::timestamp at time zone ${zone}
        and p.created_at < (${query.day}::timestamp + interval '1 day') at time zone ${zone}`,
    );
  }
  // Replies appear under their post, except where they were looked for.
  if (query.q === undefined && query.tag === undefined && !query.hidden) posts = posts.where("p.reply_to", "is", null);
  if (query.after !== undefined) {
    const { at, id } = readCursor(query.after);
    posts = posts.where(sql<boolean>`(p.created_at, p.id) < (${at}::timestamptz, ${id}::uuid)`);
  }
  const rows = await posts.orderBy("p.created_at", "desc").orderBy("p.id", "desc").limit(PAGE + 1).execute();
  const page = rows.slice(0, PAGE);
  const last = page.at(-1);
  return {
    posts: await withLatestReplies(db, await withRecords(db, page)),
    // Null means the person has reached the end.
    next: rows.length > PAGE && last ? writeCursor(last.created_at, last.id) : null,
  };
}

/** Adds the last two replies of each post, oldest first, for a preview. */
async function withLatestReplies<T extends { id: string }>(db: Db, posts: T[]) {
  const { rows } = await sql<{ reply_to: string; id: string; author_name: string; text: string }>`
    select reply_to, id, author_name, text
    from (
      select p.reply_to, p.id, u.name as author_name, r.body as text, p.created_at,
        row_number() over (partition by p.reply_to order by p.created_at desc, p.id desc) as place
      from post p
      join post_revision r on r.post_id = p.id and r.number = p.revision
      join "user" u on u.id = p.author_id
      where p.reply_to = any(${posts.map((p) => p.id)}::uuid[]) and p.erased_at is null and p.hidden_at is null
    ) latest
    where place <= 2
    order by created_at, id
  `.execute(db);
  return posts.map((post) => ({
    ...post,
    latest_replies: rows.filter((r) => r.reply_to === post.id).map(({ reply_to: _, ...reply }) => reply),
  }));
}

/** How many posts were written on each day of a month, on the person's own calendar. */
export async function readDays(db: Db, person: Person, spaceId: string, month: string) {
  person.mayRead(spaceId);
  const zone = await timeZone(db, person);
  const start = `${month}-01`;
  const { rows } = await sql<{ day: string; count: number }>`
    select (created_at at time zone ${zone})::date as day, count(*) as count
    from post
    where space_id = ${spaceId} and reply_to is null and hidden_at is null and erased_at is null
      and created_at >= ${start}::timestamp at time zone ${zone}
      and created_at < (${start}::timestamp + interval '1 month') at time zone ${zone}
    group by 1
    order by 1
  `.execute(db);
  return rows;
}

function writeCursor(at: Date, id: string): string {
  return Buffer.from(`${at.toISOString()} ${id}`).toString("base64url");
}

function readCursor(cursor: string): { at: string; id: string } {
  const match = /^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z) ([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/.exec(
    Buffer.from(cursor, "base64url").toString(),
  );
  if (!match || Number.isNaN(Date.parse(match[1]!))) throw new Problem(400, "bad_cursor", "`after` is not valid.");
  return { at: match[1]!, id: match[2]! };
}

export async function readTags(db: Db, person: Person, spaceId: string) {
  person.mayRead(spaceId);
  const { rows } = await sql<{ tag: string; count: number }>`
    select tag, count(*) as count
    from post, unnest(tags) as tag
    where space_id = ${spaceId} and hidden_at is null
    group by tag
    order by count(*) desc, tag
  `.execute(db);
  return rows;
}

function checkText(text: string): void {
  if (!isStorable(text)) throw new Problem(400, "bad_text", "The text contains characters that cannot be saved.");
}

export async function createPost(db: Db, person: Person, spaceId: string, input: Static<typeof NewPost>) {
  person.mayWrite(spaceId);
  checkText(input.text);
  return inSpace(db, spaceId, async (tx) => {
    if (input.reply_to !== undefined) {
      const parent = await tx
        .selectFrom("post")
        .select(["reply_to", "erased_at"])
        .where("id", "=", input.reply_to)
        .where("space_id", "=", spaceId)
        .executeTakeFirst();
      if (!parent || parent.erased_at) throw notFound();
      if (parent.reply_to) throw new Problem(400, "nested_reply", "Reply to the first post of the thread.");
    }
    const created = await tx
      .insertInto("post")
      .values({
        id: input.id,
        space_id: spaceId,
        author_id: person.id,
        reply_to: input.reply_to ?? null,
        tags: tagsIn(input.text),
        hidden_at: null,
        erased_at: null,
      })
      .onConflict((c) => c.column("id").doNothing())
      .returning("id")
      .executeTakeFirst();
    if (!created) {
      const same = await tx
        .selectFrom("post")
        .select("id")
        .where("id", "=", input.id)
        .where("space_id", "=", spaceId)
        .where("author_id", "=", person.id)
        .executeTakeFirst();
      if (!same) throw new Problem(409, "id_taken", "This ID is already in use. Make a new one.");
      return { created: false, post: await readPost(tx, person, input.id) };
    }
    await tx.insertInto("post_revision").values({ post_id: input.id, number: 1, body: input.text }).execute();
    await recordChange(tx, {
      spaceId,
      actorId: person.id,
      entity: "post",
      entityId: input.id,
      action: "created",
      version: 1,
    });
    return { created: true, post: await readPost(tx, person, input.id) };
  });
}

/** Runs a change to a post by its author. */
async function changeOwnPost(
  db: Db,
  person: Person,
  id: string,
  work: (tx: Tx, post: { space_id: string; revision: number; hidden_at: Date | null }) => Promise<void>,
) {
  const { space_id: spaceId } = await readPost(db, person, id);
  person.mayWrite(spaceId);
  return inSpace(db, spaceId, async (tx) => {
    const post = await tx.selectFrom("post").selectAll().where("id", "=", id).executeTakeFirstOrThrow();
    if (post.author_id !== person.id) throw new Problem(403, "not_author", "Only the author can change a post.");
    if (post.erased_at) throw new Problem(409, "erased", "This post was erased.");
    await work(tx, post);
    return readPost(tx, person, id);
  });
}

/** An edit adds a version. Links made from older versions keep their words. */
export function editPost(db: Db, person: Person, id: string, edit: Static<typeof PostEdit>) {
  if (edit.text !== undefined) checkText(edit.text);
  return changeOwnPost(db, person, id, async (tx, post) => {
    if (edit.revision !== undefined && edit.revision !== post.revision) {
      throw new Problem(409, "changed", "The post has a newer version. Read it again before editing.");
    }
    const log = { spaceId: post.space_id, actorId: person.id, entity: "post", entityId: id } as const;
    if (edit.text !== undefined) {
      const number = post.revision + 1;
      await tx.insertInto("post_revision").values({ post_id: id, number, body: edit.text }).execute();
      await tx.updateTable("post").set({ revision: number, tags: tagsIn(edit.text) }).where("id", "=", id).execute();
      await recordChange(tx, { ...log, action: "edited", version: number });
    }
    if (edit.hidden !== undefined && edit.hidden !== (post.hidden_at !== null)) {
      await tx
        .updateTable("post")
        .set({ hidden_at: edit.hidden ? new Date() : null })
        .where("id", "=", id)
        .execute();
      await recordChange(tx, { ...log, action: edit.hidden ? "hidden" : "shown" });
    }
  });
}

/**
 * Removes the words of a post for good: every version, the search index, and
 * the copies kept by source links. Tasks made from it stay, and say that
 * their source was erased.
 */
export function erasePost(db: Db, person: Person, id: string) {
  return changeOwnPost(db, person, id, async (tx, post) => {
    await tx.updateTable("post_revision").set({ body: null }).where("post_id", "=", id).execute();
    await tx.updateTable("source_link").set({ words: null }).where("post_id", "=", id).execute();
    await tx.updateTable("post").set({ erased_at: new Date(), tags: [] }).where("id", "=", id).execute();
    await recordChange(tx, {
      spaceId: post.space_id,
      actorId: person.id,
      entity: "post",
      entityId: id,
      action: "erased",
    });
  });
}
