import { expect, it } from "vitest";
import { isStorable, tagsIn, wordsAt } from "../src/index.ts";

it("finds tags in English and Arabic, once each", () => {
  expect(tagsIn("Call Mona #Sales #sales (#home) #مبيعات")).toEqual(["sales", "home", "مبيعات"]);
  expect(tagsIn("https://example.com/#part and C# and # alone")).toEqual([]);
});

it("returns the exact words, and refuses unusable positions", () => {
  expect(wordsAt("Send the quote", 9, 14)).toBe("quote");
  expect(wordsAt("اتصل بأحمد بكرة", 5, 10)).toBe("بأحمد");
  expect(wordsAt("short", 2, 9)).toBeNull();
  expect(wordsAt("short", 3, 3)).toBeNull();
  expect(wordsAt("ok 👍", 3, 4)).toBeNull();
});

it("refuses text the database would change", () => {
  expect(isStorable("fine 👍 تمام")).toBe(true);
  expect(isStorable("bad \u0000")).toBe(false);
  expect(isStorable("bad \ud83d")).toBe(false);
});
