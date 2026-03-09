import { randomBytes } from "crypto";
import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");
const JOURNAL_FILE = path.join(DATA_DIR, "journal.json");

export type MovieJournalStatus = "watchlist" | "watched" | "reviewed";

export type MovieJournalEntry = {
  id: string;
  userId: string;
  title: string;
  year: string;
  language: string;
  watchedOn: string;
  rating: number | null;
  review: string;
  status: MovieJournalStatus;
  createdAt: string;
};

export type TasteProfile = {
  topLanguages: string[];
  favoriteDecades: string[];
  likedTitles: string[];
  averageRating: number;
};

type CreateEntryInput = {
  userId: string;
  title: string;
  year: string;
  language: string;
  watchedOn?: string;
  rating?: number | null;
  review?: string;
  status?: MovieJournalStatus;
};

async function ensureJournalStore() {
  await fs.mkdir(path.dirname(JOURNAL_FILE), { recursive: true });

  try {
    await fs.access(JOURNAL_FILE);
  } catch {
    await fs.writeFile(JOURNAL_FILE, "[]", "utf8");
  }
}

async function readEntries(): Promise<MovieJournalEntry[]> {
  await ensureJournalStore();
  const raw = await fs.readFile(JOURNAL_FILE, "utf8");
  return JSON.parse(raw.replace(/^\uFEFF/, "")) as MovieJournalEntry[];
}

async function writeEntries(entries: MovieJournalEntry[]) {
  await ensureJournalStore();
  await fs.writeFile(JOURNAL_FILE, JSON.stringify(entries, null, 2), "utf8");
}

function normalizeText(value: string) {
  return value.trim().toLowerCase();
}

function yearToDecade(year: string) {
  const numericYear = Number(year);
  if (!Number.isFinite(numericYear)) {
    return null;
  }

  return `${Math.floor(numericYear / 10) * 10}s`;
}

function topKeys(map: Map<string, number>, limit: number) {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key]) => key);
}

export async function getEntriesForUser(userId: string) {
  const entries = await readEntries();
  return entries
    .filter((entry) => entry.userId === userId)
    .sort((a, b) => +new Date(b.watchedOn || b.createdAt) - +new Date(a.watchedOn || a.createdAt));
}

export async function createJournalEntry(input: CreateEntryInput) {
  const title = input.title.trim();
  const year = input.year.trim();
  const language = input.language.trim();
  const review = (input.review ?? "").trim();
  const watchedOn = (input.watchedOn ?? "").trim();
  const desiredStatus = input.status ?? "watched";
  const isWatchlist = desiredStatus === "watchlist";
  const parsedRating =
    input.rating === null || input.rating === undefined || Number.isNaN(Number(input.rating))
      ? null
      : Number(input.rating);

  if (!title) {
    throw new Error("Title is required.");
  }

  if (!isWatchlist && (!year || !language || !watchedOn)) {
    throw new Error("Title, year, language, and watched date are required.");
  }

  if (!isWatchlist && (!Number.isFinite(parsedRating) || parsedRating === null || parsedRating < 1 || parsedRating > 5)) {
    throw new Error("Rating must be between 1 and 5.");
  }

  const entries = await readEntries();
  const existing = entries.find(
    (entry) =>
      entry.userId === input.userId &&
      normalizeText(entry.title) === normalizeText(title) &&
      normalizeText(entry.year) === normalizeText(year) &&
      normalizeText(entry.language) === normalizeText(language),
  );

  if (existing) {
    if (existing.status === "watchlist") {
      throw new Error("This movie is already in your watchlist.");
    }

    throw new Error("This movie is already in your journal.");
  }

  const entry: MovieJournalEntry = {
    id: randomBytes(12).toString("hex"),
    userId: input.userId,
    title,
    year,
    language,
    watchedOn: isWatchlist ? "" : watchedOn,
    rating: isWatchlist ? null : parsedRating,
    review: isWatchlist ? "" : review,
    status: isWatchlist ? "watchlist" : review ? "reviewed" : "watched",
    createdAt: new Date().toISOString(),
  };

  entries.push(entry);
  await writeEntries(entries);

  return entry;
}

export function getJournalStats(entries: MovieJournalEntry[]) {
  const watchedEntries = entries.filter((entry) => entry.status !== "watchlist");
  const reviewedCount = watchedEntries.filter((entry) => entry.review.trim().length > 0).length;
  const ratedEntries = watchedEntries.filter((entry) => typeof entry.rating === "number");
  const averageRating =
    ratedEntries.length > 0
      ? ratedEntries.reduce((sum, entry) => sum + (entry.rating ?? 0), 0) / ratedEntries.length
      : 0;

  return {
    watchlistCount: entries.filter((entry) => entry.status === "watchlist").length,
    watchedCount: watchedEntries.length,
    reviewedCount,
    loggedCount: entries.length,
    averageRating: Number(averageRating.toFixed(1)),
  };
}

export function buildTasteProfile(entries: MovieJournalEntry[]): TasteProfile {
  const ratedEntries = entries.filter((entry) => entry.status !== "watchlist" && typeof entry.rating === "number");
  const favoredEntries = ratedEntries.filter((entry) => (entry.rating ?? 0) >= 4);
  const languageCounts = new Map<string, number>();
  const decadeCounts = new Map<string, number>();

  for (const entry of favoredEntries) {
    if (entry.language.trim()) {
      const key = entry.language.trim();
      languageCounts.set(key, (languageCounts.get(key) ?? 0) + 1);
    }

    const decade = yearToDecade(entry.year);
    if (decade) {
      decadeCounts.set(decade, (decadeCounts.get(decade) ?? 0) + 1);
    }
  }

  const averageRating =
    ratedEntries.length > 0
      ? ratedEntries.reduce((sum, entry) => sum + (entry.rating ?? 0), 0) / ratedEntries.length
      : 0;

  return {
    topLanguages: topKeys(languageCounts, 3),
    favoriteDecades: topKeys(decadeCounts, 3),
    likedTitles: favoredEntries.slice(0, 5).map((entry) => entry.title),
    averageRating: Number(averageRating.toFixed(1)),
  };
}
