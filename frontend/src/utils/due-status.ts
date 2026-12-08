export type DueStatus = "complete" | "overdue" | "dueSoon" | "normal";

const DUE_SOON_MS = 24 * 60 * 60 * 1000; // GD-29

export function getDueStatus(dueAt: Date | null, isComplete: boolean, now = new Date()): DueStatus | null {
  if (!dueAt) return null;
  if (isComplete) return "complete";
  const remaining = dueAt.getTime() - now.getTime();
  if (remaining < 0) return "overdue";
  if (remaining <= DUE_SOON_MS) return "dueSoon";
  return "normal";
}
