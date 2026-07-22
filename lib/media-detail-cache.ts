import { getCachedAnilistTvShowDetail } from "@/lib/anilist-tv-detail";
import { isAnilistTvRouteId } from "@/lib/anilist-route-id";
import { CACHE_REVALIDATE_SECONDS } from "@/lib/http-cache";
import { getTmdbLanguageCode } from "@/lib/i18n";
import { fetchTVShowDetails } from "@/lib/server/tvshow-api";
import { LogoSchema, type MediaItem } from "@/lib/domain/typings";
import { tmdbFetchInit } from "@/lib/tmdb-cache-policy";
import { cache } from "react";

type ReleaseDatesAppend = {
  release_dates?: {
    results?: Array<{
      iso_3166_1?: string;
      release_dates?: Array<{
        certification?: string;
      }>;
    }>;
  };
};

const pickMovieCertification = (raw: ReleaseDatesAppend): string | null => {
  const usRelease = raw.release_dates?.results?.find(
    (result) => result.iso_3166_1 === "US",
  );
  return (
    usRelease?.release_dates?.find((release) => release.certification)
      ?.certification ?? null
  );
};

const pickArabicLogo = (logos: unknown) => {
  if (!Array.isArray(logos) || logos.length === 0) {
    return undefined;
  }

  const selected =
    logos.find((logo) => {
      return (
        typeof logo === "object" &&
        logo !== null &&
        "iso_639_1" in logo &&
        (logo.iso_639_1 === "ar" || logo.iso_639_1 === null)
      );
    }) ?? logos.find((logo) => {
      return (
        typeof logo === "object" &&
        logo !== null &&
        "iso_639_1" in logo &&
        logo.iso_639_1 === "en"
      );
    }) ?? logos[0];

  const result = LogoSchema.safeParse(selected);
  return result.success ? result.data : undefined;
};

const movieDetailFetchInit = (id: string, append: string) =>
  tmdbFetchInit({
    endpoint: `/movie/${id}`,
    params: { append_to_response: append },
    revalidate: CACHE_REVALIDATE_SECONDS,
    init: {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_API_KEY ?? ""}`,
      },
    },
  });

export const getCachedMovieDetail = cache(
  async (id: string): Promise<MediaItem | null> => {
    try {
      const apiKey = process.env.TMDB_API_KEY;
      if (!apiKey) {
        console.error(
          "❌ TMDB_API_KEY is not defined. Please check your .env.local file.",
        );
        return null;
      }

      const baseUrl = new URL(`https://api.themoviedb.org/3/movie/${id}`);
      baseUrl.searchParams.set("language", getTmdbLanguageCode());

      const [res1, res2, res3] = await Promise.all([
        fetch(
          `${baseUrl.toString()}&append_to_response=keywords,external_ids,release_dates`,
          movieDetailFetchInit(id, "keywords,external_ids,release_dates"),
        ),
        fetch(
          `${baseUrl.toString()}&append_to_response=videos,images`,
          movieDetailFetchInit(id, "videos,images"),
        ),
        fetch(
          `${baseUrl.toString()}&append_to_response=recommendations,similar,reviews`,
          movieDetailFetchInit(id, "recommendations,similar,reviews"),
        ),
      ]);

      if (!res1.ok || !res2.ok || !res3.ok) {
        console.error(
          `TMDB API error for movie/${id}: responses not ok`,
          res1.status,
          res2.status,
          res3.status,
        );
        return null;
      }

      const [data1, data2, data3] = await Promise.all([
        res1.json(),
        res2.json(),
        res3.json(),
      ]);

      const data = {
        ...data1,
        ...data2,
        ...data3,
        content_rating: pickMovieCertification(data1),
        credits: {
          cast: [],
          crew: [],
        },
        logo: pickArabicLogo(data2.images?.logos),
      };

      return data;
    } catch (error) {
      console.error(`Failed to fetch movie details for ID ${id}:`, error);
      return null;
    }
  },
);

export const getCachedTvShowDetail = cache((id: string) =>
  isAnilistTvRouteId(id)
    ? getCachedAnilistTvShowDetail(id)
    : fetchTVShowDetails(id),
);
