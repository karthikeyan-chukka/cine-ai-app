import Link from "next/link";
import { getSession } from "@/lib/auth";

const quickStats = [
  "Describe a mood instead of picking a genre.",
  "Build a private watch journal that remembers your taste.",
  "Unlock deep film context with a RAG-powered cinephile brain.",
];

const convo = [
  {
    speaker: "You",
    avatar: "YU",
    tone: "from-cyan-300 to-sky-400",
    message: "I want a Telugu action film like Baahubali, but darker and more grounded.",
  },
  {
    speaker: "CINE-AI",
    avatar: "CA",
    tone: "from-amber-200 to-orange-300",
    message: "Try K.G.F: Chapter 1, Kantara, and Vikram. I picked them for raw intensity, mythic scale, and darker action energy.",
  },
  {
    speaker: "You",
    avatar: "YU",
    tone: "from-cyan-300 to-sky-400",
    message: "Nice. Save Kantara to my review queue and remember that I usually enjoy Telugu and emotionally heavy films.",
  },
  {
    speaker: "CINE-AI",
    avatar: "CA",
    tone: "from-amber-200 to-orange-300",
    message: "Done. I will now bias future picks toward Telugu, grounded intensity, and high-emotion stories from your journal.",
  },
];

export default async function Home() {
  const session = await getSession();

  return (
    <main className="min-h-screen overflow-hidden px-5 py-5 text-white md:px-8 md:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col rounded-[2rem] border border-cyan-200/12 bg-[linear-gradient(180deg,rgba(8,19,38,0.9),rgba(2,6,23,0.97))] shadow-[0_30px_120px_rgba(0,0,0,0.45)] ring-1 ring-cyan-100/8 backdrop-blur-xl">
        <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500 text-sm font-black tracking-[0.25em] text-slate-950 shadow-[0_12px_30px_rgba(251,191,36,0.35)] transition duration-300 hover:scale-105">
              CA
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.35em] text-cyan-100">CINE-AI</p>
              <p className="text-xs text-slate-300">Your digital cinephile</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link className="rounded-full border border-cyan-300/25 bg-cyan-300/12 px-5 py-2.5 text-sm font-medium text-cyan-50 shadow-[0_10px_30px_rgba(34,211,238,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/45 hover:bg-cyan-300/18" href="/">
              Home
            </Link>
            {session ? (
              <>
                <Link className="rounded-full border border-cyan-300/18 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-slate-100 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/40 hover:bg-cyan-300/12 hover:text-cyan-50" href="/dashboard/recommendations">
                  Cine Compass
                </Link>
                <Link className="rounded-full border border-amber-200/18 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-slate-100 transition duration-300 hover:-translate-y-0.5 hover:border-amber-200/40 hover:bg-amber-200/10 hover:text-amber-50" href="/dashboard/journal">
                  Movie Logs
                </Link>
              </>
            ) : (
              <>
                <Link className="rounded-full border border-cyan-300/18 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-slate-100 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/35 hover:bg-cyan-300/10 hover:text-cyan-50" href="/login">
                  Login
                </Link>
                <Link className="rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-200 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_14px_30px_rgba(34,211,238,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(34,211,238,0.3)]" href="/signup">
                  Start your vault
                </Link>
              </>
            )}
          </div>
        </header>

        <section className="grid flex-1 gap-10 px-6 pb-6 pt-8 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:pb-8 md:pt-10">
          <div className="flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-50">
                Cinematic discovery, reimagined
              </div>
              <div className="space-y-5">
                <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl">
                  Talk to movies like you are talking to a cinephile friend.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
                  CINE-AI turns movie search into a conversation. Ask by vibe, save what you watch, and let the system learn your taste across Telugu, Hindi, Tamil, Kannada, and beyond.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                {session ? (
                  <>
                    <Link className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-300 to-sky-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:from-cyan-200 hover:to-sky-200 hover:shadow-[0_16px_35px_rgba(34,211,238,0.22)]" href="/dashboard/recommendations">
                      Open Cine Compass
                      <span className="transition duration-300 group-hover:translate-x-1">-&gt;</span>
                    </Link>
                    <Link className="rounded-full border border-amber-200/22 bg-amber-200/10 px-6 py-3.5 text-sm font-semibold text-amber-50 transition duration-300 hover:-translate-y-1 hover:border-amber-100/45 hover:bg-amber-200/16" href="/dashboard/journal">
                      Open Movie Logs
                    </Link>
                  </>
                ) : (
                  <>
                    <Link className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-300 to-sky-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:from-cyan-200 hover:to-sky-200 hover:shadow-[0_16px_35px_rgba(34,211,238,0.22)]" href="/signup">
                      Create account
                      <span className="transition duration-300 group-hover:translate-x-1">-&gt;</span>
                    </Link>
                    <Link className="rounded-full border border-amber-200/22 bg-amber-200/10 px-6 py-3.5 text-sm font-semibold text-amber-50 transition duration-300 hover:-translate-y-1 hover:border-amber-100/45 hover:bg-amber-200/16" href="/login">
                      I already have one
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {quickStats.map((item) => (
                <article key={item} className="rounded-[1.5rem] border border-cyan-200/12 bg-[linear-gradient(180deg,rgba(14,165,233,0.08),rgba(255,255,255,0.04))] p-5 text-sm leading-7 text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/28 hover:bg-[linear-gradient(180deg,rgba(14,165,233,0.12),rgba(255,255,255,0.08))]">
                  {item}
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <article className="rounded-[2rem] border border-cyan-200/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(8,19,38,0.76))] p-6 shadow-[0_25px_60px_rgba(0,0,0,0.18)]">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-100">Live conversation</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">How CINE-AI feels</h2>
                </div>
                <div className="rounded-2xl border border-cyan-200/18 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cyan-50">
                  Demo flow
                </div>
              </div>

              <div className="grid gap-4">
                {convo.map((item) => (
                  <div key={`${item.speaker}-${item.message}`} className={`flex gap-4 ${item.speaker === "CINE-AI" ? "justify-start" : "justify-end"}`}>
                    {item.speaker === "CINE-AI" ? (
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tone} text-sm font-black tracking-[0.2em] text-slate-950`}>
                        {item.avatar}
                      </div>
                    ) : null}
                    <div className={`max-w-md rounded-[1.5rem] border px-5 py-4 text-sm leading-7 ${item.speaker === "CINE-AI" ? "border-amber-200/16 bg-[linear-gradient(180deg,rgba(120,53,15,0.28),rgba(15,23,42,0.82))] text-amber-50" : "border-cyan-300/22 bg-[linear-gradient(180deg,rgba(34,211,238,0.18),rgba(8,47,73,0.42))] text-cyan-50"}`}>
                      <p className={`mb-2 text-xs font-semibold uppercase tracking-[0.24em] ${item.speaker === "CINE-AI" ? "text-amber-100/80" : "text-cyan-100/80"}`}>{item.speaker}</p>
                      <p>{item.message}</p>
                    </div>
                    {item.speaker === "You" ? (
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tone} text-sm font-black tracking-[0.2em] text-slate-950`}>
                        {item.avatar}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[2rem] border border-cyan-200/14 bg-[linear-gradient(180deg,rgba(34,211,238,0.16),rgba(15,23,42,0.86))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-300/14 blur-3xl" />
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-50">Two focused spaces</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">One page to discover, one page to remember.</h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-100">Cine Compass is now a clean recommendation surface, and Movie Logs is a dedicated journal for reviews, ratings, and memory.</p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}

