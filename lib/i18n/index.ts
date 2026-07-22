import { DEFAULT_LOCALE, type Locale } from "@/lib/constants";
import { ar } from "./locales/ar";
import { en } from "./locales/en";

const translations: Record<Locale, typeof ar> = {
  ar,
  en: en as typeof ar,
};

let currentLocale: Locale = DEFAULT_LOCALE;

const resolveDocumentLocale = (): Locale => {
  if (typeof document === "undefined") {
    return currentLocale;
  }

  const htmlLang = document.documentElement.lang;
  return htmlLang === "en" ? "en" : "ar";
};

export function getLocaleFromCookie(cookieHeader?: string | null): Locale {
  if (!cookieHeader) {
    return currentLocale;
  }

  const cookie = cookieHeader
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith("locale="));

  if (!cookie) {
    return currentLocale;
  }

  const [, rawValue] = cookie.split("=");
  return rawValue === "en" ? "en" : "ar";
}

export function setCurrentLocale(locale: Locale) {
  currentLocale = locale;
}

export function getCurrentLocale(): Locale {
  return resolveDocumentLocale();
}

export function getTmdbLanguageCode(locale: Locale = getCurrentLocale()): string {
  return locale === "en" ? "en-US" : "ar-SA";
}

type DeepKeys<T> = T extends Record<string, unknown>
  ? { [K in keyof T]: K extends string ? `${K}${"" | `.${DeepKeys<T[K]> & string}`}` : never }[keyof T]
  : "";

type FlattenKeys = DeepKeys<typeof ar> extends infer R
  ? R extends string ? R : string
  : string;

export function t(
  key: FlattenKeys,
  locale: Locale = getCurrentLocale(),
): string {
  const keys = key.split(".");
  const safeLocale = locale in translations ? locale : DEFAULT_LOCALE;
  let value: unknown = translations[safeLocale] ?? translations[DEFAULT_LOCALE];
  for (const k of keys) {
    if (value && typeof value === "object" && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      console.warn(`[i18n] Missing translation key: ${key} for locale: ${locale}`);
      return key;
    }
  }
  if (typeof value === "string") return value;
  console.warn(`[i18n] Translation key ${key} is not a string`);
  return key;
}

export function getDir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}
