import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { RecommendationPanel } from "@/components/recommendations/recommendation-panel";
import { getSession } from "@/lib/auth";
import { buildTasteProfile, getEntriesForUser } from "@/lib/journal";
import { getCatalogCount, getGenreOptions, getLanguageOptions } from "@/lib/movie-catalog";
import { getRecommendations } from "@/lib/rag";

export default async function RecommendationsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const entries = await getEntriesForUser(session.id);
  const tasteProfile = buildTasteProfile(entries);
  const [genres, languages, initialResult, catalogCount] = await Promise.all([
    getGenreOptions(),
    getLanguageOptions(),
    getRecommendations({ query: "gritty Telugu action with emotion", userId: session.id }),
    getCatalogCount(),
  ]);

  return (
    <DashboardShell
      active="recommendations"
      catalogCount={catalogCount}
      description="Discover movies through Cine Compass without the journal crowding the screen."
      title={`${session.name}, here is your Cine Compass.`}
      userName={session.name}
    >
      <RecommendationPanel
        genres={genres}
        initialAnswer={initialResult.answer}
        initialRecommendations={initialResult.recommendations}
        initialRetrieved={initialResult.retrieved}
        languages={languages}
        reviewBasePath="/dashboard/journal"
        tasteProfile={tasteProfile}
      />
    </DashboardShell>
  );
}
