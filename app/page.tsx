import Link from "next/link";

const modules = [
  {
    href: "/ads",
    title: "Ad Spy",
    icon: "📡",
    description:
      "Search Facebook's Ad Library for competitor ads in your market. Track what treatments they're promoting and how they're positioning their offers.",
    cta: "Open Ad Spy",
    color: "from-emerald-900/40 to-zinc-900",
  },
  {
    href: "/trends",
    title: "Trend Watch",
    icon: "📈",
    description:
      "See real-time Google search interest for key aesthetics treatments across Perth and WA. Spot rising demand before your competitors do.",
    cta: "View Trends",
    color: "from-sky-900/40 to-zinc-900",
  },
  {
    href: "/competitors",
    title: "Competitor Monitor",
    icon: "🔍",
    description:
      "Keep tabs on clinics in your space. Quickly jump to their ad activity, search trends, and public Facebook ad profiles in one click.",
    cta: "Track Competitors",
    color: "from-violet-900/40 to-zinc-900",
  },
  {
    href: "/ads",
    title: "Signal Feed",
    icon: "⚡",
    description:
      "Coming soon — a unified feed combining ad activity, trending searches, and competitor moves into one daily intelligence digest.",
    cta: "Coming soon",
    color: "from-zinc-800/60 to-zinc-900",
    disabled: true,
  },
];

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-zinc-100 tracking-tight mb-3">
          Clinic Intelligence
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl">
          Market intelligence for aesthetics clinic owners in Western Australia.
          Track competitors, monitor ad activity, and spot treatment trends
          before they peak.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {modules.map((mod) => (
          <div
            key={mod.title}
            className={`relative rounded-xl border border-zinc-800 bg-gradient-to-br ${mod.color} p-6 flex flex-col gap-4 ${mod.disabled ? "opacity-60" : ""}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{mod.icon}</span>
              <h2 className="text-xl font-semibold text-zinc-100">
                {mod.title}
              </h2>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed flex-1">
              {mod.description}
            </p>
            {mod.disabled ? (
              <span className="inline-block text-sm text-zinc-500 font-medium">
                {mod.cta}
              </span>
            ) : (
              <Link
                href={mod.href}
                className="inline-block self-start rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm px-4 py-2 transition-colors"
              >
                {mod.cta} →
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <h3 className="text-zinc-300 font-semibold mb-2">About this tool</h3>
        <p className="text-zinc-500 text-sm leading-relaxed">
          Clinic Intel pulls public data from the Facebook Ad Library and Google
          Trends to give aesthetics clinic owners a competitive edge. No logins
          or sign-ups required for core features — Meta Ad data requires a
          free Facebook Developer access token to activate live results.
        </p>
      </div>
    </div>
  );
}
