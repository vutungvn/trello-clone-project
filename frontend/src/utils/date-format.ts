import { differenceInCalendarDays, differenceInHours, differenceInMinutes, differenceInSeconds, format, isSameDay, isSameYear } from "date-fns";
import type { TFunction } from "i18next";
import type { Language } from "@/i18n/languages";

// Patterns follow BR-34 and the Stitch screens. Vietnamese months are written "Th10"
// (date-fns `vi` gives "thg 10"), so Vietnamese patterns are built by hand.

function time(date: Date, lng: Language) {
  return format(date, lng === "vi" ? "HH:mm" : "h:mm a");
}

function viDayMonth(date: Date) {
  return `${date.getDate()} Th${date.getMonth() + 1}`;
}

// BR-34: 10/12/2026 17:00 · Dec 10, 2026 5:00 PM
export function formatDateTime(date: Date, lng: Language) {
  return format(date, lng === "vi" ? "dd/MM/yyyy HH:mm" : "MMM d, yyyy h:mm a");
}

// MH-05 "Lưu trữ ngày ...": 10/12/2026 · Dec 10, 2026
export function formatDate(date: Date, lng: Language) {
  return format(date, lng === "vi" ? "dd/MM/yyyy" : "MMM d, yyyy");
}

// Card due badge (MH-06): Hôm nay 17:00 · 24 Th10 · 24 Th10, 2027
export function formatDueShort(date: Date, lng: Language, t: TFunction, now = new Date()) {
  if (isSameDay(date, now)) return `${t("time.today")} ${time(date, lng)}`;
  const sameYear = isSameYear(date, now);
  if (lng === "vi") return sameYear ? viDayMonth(date) : `${viDayMonth(date)}, ${date.getFullYear()}`;
  return format(date, sameYear ? "MMM d" : "MMM d, yyyy");
}

// Due date field (MH-08): 24/10/2026 lúc 17:00 · Oct 24, 2026 at 5:00 PM
export function formatDueLong(date: Date, lng: Language, t: TFunction) {
  return `${formatDate(date, lng)} ${t("time.at")} ${time(date, lng)}`;
}

// Activity line (MH-08): 24 Th10, 2026 lúc 09:30 · Oct 24, 2026 at 9:30 AM
export function formatActivityTime(date: Date, lng: Language, t: TFunction) {
  const day = lng === "vi" ? `${viDayMonth(date)}, ${date.getFullYear()}` : format(date, "MMM d, yyyy");
  return `${day} ${t("time.at")} ${time(date, lng)}`;
}

// "Updated ..." on board tiles (MH-03). Older than 7 days falls back to the date.
export function formatRelative(date: Date, lng: Language, t: TFunction, now = new Date()) {
  if (differenceInSeconds(now, date) < 60) return t("time.justNow");
  const minutes = differenceInMinutes(now, date);
  if (minutes < 60) return t("time.minutesAgo", { count: minutes });
  const hours = differenceInHours(now, date);
  if (hours < 24) return t("time.hoursAgo", { count: hours });
  const days = differenceInCalendarDays(now, date);
  if (days === 1) return t("time.yesterday");
  if (days <= 7) return t("time.daysAgo", { count: days });
  return formatDate(date, lng);
}
