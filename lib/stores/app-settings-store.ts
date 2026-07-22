import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from "@/lib/constants";
import { create } from "zustand";
import { persist } from "zustand/middleware";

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
      locale: DEFAULT_LOCALE,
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
    },
  ),
);
