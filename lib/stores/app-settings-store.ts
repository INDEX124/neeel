import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from "@/lib/constants";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const getInitialLocale = (): Locale => {
  if (typeof document === "undefined") {
    return DEFAULT_LOCALE;
  }

  const htmlLocale = document.documentElement.lang;
  return SUPPORTED_LOCALES.includes(htmlLocale as Locale)
    ? (htmlLocale as Locale)
    : DEFAULT_LOCALE;
};

interface AppSettingsState {
  noAdsMode: boolean;
  disableHeroTrailers: boolean;
  locale: Locale;
  setNoAdsMode: (enabled: boolean) => void;
  setDisableHeroTrailers: (enabled: boolean) => void;
  setLocale: (locale: Locale) => void;
}

export const useAppSettingsStore = create<AppSettingsState>()(
  persist(
    (set) => ({
      noAdsMode: false,
      disableHeroTrailers: false,
      locale: getInitialLocale(),
      setNoAdsMode: (enabled) => set({ noAdsMode: enabled }),
      setDisableHeroTrailers: (enabled) =>
        set({ disableHeroTrailers: enabled }),
      setLocale: (locale) => {
        if (SUPPORTED_LOCALES.includes(locale)) {
          set({ locale });
        }
      },
    }),
    {
      name: "app-settings-storage",
      partialize: (state) => ({
        noAdsMode: state.noAdsMode,
        disableHeroTrailers: state.disableHeroTrailers,
      }),
    },
  ),
);
