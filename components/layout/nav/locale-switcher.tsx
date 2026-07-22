"use client";

import { Button } from "@/components/ui/button";
import { getDir } from "@/lib/i18n";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from "@/lib/constants";
import { useAppSettingsStore } from "@/lib/stores/app-settings-store";
import { cn } from "@/lib/utils";
import { Globe2 } from "lucide-react";
import { useEffect } from "react";
import { navbarActionButtonClassName } from "./navbar-action-button";

const LOCALE_COOKIE_NAME = "locale";

const isLocale = (value: string | undefined): value is Locale =>
  Boolean(value && SUPPORTED_LOCALES.includes(value as Locale));

const readLocaleFromCookie = (): Locale | undefined => {
  if (typeof document === "undefined") {
    return undefined;
  }

  const cookieValue = document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${LOCALE_COOKIE_NAME}=`));

  if (!cookieValue) {
    return undefined;
  }

  const [, value] = cookieValue.split("=");
  return isLocale(value) ? value : undefined;
};

const setLocaleCookie = (locale: Locale) => {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${LOCALE_COOKIE_NAME}=${locale};path=/;max-age=31536000;sameSite=lax`;
};

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useAppSettingsStore((state) => state.locale);
  const setLocale = useAppSettingsStore((state) => state.setLocale);

  useEffect(() => {
    const cookieLocale = readLocaleFromCookie();
    if (cookieLocale && cookieLocale !== locale) {
      setLocale(cookieLocale);
    }
  }, [locale, setLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = getDir(locale);
  }, [locale]);

  const handleToggle = () => {
    const nextLocale: Locale = locale === "ar" ? "en" : "ar";
    setLocale(nextLocale);
    setLocaleCookie(nextLocale);
    document.documentElement.lang = nextLocale;
    document.documentElement.dir = getDir(nextLocale);
    window.location.reload();
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        navbarActionButtonClassName,
        className,
        "hidden md:inline-flex",
      )}
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      onClick={handleToggle}
    >
      <span className="flex items-center gap-1 text-[11px] font-semibold tracking-[0.18em] text-white/90">
        <Globe2 className="size-4" strokeWidth={1.75} />
        <span>{locale === "ar" ? "EN" : "AR"}</span>
      </span>
    </Button>
  );
}
