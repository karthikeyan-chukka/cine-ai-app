import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { JournalClient } from "@/components/dashboard/journal-client";
import { getSession } from "@/lib/auth";
import { buildTasteProfile, getEntriesForUser, getJournalStats } from "@/lib/journal";
import { getCatalogCount } from "@/lib/movie-catalog";

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ title?: string; year?: string; language?: string }>;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const params = await searchParams;
  const [entries, catalogCount] = await Promise.all([
    getEntriesForUser(session.id),
    getCatalogCount(),
  ]);
  const tasteProfile = buildTasteProfile(entries);
  const stats = getJournalStats(entries);

  return (
    <DashboardShell
      active="journal"
      catalogCount={catalogCount}
      description="Keep your saved watchlist, watched films, ratings, and reviews in one focused journal page."
      title={`${session.name}, here is your movie journal.`}
      userName={session.name}
    >
      <JournalClient
        entries={entries}
        initialDraft={{
          title: params.title ?? "",
          year: params.year ?? "",
          language: params.language ?? "",
        }}
        stats={stats}
        tasteProfile={tasteProfile}
        userName={session.name}
      />
    </DashboardShell>
  );
}
