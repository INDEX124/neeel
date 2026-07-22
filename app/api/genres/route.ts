import { Genre } from "@/lib/domain/typings";
import { getLocaleFromCookie, getTmdbLanguageCode } from "@/lib/i18n";
import { NextResponse } from "next/server";

interface GenresResponse {
  genres: Genre[];
}

async function fetchGenresFromTMDB(
  mediaType: "movie" | "tv",
  apiKey: string,
  locale: "ar" | "en",
): Promise<Genre[]> {
  const endpoint = `genre/${mediaType}/list`;
  const url = new URL(`https://api.themoviedb.org/3/${endpoint}`);
  url.searchParams.set("language", getTmdbLanguageCode(locale));
  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
  if (!response.ok) {
    console.error(
      `TMDB API error (genres ${mediaType}): ${response.status} ${response.statusText}`,
    );
    return []; // Return empty on error for simplicity here
  }
  const data: GenresResponse = await response.json();
  return data.genres || []; // Ensure an array is returned
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") as "movie" | "tv" | null;

  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "TMDB API key is not configured" },
      { status: 500 },
    );
  }

  try {
    const locale = getLocaleFromCookie(request.headers.get("cookie"));
    const movieGenres = await fetchGenresFromTMDB("movie", apiKey, locale);
    const tvGenres = await fetchGenresFromTMDB("tv", apiKey, locale);

    const headers = {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    };

    if (type === "movie") {
      return NextResponse.json({ genres: movieGenres }, { headers });
    } else if (type === "tv") {
      return NextResponse.json({ genres: tvGenres }, { headers });
    }

    const allGenres = [...movieGenres, ...tvGenres];
    const genresMap: { [key: number]: string } = {};

    allGenres.forEach((genre) => {
      if (genre && genre.id && genre.name) {
        genresMap[genre.id] = genre.name;
      }
    });

    return NextResponse.json(genresMap, { headers });
  } catch (error) {
    console.error("Error fetching genres:", error);
    return NextResponse.json(
      { error: "Internal server error fetching genres" },
      { status: 500 },
    );
  }
}
