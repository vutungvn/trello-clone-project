import { describe, expect, it } from "vitest";
import { getDueStatus } from "./due-status";

const NOW = new Date(2026, 11, 10, 15, 0);
const MINUTE = 60 * 1000;
const at = (ms: number) => new Date(NOW.getTime() + ms);

describe("getDueStatus (GD-29)", () => {
  it.each([
    ["no due date", null, false, null],
    ["complete even when overdue", at(-60 * MINUTE), true, "complete"],
    ["overdue by 1 minute", at(-MINUTE), false, "overdue"],
    ["due right now", NOW, false, "dueSoon"],
    ["exactly 24 hours left", at(24 * 60 * MINUTE), false, "dueSoon"],
    ["24 hours and 1 minute left", at(24 * 60 * MINUTE + MINUTE), false, "normal"],
  ] as const)("%s", (_, dueAt, isComplete, expected) => {
    expect(getDueStatus(dueAt, isComplete, NOW)).toBe(expected);
  });
});
