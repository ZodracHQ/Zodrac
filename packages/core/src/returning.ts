import { addDays, type Day } from "./dates.ts";

/**
 * The rules behind the founder's promise that a task without a date never
 * disappears. See study/06-capture-tasks-notes/undated-tasks.md.
 *
 * Every live task has a review day. These functions decide what it is and
 * which tasks come back today. They are plain code on purpose: no model and
 * no network may stand between a person and their own tasks.
 */

/** How long a new task without a date may wait before it first returns. */
export const FIRST_REVIEW_DAYS = 3;

/** How long each "not now" rests a task. The last gap repeats. */
export const REST_DAYS = [3, 7, 14, 30, 60] as const;

export const DEFAULT_RETURN_SLOT = 3;
export const MAX_RETURN_SLOT = 7;

export interface TaskDates {
  doOn: Day | null;
  dueOn: Day | null;
}

/** The review day of a live task: its earliest date, or `fallback` without one. */
export function reviewDay(dates: TaskDates, fallback: Day): Day {
  const days = [dates.doOn, dates.dueOn].filter((day) => day !== null).sort();
  return days[0] ?? fallback;
}

/** The day a task returns after its `timesRested`-th earlier rest (0 = never rested). */
export function restUntil(today: Day, timesRested: number, dueOn: Day | null): Day {
  const gap = REST_DAYS[Math.min(timesRested, REST_DAYS.length - 1)]!;
  const day = addDays(today, gap);
  // Resting may not hide a deadline.
  return dueOn !== null && dueOn > today && dueOn < day ? dueOn : day;
}

export interface Candidate {
  id: string;
  reviewOn: Day;
  lastShownOn: Day | null;
  importance: number;
}

/**
 * Picks the tasks that return today.
 *
 * A task waits from its review day, or from the last day it was shown and got
 * no answer. The longest wait goes first, so nothing can be starved by newer
 * or more important work. Among equal waits, a task not yet shown goes before
 * one that was, and then importance decides.
 */
export function chooseReturning<T extends Candidate>(candidates: T[], today: Day, slot: number): T[] {
  const waitingSince = (task: T) =>
    task.lastShownOn !== null && task.lastShownOn > task.reviewOn ? task.lastShownOn : task.reviewOn;
  return candidates
    .filter((task) => task.reviewOn <= today)
    .sort(
      (a, b) =>
        compare(waitingSince(a), waitingSince(b)) ||
        compare(a.lastShownOn ?? "", b.lastShownOn ?? "") ||
        b.importance - a.importance ||
        compare(a.id, b.id),
    )
    .slice(0, slot);
}

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}
