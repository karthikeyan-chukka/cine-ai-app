"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import type { TasteProfile } from "@/lib/journal";
import type { CatalogMovie } from "@/lib/movie-catalog";

type RecommendationPanelProps = {
  genres: string[];
  languages: string[];
  initialRecommendations: Array<CatalogMovie & { score: number }>;
  initialAnswer: string;
  initialRetrieved: Array<{ title: string; reason: string }>;
  tasteProfile: TasteProfile | null;
  reviewBasePath: string;
};

type RecommendationResponse = {
  answer: string;
  retrieved: Array<{ title: string; reason: string }>;
  recommendations: Array<CatalogMovie & { score: number }>;
  profile: TasteProfile | null;
  error?: string;
};

function PosterFallback({ title }: { title: string }) {
  return (
    <div className="flex h-full w-full items-end bg-[linear-gradient(180deg,#155E75_0%,#0F172A_100%)] p-4">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">CINE-AI</p>
        <h4 className="mt-2 text-xl font-semibold text-white">{title}</h4>
      </div>
    </div>
  );
}

export function RecommendationPanel({ genres, languages, initialRecommendations, initialAnswer, initialRetrieved, tasteProfile, reviewBasePath }: RecommendationPanelProps) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [answer, setAnswer] = useState(initialAnswer);
  const [retrieved, setRetrieved] = useState(initialRetrieved);
  const [recommendations, setRecommendations] = useState(initialRecommendations);
  const [profile, setProfile] = useState(tasteProfile);
  const [saveState, setSaveState] = useState<Record<string, { loading?: boolean; message?: string; error?: string }>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, genre, language }),
    });

    const result = (await response.json()) as RecommendationResponse;

    if (!response.ok) {
      setError(result.error ?? "Could not generate recommendations right now.");
      setLoading(false);
      return;
    }

    setAnswer(result.answer);
    setRetrieved(result.retrieved);
    setRecommendations(result.recommendations);
    setProfile(result.profile);
    setLoading(false);
  }

  async function handleSaveToWatchlist(movie: CatalogMovie) {
    setSaveState((current) => ({
      ...current,
      [movie.id]: { loading: true, message: "", error: "" },
    }));

    const response = await fetch("/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: movie.title,
        year: movie.year ? String(movie.year) : "",
        language: movie.language ?? "",
        status: "watchlist",
      }),
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      setSaveState((current) => ({
        ...current,
        [movie.id]: { loading: false, error: result.error ?? "Could not save this movie right now." },
      }));
      return;
    }

    setSaveState((current) => ({
      ...current,
      [movie.id]: { loading: false, message: "Saved to watchlist." },
    }));
  }

  const createReviewHref = useMemo(
    () => (movie: CatalogMovie) => `${reviewBasePath}?title=${encodeURIComponent(movie.title)}&year=${encodeURIComponent(movie.year ? String(movie.year) : "")}&language=${encodeURIComponent(movie.language ?? "")}`,
    [reviewBasePath],
  );

  return (
    <section className="grid gap-6 rounded-[2rem] border border-cyan-300/15 bg-[linear-gradient(180deg,rgba(8,145,178,0.12),rgba(255,255,255,0.03))] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.22)] ring-1 ring-cyan-300/8">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Cine Compass</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Ask for a movie by vibe, genre, or language</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-200">Type naturally, or combine chat with filters. The ranking now learns from your journal and boosts movies that fit your taste profile.</p>
        </div>
        {profile ? <div className="rounded-2xl border border-cyan-200/30 bg-cyan-300/15 px-4 py-3 text-sm font-medium text-cyan-50">Personalizing for {profile.topLanguages[0] ?? "your taste"}</div> : null}
      </div>

      <form className="grid gap-4 xl:grid-cols-[1.2fr_0.55fr_0.55fr_auto]" onSubmit={handleSubmit}>
        <label className="grid gap-2 xl:col-span-1">
          <span className="text-sm font-medium text-slate-100">What are you in the mood for?</span>
          <input className="rounded-2xl border border-cyan-200/20 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-slate-400 focus:-translate-y-0.5 focus:border-cyan-300/60 focus:bg-slate-950 focus:ring-4 focus:ring-cyan-300/10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Something like Baahubali but more gritty and grounded" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-100">Genre</span>
          <select className="rounded-2xl border border-cyan-200/20 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition duration-300 focus:-translate-y-0.5 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10" value={genre} onChange={(event) => setGenre(event.target.value)}>
            <option value="">Any genre</option>
            {genres.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-100">Language</span>
          <select className="rounded-2xl border border-cyan-200/20 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition duration-300 focus:-translate-y-0.5 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10" value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="">Any language</option>
            {languages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <button className="mt-auto rounded-2xl bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-200 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_40px_rgba(103,232,249,0.24)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(103,232,249,0.34)] disabled:cursor-not-allowed disabled:opacity-60" disabled={loading} type="submit">{loading ? "Searching..." : "Find movies"}</button>
      </form>

      {error ? <p className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">{error}</p> : null}

      <div className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <div className="grid gap-4 rounded-[1.7rem] border border-cyan-200/15 bg-slate-950/80 p-5 ring-1 ring-cyan-300/6">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Compass answer</p>
            <p className="mt-3 text-base leading-8 text-slate-100">{answer}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Retrieved context</p>
            <div className="mt-3 grid gap-3">
              {retrieved.map((item) => (
                <article key={item.title} className="rounded-2xl border border-cyan-200/10 bg-cyan-300/5 p-4">
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-200">{item.reason}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recommendations.map((movie) => {
            const movieSaveState = saveState[movie.id];

            return (
              <article key={movie.id} className="group overflow-hidden rounded-[1.7rem] border border-cyan-200/10 bg-slate-950/90 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  {movie.poster ? <Image alt={`${movie.title} poster`} className="object-cover transition duration-500 group-hover:scale-105" fill src={movie.poster} /> : <PosterFallback title={movie.title} />}
                </div>
                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
                      <p className="mt-1 text-sm text-slate-300">{movie.language ?? "Unknown"} - {movie.year ?? "Year n/a"}</p>
                    </div>
                    <span className="rounded-full border border-cyan-200/15 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-50">{movie.score.toFixed(1)}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {movie.genres.slice(0, 3).map((item) => <span key={item} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-cyan-100">{item}</span>)}
                  </div>
                  <p className="text-sm leading-7 text-slate-200">{movie.overview || "Imported catalog title. This result matched your filters and search intent."}</p>
                  {movieSaveState?.error ? <p className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-xs text-rose-100">{movieSaveState.error}</p> : null}
                  {movieSaveState?.message ? <p className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100">{movieSaveState.message}</p> : null}
                  <div className="grid gap-3">
                    <button className="w-full rounded-2xl border border-cyan-200/20 bg-cyan-300/10 px-4 py-3 text-sm font-semibold text-cyan-50 transition duration-300 hover:border-cyan-200/40 hover:bg-cyan-300/16 disabled:cursor-not-allowed disabled:opacity-60" disabled={movieSaveState?.loading} onClick={() => handleSaveToWatchlist(movie)} type="button">{movieSaveState?.loading ? "Saving..." : "Save to watchlist"}</button>
                    <Link className="block w-full rounded-2xl border border-cyan-200/20 bg-white/[0.04] px-4 py-3 text-center text-sm font-semibold text-slate-100 transition duration-300 hover:border-amber-300/40 hover:bg-amber-300/15 hover:text-amber-50" href={createReviewHref(movie)}>Review this movie</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
