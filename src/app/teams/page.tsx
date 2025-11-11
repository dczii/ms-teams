import Link from "next/link";
import TeamsClientInitializer from "@/components/teams/TeamsClientInitializer";

export const metadata = {
  title: "Arrived • Teams Tab",
  description: "Teams-optimized surface for the Arrived application.",
};

const highlights = [
  "Runs inside a personal Teams tab.",
  "Initializes the Microsoft Teams JavaScript SDK automatically.",
  "Shares the same build as the public web experience.",
];

export default function TeamsTabPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950/90 p-6 text-white">
      <TeamsClientInitializer />
      <main className="w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-900/70 p-10 shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Arrived</p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight">
          Welcome to the Arrived personal tab in Microsoft Teams
        </h1>
        <p className="mt-4 text-base text-slate-200">
          This surface is rendered within Teams using the same Next.js build you deploy to the web. Use it as your
          entry point for any Teams-specific UI or authentication flow.
        </p>
        <ul className="mt-6 space-y-3 text-base text-slate-100">
          {highlights.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span aria-hidden className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            prefetch={false}
            className="inline-flex items-center justify-center rounded-full bg-white/10 px-5 py-3 font-medium text-white transition hover:bg-white/20"
          >
            Open full site
          </Link>
          <Link
            href="https://learn.microsoft.com/microsoftteams/platform/apps-in-teams-overview"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 font-medium text-white transition hover:border-white"
          >
            Teams app guidance
          </Link>
        </div>
      </main>
    </div>
  );
}
