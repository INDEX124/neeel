import { MovieDb } from "moviedb-promise";

export const isBrowser = typeof window !== "undefined";

export const requiredEnvVars = [
  "TMDB_API_KEY",
];
export const LOGGER_TITLE = "[Index]";

export const SITE_URL = "https://github.com/MMUU6699";
export const UMAMI_URL = process.env.UMAMI_URL || "";
export const UMAMI_WEBSITE_ID = process.env.UMAMI_WEBSITE_ID || "";
export const UMAMI_CLOUD_WEBSITE_ID = process.env.UMAMI_CLOUD_WEBSITE_ID || "";
export const SITE_NAME = "Index";
export const DEFAULT_DESCRIPTION =
  "Index is an open-source, no-cost, and ad-free movie and TV stream aggregator.";
export const SITE_TAGLINE = "شاهد الأفلام والمسلسلات";
export const SITE_HERO_BANNER_PATH = "/movie-banner.webp";
export const SITE_OG_HEADLINE = "ابحث عن أي فيلم أو مسلسل";
/** AnimeOnsen (and ani.pm) serve MPEG-DASH; Shaka handles MPD more reliably than Vidstack+dashjs. */
export const USE_SHAKA_DASH = true;
export const MAGIC_LINK_RESEND_FROM =
  process.env.NODE_ENV === "production"
    ? "Index <login@index.app>"
    : process.env.RESEND_FROM_EMAIL || "Index <delivered@resend.dev>";
export const MAGIC_LINK_RESEND_SUBJECT = "Here's your magic link to sign in";
export const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export const LARGE_SERIES_GRAPH_NODE_THRESHOLD = 75;

export const TV_DETAIL_LG_MEDIA_QUERY = "(min-width: 1024px)";

export const TMDB_WATCH_REGION = "US" as const;

export const DEFAULT_LOCALE = "ar";
export const SUPPORTED_LOCALES = ["ar", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

let TMDB_API_KEY: string | undefined;
if (!isBrowser) {
  TMDB_API_KEY = process.env.TMDB_API_KEY;
  if (!TMDB_API_KEY) {
    console.warn(
      "⚠️ TMDB_API_KEY is missing - TMDb features will not work. Add it to .env.local",
    );
  }
} else {
  TMDB_API_KEY = undefined;
}
export { TMDB_API_KEY };
export const movieDb =
  !isBrowser && TMDB_API_KEY
    ? new MovieDb(TMDB_API_KEY)
    : (null as unknown as MovieDb);
