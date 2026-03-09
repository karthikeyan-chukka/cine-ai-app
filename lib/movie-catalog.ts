import { prisma } from "@/lib/db";

export type CatalogMovie = {
  id: string;
  sourceId: string | null;
  title: string;
  year: number | null;
  language: string | null;
  genres: string[];
  vibes: string[];
  overview: string;
  whyItMatches: string;
  poster: string | null;
  rating: number | null;
  votes: number | null;
};

function toCatalogMovie(movie: {
  id: string;
  sourceId: string | null;
  title: string;
  year: number | null;
  language: string | null;
  genres: string;
  vibes: string | null;
  overview: string | null;
  whyItMatches: string | null;
  poster: string | null;
  rating: number | null;
  votes: number | null;
}): CatalogMovie {
  return {
    id: movie.id,
    sourceId: movie.sourceId,
    title: movie.title,
    year: movie.year,
    language: movie.language,
    genres: movie.genres.split(",").map((value) => value.trim()).filter(Boolean),
    vibes: (movie.vibes ?? "").split(",").map((value) => value.trim()).filter(Boolean),
    overview: movie.overview ?? "",
    whyItMatches: movie.whyItMatches ?? "",
    poster: movie.poster,
    rating: movie.rating,
    votes: movie.votes,
  };
}

export async function getCatalogMovies() {
  const movies = await prisma.movie.findMany({
    orderBy: [
      { votes: "desc" },
      { rating: "desc" },
      { year: "desc" },
    ],
    take: 5000,
  });

  return movies.map(toCatalogMovie);
}

export async function getGenreOptions() {
  const movies = await prisma.movie.findMany({
    select: { genres: true },
    take: 5000,
  });

  return Array.from(
    new Set(
      movies.flatMap((movie) => movie.genres.split(",").map((genre) => genre.trim()).filter(Boolean)),
    ),
  ).sort();
}

export async function getLanguageOptions() {
  const movies = await prisma.movie.findMany({
    select: { language: true },
    where: { language: { not: null } },
    take: 5000,
  });

  return Array.from(new Set(movies.map((movie) => movie.language).filter(Boolean) as string[])).sort();
}

export async function getCatalogCount() {
  return prisma.movie.count();
}
