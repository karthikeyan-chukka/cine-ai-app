import Link from "next/link";

type DashboardShellProps = {
  active: "recommendations" | "journal";
  catalogCount?: number;
  title: string;
  description: string;
  userName: string;
  children: React.ReactNode;
};

const tabs = [
  { id: "recommendations", href: "/dashboard/recommendations", label: "Cine Compass" },
  { id: "journal", href: "/dashboard/journal", label: "Movie Logs" },
] as const;

export function DashboardShell({ active, catalogCount, title, description, userName, children }: DashboardShellProps) {
  return (
    <main className="min-h-screen px-5 py-5 md:px-8 md:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-7xl flex-col rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(2,6,23,0.98))] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.45)] ring-1 ring-white/8 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-amber-200">Personal dashboard</p>
            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">{title}</h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">{description}</p>
            <p className="text-sm text-slate-400">Signed in as {userName}{catalogCount ? ` - Catalog size: ${catalogCount} movies` : ""}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white" href="/">Home</Link>
            <form action="/api/auth/logout" method="post">
              <button className="rounded-full bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_14px_30px_rgba(251,191,36,0.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(251,191,36,0.34)]" type="submit">Log out</button>
            </form>
          </div>
        </header>

        <nav className="mb-8 flex flex-wrap gap-3">
          {tabs.map((tab) => {
            const isActive = tab.id === active;
            return (
              <Link
                key={tab.id}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ${
                  isActive
                    ? "border border-cyan-200/30 bg-cyan-300 text-slate-950 shadow-[0_14px_30px_rgba(103,232,249,0.25)]"
                    : "border border-white/12 bg-white/5 text-slate-200 hover:-translate-y-0.5 hover:border-cyan-200/30 hover:bg-cyan-300/10 hover:text-cyan-100"
                }`}
                href={tab.href}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {children}
      </div>
    </main>
  );
}
