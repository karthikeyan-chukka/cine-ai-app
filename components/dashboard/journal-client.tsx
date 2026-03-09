"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import type { MovieJournalEntry, TasteProfile } from "@/lib/journal";

type JournalClientProps = {
  userName: string;
  entries: MovieJournalEntry[];
  stats: {
    watchlistCount: number;
    watchedCount: number;
    reviewedCount: number;
    loggedCount: number;
    averageRating: number;
  };
  tasteProfile: TasteProfile | null;
  initialDraft: {
    title: string;
    year: string;
    language: string;
  };
};

type FormState = {
  loading: boolean;
  error: string;
  success: string;
};

const statCards = [
  { key: "watchlistCount", label: "Watchlist", accent: "from-cyan-300/20 to-sky-400/10" },
  { key: "watchedCount", label: "Watched", accent: "from-amber-300/20 to-orange-400/10" },
  { key: "reviewedCount", label: "Reviewed", accent: "from-emerald-300/20 to-teal-400/10" },
  { key: "averageRating", label: "Avg rating", accent: "from-fuchsia-300/20 to-rose-400/10" },
] as const;

export function JournalClient({ userName, entries, stats, tasteProfile, initialDraft }: JournalClientProps) {
  const [state, setState] = useState<FormState>({ loading: false, error: "", success: "" });
  const [draft, setDraft] = useState(initialDraft);

  const watchlistEntries = useMemo(
    () => entries.filter((entry) => entry.status === "watchlist"),
    [entries],
  );
  const journalEntries = useMemo(
    () => entries.filter((entry) => entry.status !== "watchlist"),
    [entries],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ loading: true, error: "", success: "" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      setState({ loading: false, error: result.error ?? "Could not save the movie entry.", success: "" });
      return;
    }

    form.reset();
    setDraft({ title: "", year: "", language: "" });
    setState({ loading: false, error: "", success: "Saved to your journal." });
    window.location.reload();
  }

  return (
    <div className="grid gap-8">
      {tasteProfile ? (
        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Top languages</p>
            <p className="mt-3 text-xl font-semibold text-white">{tasteProfile.topLanguages.length > 0 ? tasteProfile.topLanguages.join(", ") : "Still learning"}</p>
          </article>
          <article className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Favorite decades</p>
            <p className="mt-3 text-xl font-semibold text-white">{tasteProfile.favoriteDecades.length > 0 ? tasteProfile.favoriteDecades.join(", ") : "Still learning"}</p>
          </article>
          <article className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">High-rated titles</p>
            <p className="mt-3 text-xl font-semibold text-white">{tasteProfile.likedTitles.length > 0 ? tasteProfile.likedTitles.slice(0, 2).join(", ") : "Rate a few films first"}</p>
          </article>
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-4">
        {statCards.map((card) => (
          <article key={card.key} className={`rounded-[1.6rem] border border-white/10 bg-gradient-to-br ${card.accent} p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]`}>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-300">{card.label}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{stats[card.key]}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.22)]">
          <div className="mb-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">Add movie log</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white">Track what you watched, {userName.split(" ")[0]}</h2>
            <p className="text-sm leading-7 text-slate-300">Log the film, when you watched it, your rating, and a quick review. Your watchlist stays separate until you actually watch it.</p>
            {draft.title ? <p className="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">Reviewing <span className="font-semibold">{draft.title}</span>. Update the details below and save it to your journal.</p> : null}
          </div>

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-200">Movie title</span>
              <input className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500" name="title" onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} placeholder="RRR" required value={draft.title} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-200">Release year</span>
                <input className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500" name="year" onChange={(event) => setDraft((current) => ({ ...current, year: event.target.value }))} placeholder="2022" required value={draft.year} />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-200">Language</span>
                <input className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500" name="language" onChange={(event) => setDraft((current) => ({ ...current, language: event.target.value }))} placeholder="Telugu" required value={draft.language} />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-200">Watched on</span>
                <input className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none" type="date" name="watchedOn" required />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-200">Rating</span>
                <select className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none" name="rating" defaultValue="5" required>
                  <option value="5">5 - Loved it</option>
                  <option value="4">4 - Great watch</option>
                  <option value="3">3 - Good</option>
                  <option value="2">2 - Mixed</option>
                  <option value="1">1 - Not for me</option>
                </select>
              </label>
            </div>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-200">Review</span>
              <textarea className="min-h-32 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500" name="review" placeholder="What stood out? performances, direction, emotion, visuals..." />
            </label>
            {state.error ? <p className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">{state.error}</p> : null}
            {state.success ? <p className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">{state.success}</p> : null}
            <button className="rounded-2xl bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 px-5 py-3 text-sm font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-60" disabled={state.loading} type="submit">{state.loading ? "Saving entry..." : draft.title ? "Save review" : "Save to journal"}</button>
          </form>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[2rem] border border-cyan-200/12 bg-[linear-gradient(180deg,rgba(34,211,238,0.12),rgba(15,23,42,0.74))] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.22)]">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100">Watchlist</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Saved for later</h2>
              </div>
              <p className="text-sm text-slate-300">{watchlistEntries.length} saved</p>
            </div>

            {watchlistEntries.length === 0 ? (
              <div className="rounded-[1.6rem] border border-dashed border-cyan-200/16 bg-slate-950/50 p-8 text-center">
                <p className="text-lg font-medium text-white">Your watchlist is empty.</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">Save a few picks from Cine Compass and they will appear here as your review queue.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {watchlistEntries.map((entry) => (
                  <article key={entry.id} className="rounded-[1.6rem] border border-cyan-200/16 bg-slate-950/70 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-2xl font-semibold text-white">{entry.title}</h3>
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">{entry.year || "Year n/a"}</span>
                          <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-100">watchlist</span>
                        </div>
                        <p className="mt-3 text-sm text-slate-400">{entry.language || "Language n/a"} - Saved on {new Date(entry.createdAt).toLocaleDateString()}</p>
                      </div>
                      <Link className="rounded-2xl border border-amber-300/24 bg-amber-300/10 px-4 py-3 text-sm font-semibold text-amber-50 transition duration-300 hover:-translate-y-0.5 hover:border-amber-200/45 hover:bg-amber-300/16" href={`/dashboard/journal?title=${encodeURIComponent(entry.title)}&year=${encodeURIComponent(entry.year)}&language=${encodeURIComponent(entry.language)}`}>
                        Log after watching
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.22)]">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Your library</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Watched, logged, and reviewed</h2>
              </div>
              <p className="text-sm text-slate-400">{journalEntries.length} entries</p>
            </div>

            {journalEntries.length === 0 ? (
              <div className="rounded-[1.6rem] border border-dashed border-white/12 bg-slate-950/50 p-8 text-center">
                <p className="text-lg font-medium text-white">Your movie journal is empty.</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">Add your first watched title and this dashboard will start feeling like your own cinematic memory bank.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {journalEntries.map((entry) => (
                  <article key={entry.id} className="rounded-[1.6rem] border border-white/10 bg-slate-950/70 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-2xl font-semibold text-white">{entry.title}</h3>
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">{entry.year || "Year n/a"}</span>
                          <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-amber-100">{entry.status}</span>
                        </div>
                        <p className="mt-3 text-sm text-slate-400">{entry.language || "Language n/a"} - Watched on {entry.watchedOn ? new Date(entry.watchedOn).toLocaleDateString() : "Date n/a"}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-right">
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Rating</p>
                        <p className="mt-2 text-2xl font-semibold text-white">{entry.rating ?? "-"}/5</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{entry.review || "No written review yet. Logged as watched with a rating."}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
