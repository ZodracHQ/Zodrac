import { addDays, dayIn } from "@zodrac/core";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import { newId, type Running, startApp, type Tester } from "./setup.ts";

let server: Running;
let mona: Tester;
const today = dayIn("UTC", new Date());
let people = 0;

beforeAll(async () => {
  server = await startApp();
});
beforeEach(async () => {
  mona = await server.signUp(`Mona${people++}`);
});
afterAll(() => server.stop());

const add = async (title: string, extra = {}) =>
  (await mona.call("POST", `/spaces/${mona.space}/tasks`, { id: newId(), title, ...extra })).body;
/** Moves a task back in time, as if days had passed. */
const wait = (id: string, days: number) =>
  server.pool.query("update task set review_on = review_on - $2::int where id = $1", [id, days]);
const titles = (items: { task: { title: string } }[]) => items.map((item) => item.task.title);

it("gives every live task a review day, whatever happens to it", async () => {
  const task = await add("Fix the garage door");
  expect(task).toMatchObject({ do_on: null, due_on: null, review_on: addDays(today, 3) });
  const steps: [object, object][] = [
    [{ do_on: "2027-05-01" }, { review_on: "2027-05-01" }],
    [{ due_on: "2027-04-01" }, { review_on: "2027-04-01" }],
    [{ do_on: null, due_on: null }, { review_on: addDays(today, 3) }],
    [{ status: "waiting", check_in_on: "2027-03-03" }, { status: "waiting", review_on: "2027-03-03" }],
    [{ title: "Fix the door" }, { status: "waiting", review_on: "2027-03-03" }],
    [{ status: "done" }, { status: "done", review_on: null }],
    [{ status: "open" }, { status: "open", review_on: addDays(today, 3), closed_at: null }],
  ];
  for (const [edit, expected] of steps) {
    expect((await mona.call("PATCH", `/tasks/${task.id}`, edit)).body.task).toMatchObject(expected);
  }
  expect((await mona.call("PATCH", `/tasks/${(await add("x")).id}`, { status: "waiting" })).body.error.code).toBe("no_check_in");
});

it("lets the database refuse a live task without a review day", async () => {
  const task = await add("Never lost");
  await expect(server.pool.query("update task set review_on = null where id = $1", [task.id])).rejects.toThrow(
    "task_never_disappears",
  );
});

it("brings back three undated tasks a day, and says how many still wait", async () => {
  for (let i = 0; i < 5; i++) await wait((await add(`Task ${i}`)).id, 10 - i);
  await add("Not yet");
  const first = (await mona.call("GET", "/today")).body;
  expect(titles(first.returning)).toEqual(["Task 0", "Task 1", "Task 2"]);
  expect(first).toMatchObject({ waiting_turn: 2, undated: { count: 6, oldest_days: 0 } });
  expect(first.now.task.title).toBe("Task 0");

  // The same choice on reload, and no extra task after one is answered.
  await mona.call("POST", `/tasks/${first.returning[0].task.id}/answer`, { answer: "not_now" });
  expect(titles((await mona.call("GET", "/today")).body.returning)).toEqual(["Task 1", "Task 2"]);

  await mona.call("PATCH", "/me/settings", { return_slot: 5 });
  expect(titles((await mona.call("GET", "/today")).body.returning)).toEqual(["Task 1", "Task 2", "Task 3", "Task 4"]);
});

it("handles each answer", async () => {
  const [a, b, c] = [await add("A"), await add("B"), await add("C")];
  for (const task of [a, b, c]) await wait(task.id, 3);
  const answer = async (id: string, value: string) =>
    (await mona.call("POST", `/tasks/${id}/answer`, { answer: value })).body.task;
  expect(await answer(a.id, "today")).toMatchObject({ status: "open", do_on: today, review_on: today });
  expect(await answer(b.id, "not_now")).toMatchObject({ status: "resting", review_on: addDays(today, 3) });
  expect(await answer(b.id, "not_now")).toMatchObject({ status: "resting", review_on: addDays(today, 7) });
  expect(await answer(c.id, "let_go")).toMatchObject({ status: "let_go", review_on: null });
  const page = (await mona.call("GET", "/today")).body;
  expect(page.commitments).toMatchObject([{ reason: "planned_today", task: { title: "A" } }]);
  expect(page.returning).toEqual([]);
});

it("puts promises first and gives each its reason", async () => {
  await add("Planned before", { do_on: addDays(today, -2) });
  await add("Planned today", { do_on: today });
  await add("Late", { due_on: addDays(today, -1) });
  await add("Due", { due_on: today, do_on: addDays(today, -1) });
  await add("Tomorrow", { do_on: addDays(today, 1) });
  const waiting = await add("Reply from Ahmed");
  await mona.call("PATCH", `/tasks/${waiting.id}`, { status: "waiting", check_in_on: today });
  const { commitments, now } = (await mona.call("GET", "/today")).body;
  expect(commitments.map((c: { reason: string }) => c.reason)).toEqual([
    "due_passed",
    "due_today",
    "check_in",
    "planned_today",
    "planned_earlier",
  ]);
  expect(now.task.title).toBe("Late");
});

it("lists or counts every task, in exactly one state", async () => {
  const statuses = ["done", "let_go", "open"];
  for (const status of statuses) await mona.call("PATCH", `/tasks/${(await add(status)).id}`, { status, details: "x" });
  const rested = await add("resting");
  await mona.call("POST", `/tasks/${rested.id}/answer`, { answer: "not_now" });
  const { counts, tasks } = (await mona.call("GET", `/spaces/${mona.space}/tasks`)).body;
  expect(counts).toEqual({ open: 1, waiting: 0, resting: 1, done: 1, let_go: 1 });
  expect(tasks).toHaveLength(2);
});

it("undoes a change, redoes it, and refuses once the task has moved on", async () => {
  const task = await add("Water the plants");
  const undo = (change: number) => mona.call("POST", `/spaces/${mona.space}/changes/${change}/undo`);
  const letGo = (await mona.call("POST", `/tasks/${task.id}/answer`, { answer: "let_go" })).body;
  const undone = (await undo(letGo.change)).body;
  expect(undone.task).toMatchObject({ status: "open", review_on: task.review_on, closed_at: null });
  const redone = (await undo(undone.change)).body;
  expect(redone.task.status).toBe("let_go");
  expect(redone.task.closed_at).toBe(letGo.task.closed_at);
  expect((await undo(letGo.change)).status).toBe(409);
  expect((await mona.call("PATCH", `/tasks/${task.id}`, { title: "Old", version: 1 })).status).toBe(409);
});

it("numbers changes without gaps when many arrive together", async () => {
  await Promise.all(Array.from({ length: 25 }, (_, i) => add(`Task ${i}`)));
  const { changes } = (await mona.call("GET", "/export")).body;
  expect(changes.map((c: { number: number }) => c.number)).toEqual(Array.from({ length: 25 }, (_, i) => i + 1));
});

it("refuses input it cannot keep, with a clear answer", async () => {
  const send = async (body: object) => (await mona.call("POST", `/spaces/${mona.space}/tasks`, body)).status;
  expect(await send({ id: newId() })).toBe(400);
  expect(await send({ id: newId(), title: "   " })).toBe(400);
  expect(await send({ id: "1", title: "a" })).toBe(400);
  expect(await send({ id: newId(), title: "a", due_on: "2027-02-30" })).toBe(400);
  expect(await send({ id: newId(), title: "a", due_on: "0000-01-01" })).toBe(400);
  expect(await send({ id: newId(), title: "a", dueOn: "2027-02-20" })).toBe(400);
  expect(await send({ id: newId(), title: "a\u0000" })).toBe(400);
  expect(await send({ id: newId(), title: "a", parent_id: newId() })).toBe(404);
});
