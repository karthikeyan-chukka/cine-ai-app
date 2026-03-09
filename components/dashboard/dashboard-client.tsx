"use client";

import type { MovieJournalEntry, TasteProfile } from "@/lib/journal";
import type { CatalogMovie } from "@/lib/movie-catalog";
import { RecommendationPanel } from "@/components/recommendations/recommendation-panel";

type DashboardClientProps = {
  genres: string[];
  languages: string[];
  initialRecommendations: Array<CatalogMovie & { score: number }>;
  initialAnswer: string;
  initialRetrieved: Array<{ title: string; reason: string }>;
  tasteProfile: TasteProfile | null;
  entries: MovieJournalEntry[];
  stats: {
    watchedCount: number;
    reviewedCount: number;
    loggedCount: number;
    averageRating: number;
  };
  userName: string;
};

export function DashboardClient({ genres, languages, initialRecommendations, initialAnswer, initialRetrieved, tasteProfile }: DashboardClientProps) {
  return (
    <RecommendationPanel
      genres={genres}
      initialAnswer={initialAnswer}
      initialRecommendations={initialRecommendations}
      initialRetrieved={initialRetrieved}
      languages={languages}
      reviewBasePath="/dashboard/journal"
      tasteProfile={tasteProfile}
    />
  );
}