import { getTrends, type TrendResult } from "@/lib/trends";

const KEYWORDS = [
  "lip filler Perth",
  "Botox Perth",
  "skin clinic Perth",
  "aesthetics Perth",
  "laser skin WA",
  "medspa Perth",
];

function InterestBar({ value }: { value: number }) {
  const width = Math.max(value, 2);
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 bg-zinc-800 rounded-full h-1.5">
        <div
          className="h-1.5 rounded-full bg-emerald-500"
          style={{ width: `${width}%` }}
        />
      </div>
      <span className="text-zinc-300 text-sm font-mono w-8 text-right">
        {value}
      </span>
    </div>
  );
}

export default async function TrendsPage() {
  let trends: TrendResult[] = [];
  let fetchedAt: string | null = null;
  let globalError: string | null = null;

  try {
    trends = await getTrends(KEYWORDS, "AU-WA");
    fetchedAt = new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Perth",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (e) {
    globalError = e instanceof Error ? e.message : "Unknown error";
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-100 mb-2">Trend Watch</h1>
        <p className="text-zinc-400">
          90-day Google search interest for key aesthetics keywords in WA.
          Scores are relative (0–100).
        </p>
      </div>

      {globalError && (
        <div className="mb-6 rounded-xl border border-red-800/50 bg-red-950/30 p-4">
          <p className="text-red-400 text-sm font-semibold mb-1">
            Trends unavailable
          </p>
          <p className="text-red-300/70 text-xs">{globalError}</p>
        </div>
      )}

      {fetchedAt && (
        <p className="text-zinc-600 text-xs mb-6">
          Last updated: {fetchedAt} AWST
        </p>
      )}

      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_1fr_auto] items-center gap-x-4 gap-y-0 px-6 py-3 border-b border-zinc-800 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
          <span>Keyword</span>
          <span className="text-right">Sparkline (90d)</span>
          <span>Relative interest</span>
          <span className="text-right">Score</span>
        </div>

        {trends.length === 0 && !globalError && (
          <div className="px-6 py-10 text-center text-zinc-500 text-sm">
            No data available. Google Trends may be temporarily unavailable.
          </div>
        )}

        {trends.map((t, i) => (
          <div
            key={t.keyword}
            className={`grid grid-cols-[1fr_auto_1fr_auto] items-center gap-x-4 px-6 py-4 ${
              i !== trends.length - 1 ? "border-b border-zinc-800" : ""
            }`}
          >
            <div>
              <p className="text-zinc-100 text-sm font-medium">{t.keyword}</p>
              {t.error && (
                <p className="text-zinc-600 text-xs mt-0.5">
                  Data unavailable
                </p>
              )}
            </div>
            <span
              className="font-mono text-base text-zinc-400 tracking-tight"
              title="90-day trend sparkline"
            >
              {t.sparkline}
            </span>
            <InterestBar value={t.interest} />
            <span className="text-zinc-300 font-semibold text-sm text-right w-8">
              {t.interest}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 text-zinc-600 text-xs leading-relaxed">
        Data sourced from Google Trends. Scores represent relative search
        interest in the AU-WA region over the past 90 days — 100 is peak
        popularity, 0 means insufficient data. Sparkline shows the trend
        direction across the period.
      </div>
    </div>
  );
}
