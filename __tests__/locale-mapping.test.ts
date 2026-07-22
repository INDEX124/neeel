import { describe, expect, it } from "vitest";
import { getTmdbLanguageCode } from "@/lib/i18n";

describe("getTmdbLanguageCode", () => {
  it("maps Arabic locale to Arabic TMDB language", () => {
    expect(getTmdbLanguageCode("ar")).toBe("ar-SA");
  });

  it("maps English locale to English TMDB language", () => {
    expect(getTmdbLanguageCode("en")).toBe("en-US");
  });
});
