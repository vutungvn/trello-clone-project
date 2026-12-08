// Language names are never translated: each one is written in its own language.
export const LANGUAGES = [
  { code: "vi", name: "Tiếng Việt" },
  { code: "en", name: "English" },
] as const;

export type Language = (typeof LANGUAGES)[number]["code"];

export const LOCALE_STORAGE_KEY = "taskboard:v1:locale";

// GD-46: any Vietnamese variant -> vi, everything else -> en.
export function toSupportedLanguage(code: string | undefined): Language {
  return code?.toLowerCase().startsWith("vi") ? "vi" : "en";
}
