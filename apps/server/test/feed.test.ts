import { afterAll, beforeAll, expect, it } from "vitest";
import { newId, type Running, startApp, type Tester } from "./setup.ts";

let server: Running;
let mona: Tester;
beforeAll(async () => {
  server = await startApp();
  mona = await server.signUp("Mona");
});
afterAll(() => server.stop());

const post = async (text: string, extra = {}) =>
  (await mona.call("POST", `/spaces/${mona.space}/posts`, { id: newId(), text, ...extra })).body;

/** The source of a task: these words in this post. */
const wordsOf = (p: { id: string; text: string; revision: number }, words: string) => {
  const start = p.text.indexOf(words);
  return { post_id: p.id, revision: p.revision, start, end: start + words.length, words };
};

it("makes several tasks from one post, which stays as it was", async () => {
  const p = await post("Send Ahmed the quote. Ask Mona about shipping. #sales");
  const first = await mona.call("POST", `/spaces/${mona.space}/tasks`, { id: newId(), source: wordsOf(p, "Send Ahmed the quote") });
  await mona.call("POST", `/spaces/${mona.space}/tasks`, {
    id: newId(),
    title: "Shipping question",
    source: wordsOf(p, "Ask Mona about shipping"),
  });
  expect(first.status).toBe(201);
  expect(first.body.title).toBe("Send Ahmed the quote");
  await mona.call("PATCH", `/tasks/${first.body.id}`, { status: "done" });

  const { body } = await mona.call("GET", `/posts/${p.id}`);
  expect(body.text).toBe(p.text);
  expect(body.records.map((r: { status: string }) => r.status)).toEqual(["done", "open"]);
});

it("keeps a task's exact words after the post is edited", async () => {
  const p = await post("Call the bank on Sunday");
  const task = (await mona.call("POST", `/spaces/${mona.space}/tasks`, { id: newId(), source: wordsOf(p, "Call the bank") })).body;
  const edited = await mona.call("PATCH", `/posts/${p.id}`, { text: "Never mind", revision: 1 });
  expect(edited.body).toMatchObject({ text: "Never mind", revision: 2 });

  const { sources } = (await mona.call("GET", `/tasks/${task.id}`)).body;
  const { revisions } = (await mona.call("GET", `/posts/${p.id}`)).body;
  const original = revisions[sources[0].revision - 1].text;
  expect(original.slice(sources[0].start, sources[0].end)).toBe("Call the bank");
  expect((await mona.call("PATCH", `/posts/${p.id}`, { text: "Late edit", revision: 1 })).status).toBe(409);
});

it("refuses words that are not in the post, and leaves nothing behind", async () => {
  const p = await post("Buy milk");
  const id = newId();
  const source = { ...wordsOf(p, "Buy milk"), words: "Buy silk" };
  expect((await mona.call("POST", `/spaces/${mona.space}/tasks`, { id, source })).body.error.code).toBe("wrong_words");
  expect((await mona.call("GET", `/tasks/${id}`)).status).toBe(404);
});

it("erases the words everywhere, and keeps the task", async () => {
  const p = await post("Private: the xylophone surprise #secret");
  await mona.call("PATCH", `/posts/${p.id}`, { text: "Private: the xylophone party #secret" });
  const task = (
    await mona.call("POST", `/spaces/${mona.space}/tasks`, {
      id: newId(),
      title: "Plan it",
      source: { ...wordsOf(p, "xylophone surprise"), revision: 1 },
    })
  ).body;
  expect((await mona.call("POST", `/posts/${p.id}/erase`)).status).toBe(200);

  const after = (await mona.call("GET", `/tasks/${task.id}`)).body;
  expect(after.title).toBe("Plan it");
  expect(after.sources[0]).toMatchObject({ words: null });
  expect(after.sources[0].erased_at).not.toBeNull();
  expect((await mona.call("GET", `/spaces/${mona.space}/posts?q=xylophone`)).body.posts).toEqual([]);
  expect(JSON.stringify((await mona.call("GET", "/export")).body)).not.toContain("xylophone");

  const { rows } = await server.pool.query(`
    select table_name from information_schema.tables where table_schema = 'public' and table_type = 'BASE TABLE'`);
  for (const { table_name } of rows) {
    const found = await server.pool.query(`select 1 from "${table_name}" t where t::text ilike '%xylophone%'`);
    expect(found.rowCount, table_name).toBe(0);
  }
});

it("saves a post once when the device sends it twice", async () => {
  const input = { id: newId(), text: "Only once" };
  const [a, b] = await Promise.all([
    mona.call("POST", `/spaces/${mona.space}/posts`, input),
    mona.call("POST", `/spaces/${mona.space}/posts`, input),
  ]);
  expect([a.status, b.status].sort()).toEqual([200, 201]);
  expect((await mona.call("GET", `/spaces/${mona.space}/posts?q=once`)).body.posts).toHaveLength(1);
});

it("finds words and tags in Arabic, hides posts, and shows replies in their thread", async () => {
  const p = await post("اتصل بأحمد عشان عرض السعر #مبيعات");
  await post("تم", { reply_to: p.id });
  const find = async (query: string) =>
    (await mona.call("GET", `/spaces/${mona.space}/posts?${query}`)).body.posts.map((x: { id: string }) => x.id);
  expect(await find(`q=${encodeURIComponent("بأحمد")}`)).toEqual([p.id]);
  expect(await find(`tag=${encodeURIComponent("مبيعات")}`)).toEqual([p.id]);
  expect((await mona.call("GET", `/posts/${p.id}`)).body.replies).toHaveLength(1);
  expect((await mona.call("GET", `/spaces/${mona.space}/tags`)).body).toContainEqual({ tag: "مبيعات", count: 1 });

  await mona.call("PATCH", `/posts/${p.id}`, { hidden: true });
  expect(await find("")).not.toContain(p.id);
  expect(await find("hidden=true")).toEqual([p.id]);
});

it("places posts on the person's own calendar", async () => {
  const sara = await server.signUp("Sara");
  const id = newId();
  await sara.call("POST", `/spaces/${sara.space}/posts`, { id, text: "Late at night" });
  await server.pool.query("update post set created_at = '2026-12-30T22:30:00Z' where id = $1", [id]);
  const found = async (day: string) =>
    (await sara.call("GET", `/spaces/${sara.space}/posts?day=${day}`)).body.posts.length;
  const days = async () => (await sara.call("GET", `/spaces/${sara.space}/days?month=2026-12`)).body;
  expect(await days()).toEqual([{ day: "2026-12-30", count: 1 }]);
  expect((await sara.call("PATCH", "/me/settings", { time_zone: "Africa/Cairo" })).status).toBe(200);
  expect(await days()).toEqual([{ day: "2026-12-31", count: 1 }]);
  expect([await found("2026-12-30"), await found("2026-12-31")]).toEqual([0, 1]);
  expect((await sara.call("PATCH", "/me/settings", { time_zone: "+02:00" })).status).toBe(400);
});

it("previews the last two replies in the feed", async () => {
  const p = await post("Three answers");
  for (const text of ["one", "two", "three"]) await post(text, { reply_to: p.id });
  const feed = (await mona.call("GET", `/spaces/${mona.space}/posts`)).body.posts;
  const found = feed.find((x: { id: string }) => x.id === p.id);
  expect(found.reply_count).toBe(3);
  expect(found.latest_replies.map((r: { text: string }) => r.text)).toEqual(["two", "three"]);
});

it("pages through the whole feed once and reaches an end", async () => {
  const omar = await server.signUp("Omar");
  const ids: string[] = [];
  for (let i = 0; i < 120; i++) {
    const id = newId();
    ids.unshift(id);
    await omar.call("POST", `/spaces/${omar.space}/posts`, { id, text: `Post ${i}` });
  }
  // Give many posts the same time, the hard case for paging.
  await server.pool.query("update post set created_at = '2026-01-01' where space_id = $1 and id = any($2)", [omar.space, ids.slice(0, 70)]);
  const seen: string[] = [];
  let next: string | null = null;
  do {
    const { body }: { body: { posts: { id: string }[]; next: string | null } } = await omar.call(
      "GET",
      `/spaces/${omar.space}/posts${next ? `?after=${next}` : ""}`,
    );
    seen.push(...body.posts.map((p) => p.id));
    next = body.next;
  } while (next);
  expect(seen).toHaveLength(120);
  expect(new Set(seen)).toEqual(new Set(ids));
});
