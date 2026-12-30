import { addDays, dayIn, type Day, FIRST_REVIEW_DAYS, isStorable, restUntil, reviewDay, wordsAt } from "@zodrac/core";
import type { Selectable } from "kysely";
import type { Static } from "typebox";
import type { Person } from "./access.ts";
import { inSpace, recordChange } from "./changes.ts";
import type { Db, Tables, Tx } from "./db.ts";
import { notFound, Problem } from "./problem.ts";
import type { NewTask, TaskAnswer, TaskEdit, TaskQuery } from "./schemas.ts";

const PAGE = 200;

export type Task = Selectable<Tables["task"]>;

/** The fields a person can change. They are what undo puts back. */
const EDITABLE = [
  "title",
  "first_step",
  "details",
  "status",
  "importance",
  "do_on",
  "due_on",
  "review_on",
  "times_rested",
  "closed_at",
] as const;
type Editable = Pick<Task, (typeof EDITABLE)[number]>;

const isClosed = (status: Task["status"]) => status === "done" || status === "let_go";

export async function today(db: Db | Tx, person: Person): Promise<Day> {
  const { time_zone } = await db
    .selectFrom("person_setting")
    .select("time_zone")
    .where("user_id", "=", person.id)
    .executeTakeFirstOrThrow();
  return dayIn(time_zone, new Date());
}

export async function readTask(db: Db | Tx, person: Person, id: string): Promise<Task> {
  const task = await db
    .selectFrom("task")
    .selectAll()
    .where("id", "=", id)
    .where("space_id", "in", person.spaceIds)
    .executeTakeFirst();
  if (!task) throw notFound();
  return task;
}

export async function readTaskWithContext(db: Db, person: Person, id: string) {
  const task = await readTask(db, person, id);
  const subtasks = await db.selectFrom("task").selectAll().where("parent_id", "=", id).orderBy("id").execute();
  const sources = await db
    .selectFrom("source_link as l")
    .innerJoin("post as p", "p.id", "l.post_id")
    .select(["l.post_id", "l.revision", "l.start_at as start", "l.end_at as end", "l.words", "p.erased_at"])
    .where("l.record_id", "=", id)
    .orderBy("l.created_at")
    .execute();
  return { ...task, subtasks, sources };
}

/** A list, with the number of tasks in every state, so that none is out of sight. */
export async function readTasks(db: Db, person: Person, spaceId: string, query: Static<typeof TaskQuery>) {
  person.mayRead(spaceId);
  const status = query.status ?? "live";
  let tasks = db.selectFrom("task").selectAll().where("space_id", "=", spaceId);
  tasks = status === "live" ? tasks.where("review_on", "is not", null) : tasks.where("status", "=", status);
  if (query.after !== undefined) tasks = tasks.where("id", ">", query.after);
  const rows = await tasks.orderBy("id").limit(PAGE + 1).execute();
  const counts = await db
    .selectFrom("task")
    .select((eb) => ["status", eb.fn.countAll<number>().as("count")])
    .where("space_id", "=", spaceId)
    .groupBy("status")
    .execute();
  return {
    tasks: rows.slice(0, PAGE),
    next: rows.length > PAGE ? rows[PAGE - 1]!.id : null,
    counts: { open: 0, waiting: 0, resting: 0, done: 0, let_go: 0, ...Object.fromEntries(counts.map((c) => [c.status, c.count])) },
  };
}

function checkTexts(...texts: (string | null | undefined)[]): void {
  if (texts.some((text) => text != null && !isStorable(text))) {
    throw new Problem(400, "bad_text", "The text contains characters that cannot be saved.");
  }
}

export async function createTask(db: Db, person: Person, spaceId: string, input: Static<typeof NewTask>) {
  person.mayWrite(spaceId);
  checkTexts(input.title, input.first_step, input.details);
  return inSpace(db, spaceId, async (tx) => {
    const created = await tx
      .insertInto("record")
      .values({ id: input.id, space_id: spaceId, kind: "task", created_by: person.id })
      .onConflict((c) => c.column("id").doNothing())
      .returning("id")
      .executeTakeFirst();
    if (!created) {
      const same = await tx
        .selectFrom("record")
        .select("id")
        .where("id", "=", input.id)
        .where("space_id", "=", spaceId)
        .where("kind", "=", "task")
        .where("created_by", "=", person.id)
        .executeTakeFirst();
      if (!same) throw new Problem(409, "id_taken", "This ID is already in use. Make a new one.");
      return { created: false, task: await readTask(tx, person, input.id) };
    }

    if (input.parent_id !== undefined) {
      const parent = await tx
        .selectFrom("task")
        .select("id")
        .where("id", "=", input.parent_id)
        .where("space_id", "=", spaceId)
        .executeTakeFirst();
      if (!parent) throw notFound();
    }
    const words = input.source ? await checkSource(tx, spaceId, input.source) : null;
    const title = input.title ?? words?.replace(/\s+/g, " ").trim();
    if (!title) throw new Problem(400, "no_title", "Give a title, or the words of a post to use as one.");
    if (title.length > 500) throw new Problem(400, "long_title", "Those words are too long for a title. Give a shorter one.");

    const dates = { doOn: input.do_on ?? null, dueOn: input.due_on ?? null };
    const task = await tx
      .insertInto("task")
      .values({
        id: input.id,
        space_id: spaceId,
        parent_id: input.parent_id ?? null,
        title,
        first_step: input.first_step ?? null,
        details: input.details ?? null,
        importance: input.importance ?? 0,
        do_on: dates.doOn,
        due_on: dates.dueOn,
        review_on: reviewDay(dates, addDays(await today(tx, person), FIRST_REVIEW_DAYS)),
        last_shown_on: null,
        closed_at: null,
      })
      .returningAll()
      .executeTakeFirstOrThrow();
    if (input.source) {
      await tx
        .insertInto("source_link")
        .values({
          space_id: spaceId,
          record_id: input.id,
          post_id: input.source.post_id,
          revision: input.source.revision,
          start_at: input.source.start,
          end_at: input.source.end,
          words,
        })
        .execute();
    }
    await recordChange(tx, {
      spaceId,
      actorId: person.id,
      entity: "task",
      entityId: task.id,
      action: "created",
      after: editable(task),
      version: task.version,
    });
    return { created: true, task };
  });
}

/** Returns the exact words the source points at, or refuses. */
async function checkSource(tx: Tx, spaceId: string, source: NonNullable<Static<typeof NewTask>["source"]>) {
  const revision = await tx
    .selectFrom("post_revision as r")
    .innerJoin("post as p", "p.id", "r.post_id")
    .select(["r.body"])
    .where("p.id", "=", source.post_id)
    .where("p.space_id", "=", spaceId)
    .where("r.number", "=", source.revision)
    .executeTakeFirst();
  if (!revision) throw notFound();
  if (revision.body === null) throw new Problem(409, "erased", "This post was erased.");
  const words = wordsAt(revision.body, source.start, source.end);
  if (words === null || words !== source.words) {
    throw new Problem(400, "wrong_words", "The post does not have these words at these positions.");
  }
  return words;
}

function editable(task: Editable): Editable {
  return Object.fromEntries(EDITABLE.map((field) => [field, task[field]])) as unknown as Editable;
}

/** Saves new values for a task and logs what they replaced. */
async function saveTask(tx: Tx, person: Person, task: Task, values: Partial<Editable>, action: string) {
  const saved = await tx
    .updateTable("task")
    .set({ ...values, version: task.version + 1, updated_at: new Date() })
    .where("id", "=", task.id)
    .returningAll()
    .executeTakeFirstOrThrow();
  const change = await recordChange(tx, {
    spaceId: task.space_id,
    actorId: person.id,
    entity: "task",
    entityId: task.id,
    action,
    before: editable(task),
    after: editable(saved),
    version: saved.version,
  });
  // The number is what the caller needs to offer "undo".
  return { task: saved, change };
}

async function changeTask<T>(db: Db, person: Person, id: string, work: (tx: Tx, task: Task) => Promise<T>) {
  const { space_id } = await readTask(db, person, id);
  person.mayWrite(space_id);
  return inSpace(db, space_id, async (tx) => work(tx, await readTask(tx, person, id)));
}

export function editTask(db: Db, person: Person, id: string, edit: Static<typeof TaskEdit>) {
  const { version, status: asked, check_in_on, ...fields } = edit;
  checkTexts(fields.title, fields.first_step, fields.details);
  return changeTask(db, person, id, async (tx, task) => {
    if (version !== undefined && version !== task.version) {
      throw new Problem(409, "changed", "The task has changed. Read it again before editing.");
    }
    const dates = {
      doOn: fields.do_on === undefined ? task.do_on : fields.do_on,
      dueOn: fields.due_on === undefined ? task.due_on : fields.due_on,
    };
    const datesChanged = dates.doOn !== task.do_on || dates.dueOn !== task.due_on;
    // Giving a resting task a date wakes it up.
    const wakes = task.status === "resting" && datesChanged && (dates.doOn ?? dates.dueOn) !== null;
    const status = asked ?? (wakes ? "open" : task.status);
    if (check_in_on !== undefined && status !== "waiting") {
      throw new Problem(400, "not_waiting", "Only a waiting task has a check-in day.");
    }

    let review_on: Day | null;
    if (isClosed(status)) {
      review_on = null;
    } else if (status === "waiting") {
      review_on = check_in_on ?? (task.status === "waiting" ? task.review_on : null);
      if (review_on === null) throw new Problem(400, "no_check_in", "Say when to check in on a waiting task.");
    } else if (status === task.status && !datesChanged) {
      review_on = task.review_on;
    } else {
      review_on = reviewDay(dates, addDays(await today(tx, person), FIRST_REVIEW_DAYS));
    }

    const closed_at = isClosed(status) ? (task.closed_at ?? new Date()) : null;
    const action = status === task.status ? "edited" : status === "open" ? "reopened" : status;
    return saveTask(tx, person, task, { ...fields, status, review_on, closed_at }, action);
  });
}

/** The answers to a task that came back. */
export function answerTask(db: Db, person: Person, id: string, { answer }: Static<typeof TaskAnswer>) {
  return changeTask(db, person, id, async (tx, task) => {
    if (isClosed(task.status)) throw new Problem(409, "closed", "This task is already closed.");
    const day = await today(tx, person);
    if (answer === "let_go") {
      return saveTask(tx, person, task, { status: "let_go", review_on: null, closed_at: new Date() }, "let_go");
    }
    if (answer === "today") {
      const review_on = reviewDay({ doOn: day, dueOn: task.due_on }, day);
      return saveTask(tx, person, task, { status: "open", do_on: day, review_on }, "today");
    }
    return saveTask(
      tx,
      person,
      task,
      {
        status: "resting",
        do_on: null,
        review_on: restUntil(day, task.times_rested, task.due_on),
        times_rested: task.times_rested + 1,
      },
      "not_now",
    );
  });
}

/** Puts back what a change replaced, unless the task has changed since. */
export async function undoChange(db: Db, person: Person, spaceId: string, number: number) {
  person.mayWrite(spaceId);
  return inSpace(db, spaceId, async (tx) => {
    const change = await tx
      .selectFrom("change")
      .selectAll()
      .where("space_id", "=", spaceId)
      .where("number", "=", number)
      .executeTakeFirst();
    if (!change) throw notFound();
    if (change.actor_id !== person.id) throw new Problem(403, "not_yours", "You can only undo your own changes.");
    if (change.entity !== "task" || !change.before) {
      throw new Problem(409, "cannot_undo", "This kind of change cannot be undone here.");
    }
    const task = await readTask(tx, person, change.entity_id);
    if (change.undone || task.version !== change.version) {
      throw new Problem(409, "changed", "The task has changed since then.");
    }
    await tx
      .updateTable("change")
      .set({ undone: true })
      .where("space_id", "=", spaceId)
      .where("number", "=", number)
      .execute();
    return saveTask(tx, person, task, change.before as Editable, "undone");
  });
}
