import { prisma } from "@/lib/db";
import type { CatalogMovie } from "@/lib/movie-catalog";
import { getCatalogMovies } from "@/lib/movie-catalog";
import { buildTasteProfile, getEntriesForUser, type TasteProfile } from "@/lib/journal";

export type RecommendationFilters = {
  query: string;
  genre?: string;
  language?: string;
  userId?: string;
};

export type RecommendationResult = {
  answer: string;
  retrieved: Array<{
    title: string;
    reason: string;
  }>;
  recommendations: Array<CatalogMovie & { score: number }>;
  profile: TasteProfile | null;
};

const stopWords = new Set([
  "a", "an", "and", "are", "but", "film", "for", "give", "i", "like", "me", "more", "movie", "movies", "of", "something", "that", "the", "to", "want", "with",
]);

function tokenize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((token) => token && !stopWords.has(token));
}

async function detectRequestedGenres(filters: RecommendationFilters) {
  const requested = new Set<string>();
  const query = filters.query.toLowerCase();
  const genres = await prisma.movie.findMany({ select: { genres: true }, take: 5000 });
  const genreOptions = Array.from(new Set(genres.flatMap((movie) => movie.genres.split(",").map((genre) => genre.trim()).filter(Boolean))));

  for (const genre of genreOptions) {
    if (query.includes(genre.toLowerCase())) {
      requested.add(genre);
    }
  }

  if (filters.genre) {
    requested.add(filters.genre);
  }

  return requested;
}

function profileBoost(movie: CatalogMovie, profile: TasteProfile | null) {
  if (!profile) {
    return 0;
  }

  let boost = 0;

  if (movie.language && profile.topLanguages.includes(movie.language)) {
    boost += 9;
  }

  if (movie.year) {
    const decade = `${Math.floor(movie.year / 10) * 10}s`;
    if (profile.favoriteDecades.includes(decade)) {
      boost += 4;
    }
  }

  const titleWords = tokenize(movie.title);
  if (profile.likedTitles.some((title) => titleWords.some((word) => tokenize(title).includes(word)))) {
    boost += 2;
  }

  return boost;
}

function scoreMovie(movie: CatalogMovie, filters: RecommendationFilters, profile: TasteProfile | null) {
  const queryTokens = tokenize(filters.query);
  const movieTokens = tokenize([movie.title, movie.language ?? "", movie.genres.join(" "), movie.vibes.join(" "), movie.overview, movie.whyItMatches].join(" "));

  let score = 0;

  for (const token of queryTokens) {
    if (movieTokens.includes(token)) score += 4;
    if (movie.vibes.some((vibe) => vibe.toLowerCase().includes(token))) score += 5;
    if (movie.genres.some((genre) => genre.toLowerCase().includes(token))) score += 7;
    if ((movie.language ?? "").toLowerCase().includes(token)) score += 5;
  }

  if (filters.genre && movie.genres.includes(filters.genre)) score += 12;
  if (filters.language && movie.language === filters.language) score += 10;
  if (movie.rating) score += movie.rating;
  if (movie.votes) score += Math.min(movie.votes / 200000, 8);

  score += profileBoost(movie, profile);

  if (!filters.query.trim()) score += 1;

  return score;
}

function buildAnswer(recommendations: Array<CatalogMovie & { score: number }>, filters: RecommendationFilters, profile: TasteProfile | null) {
  if (recommendations.length === 0) {
    return "I could not find a strong match in the current library yet. Try another vibe, genre, or language.";
  }

  const topTitles = recommendations.slice(0, 3).map((movie) => movie.title).join(", ");
  const bits = [] as string[];

  if (filters.query.trim()) bits.push(`your vibe: \"${filters.query.trim()}\"`);
  if (filters.genre) bits.push(`${filters.genre.toLowerCase()} energy`);
  if (filters.language) bits.push(`${filters.language} cinema`);
  if (!filters.language && profile?.topLanguages[0]) bits.push(`your usual ${profile.topLanguages[0]} preference`);

  const context = bits.length > 0 ? ` based on ${bits.join(" + ")}` : "";
  return `Here are the strongest matches${context}: ${topTitles}.`;
}

export async function getRecommendations(filters: RecommendationFilters): Promise<RecommendationResult> {
  const movies = await getCatalogMovies();
  const requestedGenres = await detectRequestedGenres(filters);
  const profile = filters.userId ? buildTasteProfile(await getEntriesForUser(filters.userId)) : null;

  const recommendations = movies
    .map((movie) => ({ ...movie, score: scoreMovie(movie, filters, profile) }))
    .filter((movie) => movie.score > 0 || !filters.query.trim())
    .filter((movie) => requestedGenres.size === 0 || [...requestedGenres].every((genre) => movie.genres.includes(genre)))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  return {
    answer: buildAnswer(recommendations, filters, profile),
    retrieved: recommendations.slice(0, 3).map((movie) => ({
      title: movie.title,
      reason: movie.whyItMatches || `Matched using genre, popularity, query similarity, and your viewing preferences for ${movie.title}.`,
    })),
    recommendations,
    profile,
  };
}