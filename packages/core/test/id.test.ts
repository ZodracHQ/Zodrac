import { expect, it } from "vitest";
import { newId } from "../src/index.ts";

it("makes version 7 IDs that sort by time", () => {
  const ids = [1_000, 1_798_000_000_000, 1_798_000_000_001].map((time) => newId(time));
  for (const id of ids) expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  expect(ids.toSorted()).toEqual(ids);
  expect(Number.parseInt(newId(1_798_000_000_000).replaceAll("-", "").slice(0, 12), 16)).toBe(1_798_000_000_000);
});
