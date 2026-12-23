import { describe, it, expect } from "vitest";
  import { dayIndex, getDailyPuzzle } from "./daily.test";
  import { puzzles } from "./puzzles";

  describe("daily", () => {
    it("day 0 is the first puzzle", () => {
      expect(getDailyPuzzle(new Date(2026, 10, 20))).toBe(puzzles[0]);
    });
    it("same day, different hours → same puzzle", () => {
      expect(dayIndex(new Date(2026, 10, 21, 0, 1))).toBe(dayIndex(new Date(2026, 10, 21,
  23, 59)));
    });
    it("wraps around after the last puzzle", () => {
      expect(getDailyPuzzle(new Date(2026, 10, 20 + puzzles.length))).toBe(puzzles[0]);
    });
  });