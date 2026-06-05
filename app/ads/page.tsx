"use client";

import { useState, useEffect } from "react";

interface AdObject {
  id: string;
  page_name: string;
  ad_creative_body?: string;
  ad_creative_link_title?: string;
  ad_delivery_start_time?: string;
}

interface AdsResponse {
  ads: AdObject[];
  total: number;
  mock?: boolean;
  error?: string;
  message?: string;
}

const SUGGESTIONS = [
  "Perth Laser Clinic",
  "Clear Skincare Clinics",
  "The Cosmetic Lounge Perth",
  "Skin Lab Perth",
  "CosMedics",
  "Face Plus Medispa",
  "lip filler Perth",
  "Botox Perth",
  "laser hair removal WA",
];

function formatDate(dateStr?: string): string {
  if (!dateStr) return "—";
  try {
    return new Date(dateStr).toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function truncate(text?: string, limit = 160): string {
  if (!text) return "";
  if (text.length <= limit) return text;
  return text.slice(0, limit).trimEnd() + "…";
}

export default function AdsPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AdsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function search(term: string) {
    if (!term.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(
        `/api/ads?q=${encodeURIComponent(term)}&country=AU`
      );
      const data: AdsResponse = await res.json();
      setResult(data);
    } catch {
      setError("Failed to connect to the ad search API. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    search(query);
  }

  // Check connection status on mount
  useEffect(() => {
    // Kick off an empty search to see if we have a token
    fetch("/api/ads?q=&country=AU")
      .then((r) => r.json())
      .then((d: AdsResponse) => {
        if (d.mock) setResult(d);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-100 mb-2">Ad Spy</h1>
        <p className="text-zinc-400">
          Search the Facebook Ad Library for competitor ads running in
          Australia.
        </p>
      </div>

      {/* Connection status */}
      {result?.mock && (
        <div className="mb-6 rounded-xl border border-amber-800/50 bg-amber-950/30 p-4">
          <p className="text-amber-400 font-semibold text-sm mb-1">
            Demo mode — showing sample ads
          </p>
          <p className="text-amber-300/70 text-xs leading-relaxed">
            To enable live results: create a Facebook Developer app, get a User
            Access Token with{" "}
            <code className="bg-amber-900/40 px-1 rounded">ads_read</code>{" "}
            permission, then add{" "}
            <code className="bg-amber-900/40 px-1 rounded">
              META_ACCESS_TOKEN
            </code>{" "}
            to your Vercel environment variables and redeploy.
          </p>
        </div>
      )}

      {/* Search form */}
      <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search competitor name or treatment keyword…"
          className="flex-1 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-100 placeholder-zinc-500 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold text-sm px-5 py-2.5 transition-colors"
        >
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      {/* Suggestions */}
      <div className="mb-8 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => {
              setQuery(s);
              search(s);
            }}
            className="text-xs rounded-full border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 px-3 py-1 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-800/50 bg-red-950/30 p-4 mb-6">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div>
          <p className="text-zinc-500 text-sm mb-4">
            {result.total} ad{result.total !== 1 ? "s" : ""} found
            {result.mock ? " (demo data)" : ""}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.ads.map((ad) => (
              <div
                key={ad.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-zinc-100 font-semibold text-sm leading-snug">
                    {ad.page_name}
                  </p>
                  {ad.ad_delivery_start_time && (
                    <span className="text-zinc-500 text-xs whitespace-nowrap">
                      {formatDate(ad.ad_delivery_start_time)}
                    </span>
                  )}
                </div>
                {ad.ad_creative_body && (
                  <p className="text-zinc-400 text-xs leading-relaxed flex-1">
                    {truncate(ad.ad_creative_body)}
                  </p>
                )}
                {ad.ad_creative_link_title && (
                  <p className="text-emerald-400 text-xs font-medium">
                    {ad.ad_creative_link_title}
                  </p>
                )}
                <a
                  href={`https://www.facebook.com/ads/library/?search_term=${encodeURIComponent(ad.page_name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 hover:text-zinc-300 underline transition-colors"
                >
                  View on Facebook →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
