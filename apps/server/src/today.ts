import { chooseReturning, type Day, daysBetween, dayIn } from "@zodrac/core";
import type { Person } from "./access.ts";
import { inSpace } from "./changes.ts";
import type { Db } from "./db.ts";
import { today } from "./settings.ts";
import type { Task } from "./tasks.ts";

type Reason = "due_passed" | "due_today" | "planned_today" | "planned_earlier" | "check_in" | "came_back";

/** Why a task that has reached its review day is on today's page. */
function reasonFor(task: Task, day: Day): Reason {
  if (task.due_on !== null && task.due_on <= day) return task.due_on < day ? "due_passed" : "due_today";
  if (task.status === "waiting") return "check_in";
  // Missing a "do on" day is not being late, and is never called that.
  if (task.do_on !== null && task.do_on <= day) return task.do_on < day ? "planned_earlier" : "planned_today";
  return "came_back";
}

/**
 * The person's own day: what they promised, a few tasks that came back, and
 * one thing to do now. Every task that has reached its review day is either
 * listed or counted here.
 */
export async function readToday(db: Db, person: Person) {
  const spaceId = person.personalSpace;
  return inSpace(db, spaceId, async (tx) => {
    const day = await today(tx, person);
    const { return_slot, time_zone } = await tx
      .selectFrom("person_setting")
      .selectAll()
      .where("user_id", "=", person.id)
      .executeTakeFirstOrThrow();
    const ready = (
      await tx
        .selectFrom("task")
        .selectAll()
        .where("space_id", "=", spaceId)
        .where("review_on", "<=", day)
        .orderBy("review_on")
        .orderBy("id")
        .execute()
    ).map((task) => ({ task, reason: reasonFor(task, day) }));

    const commitments = ready
      .filter((item) => item.reason !== "came_back")
      .sort((a, b) => urgency(a.reason) - urgency(b.reason) || b.task.importance - a.task.importance);
    const cameBack = ready.filter((item) => item.reason === "came_back").map((item) => item.task);

    // The choice is made once a day, so the page does not change on reload.
    const chosen = await tx
      .selectFrom("returned_task")
      .select("task_id")
      .where("space_id", "=", spaceId)
      .where("day", "=", day)
      .orderBy("place")
      .execute();
    const chosenIds = chosen.map((row) => row.task_id);
    const added = chooseReturning(
      cameBack
        .filter((task) => !chosenIds.includes(task.id))
        .map((task) => ({
          id: task.id,
          reviewOn: task.review_on!,
          lastShownOn: task.last_shown_on,
          importance: task.importance,
        })),
      day,
      Math.max(0, return_slot - chosenIds.length),
    ).map((candidate) => candidate.id);
    if (added.length > 0) {
      await tx
        .insertInto("returned_task")
        .values(added.map((task_id, i) => ({ space_id: spaceId, day, task_id, place: chosenIds.length + i })))
        .execute();
      await tx.updateTable("task").set({ last_shown_on: day }).where("id", "in", added).execute();
    }

    const returning = [...chosenIds, ...added]
      .map((id) => cameBack.find((task) => task.id === id))
      .filter((task) => task !== undefined)
      .map((task) => ({ task, reason: "came_back" as const }));

    const undated = await tx
      .selectFrom("task as t")
      .innerJoin("record as r", "r.id", "t.id")
      .select((eb) => [eb.fn.countAll<number>().as("count"), eb.fn.min("r.created_at").as("oldest")])
      .where("t.space_id", "=", spaceId)
      .where("t.status", "in", ["open", "resting"])
      .where("t.do_on", "is", null)
      .where("t.due_on", "is", null)
      .executeTakeFirstOrThrow();

    return {
      day,
      now: commitments[0] ?? returning[0] ?? null,
      commitments,
      returning,
      // Said plainly, so that nothing waits without the person knowing.
      waiting_turn: cameBack.length - returning.length,
      undated: {
        count: undated.count,
        oldest_days: undated.oldest ? daysBetween(dayIn(time_zone, undated.oldest as Date), day) : null,
      },
    };
  });
}

function urgency(reason: Reason): number {
  return ["due_passed", "due_today", "check_in", "planned_today", "planned_earlier"].indexOf(reason);
}
