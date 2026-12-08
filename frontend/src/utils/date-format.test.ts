import { describe, expect, it } from "vitest";
import i18n from "@/i18n";
import { formatActivityTime, formatDate, formatDateTime, formatDueLong, formatDueShort, formatRelative } from "./date-format";

const tVi = i18n.getFixedT("vi");
const tEn = i18n.getFixedT("en");
// Local time, so the tests do not depend on the machine time zone.
const NOW = new Date(2026, 11, 10, 15, 0);
const ago = (ms: number) => new Date(NOW.getTime() - ms);
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

describe("formatDateTime (BR-34)", () => {
  it("formats Vietnamese and English", () => {
    const date = new Date(2026, 11, 10, 17, 0);
    expect(formatDateTime(date, "vi")).toBe("10/12/2026 17:00");
    expect(formatDateTime(date, "en")).toBe("Dec 10, 2026 5:00 PM");
  });

  it("pads Vietnamese and keeps English morning hours short", () => {
    const date = new Date(2026, 2, 5, 9, 30);
    expect(formatDateTime(date, "vi")).toBe("05/03/2026 09:30");
    expect(formatDateTime(date, "en")).toBe("Mar 5, 2026 9:30 AM");
  });
});

describe("formatDate", () => {
  it("formats the date only", () => {
    const date = new Date(2026, 11, 10, 17, 0);
    expect(formatDate(date, "vi")).toBe("10/12/2026");
    expect(formatDate(date, "en")).toBe("Dec 10, 2026");
  });
});

describe("formatDueShort", () => {
  it("shows today with the time", () => {
    const date = new Date(2026, 11, 10, 17, 0);
    expect(formatDueShort(date, "vi", tVi, NOW)).toBe("Hôm nay 17:00");
    expect(formatDueShort(date, "en", tEn, NOW)).toBe("Today 5:00 PM");
  });

  it("shows day and month in the same year", () => {
    const date = new Date(2026, 9, 24, 17, 0);
    expect(formatDueShort(date, "vi", tVi, NOW)).toBe("24 Th10");
    expect(formatDueShort(date, "en", tEn, NOW)).toBe("Oct 24");
  });

  it("adds the year when the year differs", () => {
    const date = new Date(2027, 9, 24, 17, 0);
    expect(formatDueShort(date, "vi", tVi, NOW)).toBe("24 Th10, 2027");
    expect(formatDueShort(date, "en", tEn, NOW)).toBe("Oct 24, 2027");
  });

  it("is not today once midnight has passed", () => {
    const now = new Date(2026, 11, 11, 0, 5);
    const date = new Date(2026, 11, 10, 23, 30);
    expect(formatDueShort(date, "vi", tVi, now)).toBe("10 Th12");
    expect(formatDueShort(date, "en", tEn, now)).toBe("Dec 10");
  });
});

describe("formatDueLong and formatActivityTime (MH-08)", () => {
  it("formats the due date field", () => {
    const date = new Date(2026, 9, 24, 17, 0);
    expect(formatDueLong(date, "vi", tVi)).toBe("24/10/2026 lúc 17:00");
    expect(formatDueLong(date, "en", tEn)).toBe("Oct 24, 2026 at 5:00 PM");
  });

  it("formats an activity line", () => {
    const date = new Date(2026, 9, 24, 9, 30);
    expect(formatActivityTime(date, "vi", tVi)).toBe("24 Th10, 2026 lúc 09:30");
    expect(formatActivityTime(date, "en", tEn)).toBe("Oct 24, 2026 at 9:30 AM");
  });
});

describe("formatRelative (MH-03)", () => {
  it.each([
    ["59 seconds", ago(59 * SECOND), "Vừa xong", "Just now"],
    ["a future time (clock skew)", new Date(NOW.getTime() + MINUTE), "Vừa xong", "Just now"],
    ["1 minute", ago(MINUTE), "1p trước", "1m ago"],
    ["10 minutes", ago(10 * MINUTE), "10p trước", "10m ago"],
    ["59 minutes", ago(59 * MINUTE), "59p trước", "59m ago"],
    ["3 hours", ago(3 * HOUR), "3 giờ trước", "3h ago"],
    ["23 hours (yesterday's date)", ago(23 * HOUR), "23 giờ trước", "23h ago"],
    ["yesterday, more than 24 hours", new Date(2026, 11, 9, 10, 0), "Hôm qua", "Yesterday"],
    ["3 days", new Date(2026, 11, 7, 10, 0), "3 ngày trước", "3 days ago"],
    ["exactly 7 days", new Date(2026, 11, 3, 15, 0), "7 ngày trước", "7 days ago"],
    ["8 days", new Date(2026, 11, 2, 15, 0), "02/12/2026", "Dec 2, 2026"],
  ])("%s", (_, date, vi, en) => {
    expect(formatRelative(date, "vi", tVi, NOW)).toBe(vi);
    expect(formatRelative(date, "en", tEn, NOW)).toBe(en);
  });
});
