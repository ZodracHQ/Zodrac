import { describe, expect, it } from "vitest";
import { addDays, type Candidate, chooseReturning, dayIn, isTimeZone, restUntil, reviewDay } from "../src/index.ts";

describe("days", () => {
  it("follows the person's time zone", () => {
    const at = new Date("2026-12-30T22:30:00Z");
    expect(dayIn("UTC", at)).toBe("2026-12-30");
    expect(dayIn("Africa/Cairo", at)).toBe("2026-12-31");
    expect(dayIn("America/New_York", at)).toBe("2026-12-30");
  });

  it("adds days over months, years and clock changes", () => {
    expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2026-04-23", 7)).toBe("2026-04-30");
  });

  it("knows real time zones", () => {
    expect(isTimeZone("Africa/Cairo")).toBe(true);
    expect(isTimeZone("Africa/Nowhere")).toBe(false);
    expect(isTimeZone("+02:00")).toBe(false);
  });
});

describe("review day", () => {
  it("is the earliest date, or the fallback", () => {
    expect(reviewDay({ doOn: "2027-01-05", dueOn: "2027-01-03" }, "2027-01-01")).toBe("2027-01-03");
    expect(reviewDay({ doOn: null, dueOn: null }, "2027-01-01")).toBe("2027-01-01");
  });

  it("rests longer each time, up to 60 days", () => {
    const rests = [0, 1, 2, 3, 4, 5, 99].map((times) => restUntil("2027-01-01", times, null));
    expect(rests).toEqual(["2027-01-04", "2027-01-08", "2027-01-15", "2027-01-31", "2027-03-02", "2027-03-02", "2027-03-02"]);
  });

  it("never rests past a deadline", () => {
    expect(restUntil("2027-01-01", 4, "2027-01-10")).toBe("2027-01-10");
  });
});

describe("choosing what returns", () => {
  const task = (id: string, extra: Partial<Candidate> = {}): Candidate => ({
    id,
    reviewOn: "2027-01-01",
    lastShownOn: null,
    importance: 0,
    ...extra,
  });

  it("respects the slot and the review day", () => {
    const tasks = [task("a"), task("b"), task("c"), task("d"), task("later", { reviewOn: "2027-01-02" })];
    expect(chooseReturning(tasks, "2027-01-01", 3).map((t) => t.id)).toEqual(["a", "b", "c"]);
  });

  it("lets importance settle equal waits only", () => {
    const tasks = [task("new", { importance: 3 }), task("old", { reviewOn: "2026-12-01" }), task("z", { importance: 1 })];
    expect(chooseReturning(tasks, "2027-01-01", 3).map((t) => t.id)).toEqual(["old", "new", "z"]);
  });

  it("shows every ignored task in turn, even while important work keeps arriving", () => {
    const tasks = Array.from({ length: 30 }, (_, i) => task(`old-${i}`));
    const seen = new Set<string>();
    let today = "2027-01-01";
    for (let day = 0; day < 10; day++) {
      for (const chosen of chooseReturning(tasks, today, 3)) {
        seen.add(chosen.id);
        chosen.lastShownOn = today;
      }
      today = addDays(today, 1);
      tasks.push(task(`new-${day}`, { importance: 3, reviewOn: today }));
    }
    expect([...seen].filter((id) => id.startsWith("old-"))).toHaveLength(30);
  });
});
