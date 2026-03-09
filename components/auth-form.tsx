"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type AuthFormProps = {
  mode: "login" | "signup";
};

type AuthState = {
  error: string;
  loading: boolean;
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [state, setState] = useState<AuthState>({ error: "", loading: false });
  const isSignup = mode === "signup";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ error: "", loading: true });

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      setState({
        error: result.error ?? "Something went wrong. Please try again.",
        loading: false,
      });
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(2,6,23,0.96))] p-8 shadow-[0_35px_100px_rgba(0,0,0,0.5)] ring-1 ring-white/8 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.18),_transparent_55%)]" />
      <div className="relative">
        <div className="mb-8 space-y-4">
          <span className="inline-flex rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-100">
            {isSignup ? "Join CINE-AI" : "Welcome back"}
          </span>
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              {isSignup ? "Create your cinema vault" : "Sign in to your vault"}
            </h1>
            <p className="text-sm leading-7 text-slate-300">
              {isSignup
                ? "Start a darker, smarter movie journey with your own account, memory, and taste profile."
                : "Step back into your personal cinephile space and continue shaping what CINE-AI learns about you."}
            </p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {isSignup ? (
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">Name</span>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-slate-500 focus:-translate-y-0.5 focus:border-amber-300/50 focus:bg-white/[0.07]"
                name="name"
                placeholder="Akhil"
                required
              />
            </label>
          ) : null}

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-200">Email</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-slate-500 focus:-translate-y-0.5 focus:border-amber-300/50 focus:bg-white/[0.07]"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-200">Password</span>
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-slate-500 focus:-translate-y-0.5 focus:border-amber-300/50 focus:bg-white/[0.07]"
              type="password"
              name="password"
              placeholder="Minimum 8 characters"
              minLength={8}
              required
            />
          </label>

          {state.error ? (
            <p className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
              {state.error}
            </p>
          ) : null}

          <button
            className="group w-full rounded-2xl bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 px-4 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_40px_rgba(251,191,36,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(251,191,36,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={state.loading}
            type="submit"
          >
            <span className="inline-flex items-center gap-2">
              {state.loading
                ? isSignup
                  ? "Creating account..."
                  : "Signing in..."
                : isSignup
                  ? "Create account"
                  : "Sign in"}
              <span className="transition duration-300 group-hover:translate-x-1">-&gt;</span>
            </span>
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between gap-4 text-sm text-slate-400">
          <span>
            {isSignup ? "Already have an account?" : "Need an account?"}
          </span>
          <Link
            className="font-semibold text-amber-200 transition hover:text-amber-100"
            href={isSignup ? "/login" : "/signup"}
          >
            {isSignup ? "Log in" : "Sign up"}
          </Link>
        </div>
      </div>
    </div>
  );
}
