import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getSession } from "@/lib/auth";

export default async function SignupPage() {
  const session = await getSession();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen px-5 py-5 md:px-8 md:py-8">
      <div className="mx-auto grid min-h-[calc(100vh-2.5rem)] max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(2,6,23,0.98))] shadow-[0_30px_120px_rgba(0,0,0,0.5)] ring-1 ring-white/8 md:grid-cols-[0.95fr_1.05fr]">
        <section className="flex items-center justify-center p-6 md:p-10">
          <AuthForm mode="signup" />
        </section>

        <section className="relative hidden overflow-hidden border-l border-white/8 md:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.18),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.16),_transparent_32%)]" />
          <div className="relative flex h-full flex-col justify-between p-10">
            <div className="space-y-5">
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200">
                Signup
              </span>
              <h1 className="max-w-lg text-5xl font-semibold leading-tight tracking-tight text-white">
                Build a personal movie vault that gets smarter with every watch.
              </h1>
              <p className="max-w-md text-base leading-8 text-slate-300">
                Create your account now so CINE-AI can start learning your taste,
                storing your history, and preparing for RAG-backed conversations.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-200/30 hover:bg-white/[0.07]">
                <p className="text-sm font-semibold text-white">Journal-ready</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Keep track of films, moods, and favorites in one evolving profile.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-200/30 hover:bg-white/[0.07]">
                <p className="text-sm font-semibold text-white">RAG-ready</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  We will soon connect your account to deeper film context and smarter recommendations.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
