import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { toSupportedLanguage } from "@/i18n/languages";
import { formatActivityTime, formatDate, formatDateTime, formatDueLong, formatDueShort, formatRelative } from "@/utils/date-format";

// Date formatters bound to the current UI language.
export function useDateFormat() {
  const { t, i18n } = useTranslation();
  const lng = toSupportedLanguage(i18n.resolvedLanguage);

  return useMemo(
    () => ({
      formatDateTime: (date: Date) => formatDateTime(date, lng),
      formatDate: (date: Date) => formatDate(date, lng),
      formatDueShort: (date: Date, now?: Date) => formatDueShort(date, lng, t, now),
      formatDueLong: (date: Date) => formatDueLong(date, lng, t),
      formatActivityTime: (date: Date) => formatActivityTime(date, lng, t),
      formatRelative: (date: Date, now?: Date) => formatRelative(date, lng, t, now),
    }),
    [lng, t],
  );
}
