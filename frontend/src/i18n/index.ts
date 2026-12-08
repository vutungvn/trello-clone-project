import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { LANGUAGES, LOCALE_STORAGE_KEY, toSupportedLanguage, type Language } from "./languages";
import { en } from "./locales/en";
import { vi } from "./locales/vi";

function syncHtmlLang(lng: string) {
  if (typeof document !== "undefined") document.documentElement.lang = lng;
}

i18n.on("languageChanged", syncHtmlLang);

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { vi: { translation: vi }, en: { translation: en } },
    supportedLngs: LANGUAGES.map((language) => language.code),
    fallbackLng: "en",
    initAsync: false,
    interpolation: { escapeValue: false },
    detection: {
      // ?lng=en only for manual testing in dev.
      order: import.meta.env.DEV ? ["querystring", "localStorage", "navigator"] : ["localStorage", "navigator"],
      lookupQuerystring: "lng",
      lookupLocalStorage: LOCALE_STORAGE_KEY,
      // Only an explicit choice is stored (setLanguage), so a new browser language still applies.
      caches: [],
      convertDetectedLanguage: toSupportedLanguage,
    },
  });

// Explicit user choice. Đ04 will also save it to the account (PATCH /me, BR-33).
export async function setLanguage(lng: Language) {
  await i18n.changeLanguage(lng);
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, lng);
  } catch {
    // Storage blocked (private mode): the choice lasts for this tab only.
  }
}

export function currentLanguage(): Language {
  return toSupportedLanguage(i18n.resolvedLanguage);
}

export default i18n;
