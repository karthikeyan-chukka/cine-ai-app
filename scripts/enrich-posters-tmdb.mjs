import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const apiKey = process.env.TMDB_API_KEY;
const imageBase = "https://image.tmdb.org/t/p/w500";

const languageMap = {
  hi: "Hindi",
  te: "Telugu",
  ta: "Tamil",
  kn: "Kannada",
  ml: "Malayalam",
  en: "English",
};

if (!apiKey) {
  console.error("Missing TMDB_API_KEY in .env");
  process.exit(1);
}

async function tmdbRequest(path, params = {}) {
  const url = new URL(`https://api.themoviedb.org/3/${path}`);
  url.searchParams.set("api_key", apiKey);

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`TMDb request failed with status ${response.status}`);
  }

  return response.json();
}

function normalizeTitle(title) {
  return title
    .replace(/[:]\s.*$/u, "")
    .replace(/\s+\(.*?\)$/u, "")
    .replace(/[.'\-]/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
}

function isIndianLanguage(code) {
  return ["hi", "te", "ta", "kn", "ml"].includes(code);
}

function scoreResult(item, movie) {
  let score = 0;
  const releaseYear = item.release_date ? Number(String(item.release_date).slice(0, 4)) : null;
  const normalizedMovieTitle = normalizeTitle(movie.title).toLowerCase();
  const normalizedTitle = normalizeTitle(item.title ?? "").toLowerCase();
  const normalizedOriginal = normalizeTitle(item.original_title ?? "").toLowerCase();

  if (item.poster_path) score += 6;
  if (normalizedTitle === normalizedMovieTitle) score += 12;
  if (normalizedOriginal === normalizedMovieTitle) score += 12;
  if (normalizedTitle.includes(normalizedMovieTitle) || normalizedMovieTitle.includes(normalizedTitle)) score += 6;
  if (normalizedOriginal.includes(normalizedMovieTitle) || normalizedMovieTitle.includes(normalizedOriginal)) score += 6;
  if (movie.year && releaseYear === movie.year) score += 10;
  if (movie.language && item.original_language && languageMap[item.original_language] === movie.language) score += 12;
  if (!movie.language && isIndianLanguage(item.original_language)) score += 5;
  if (item.popularity) score += Math.min(item.popularity / 20, 4);

  return score;
}

async function lookupByImdbId(sourceId) {
  if (!sourceId || !sourceId.startsWith("tt")) {
    return null;
  }

  const result = await tmdbRequest(`find/${sourceId}`, {
    external_source: "imdb_id",
  });

  const matches = Array.isArray(result.movie_results) ? result.movie_results : [];
  return matches[0] ?? null;
}

async function lookupBySearch(movie) {
  const queryVariants = Array.from(new Set([movie.title, normalizeTitle(movie.title)].filter(Boolean)));
  const allResults = [];

  for (const query of queryVariants) {
    const search = await tmdbRequest("search/movie", {
      query,
      year: movie.year ?? undefined,
      include_adult: false,
      region: isIndianLanguage(Object.keys(languageMap).find((code) => languageMap[code] === movie.language) ?? "") ? "IN" : undefined,
    });

    if (Array.isArray(search.results)) {
      allResults.push(...search.results);
    }
  }

  if (allResults.length === 0) {
    return null;
  }

  const uniqueResults = Array.from(new Map(allResults.map((item) => [item.id, item])).values());

  const ranked = uniqueResults
    .map((item) => ({ item, score: scoreResult(item, movie) }))
    .sort((a, b) => b.score - a.score);

  return ranked[0]?.item ?? null;
}

async function lookupMovie(movie) {
  const imdbMatch = await lookupByImdbId(movie.sourceId);
  if (imdbMatch) {
    return imdbMatch;
  }

  return lookupBySearch(movie);
}

async function main() {
  const movies = await prisma.movie.findMany({
    where: {
      OR: [
        { poster: null },
        { poster: "" },
        { language: null },
      ],
    },
    orderBy: [{ votes: "desc" }, { rating: "desc" }],
    take: 3000,
  });

  console.log(`Checking ${movies.length} movies for TMDb regional enrichment...`);

  let updated = 0;
  let checked = 0;

  for (const movie of movies) {
    checked += 1;

    try {
      const match = await lookupMovie(movie);
      if (!match) {
        continue;
      }

      const data = {};

      if ((!movie.poster || movie.poster === "") && match.poster_path) {
        data.poster = `${imageBase}${match.poster_path}`;
      }

      if (!movie.language && match.original_language && languageMap[match.original_language]) {
        data.language = languageMap[match.original_language];
      }

      if (Object.keys(data).length > 0) {
        await prisma.movie.update({
          where: { id: movie.id },
          data,
        });
        updated += 1;
      }
    } catch (error) {
      console.error(`TMDb enrichment failed for ${movie.title}:`, error instanceof Error ? error.message : error);
    }

    if (checked % 25 === 0) {
      console.log(`Processed ${checked}/${movies.length} - updated ${updated}`);
    }
  }

  console.log(`TMDb regional enrichment complete. Updated ${updated} movies.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
