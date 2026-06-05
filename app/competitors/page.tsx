"use client";

import { useState } from "react";
import Link from "next/link";

const DEFAULT_COMPETITORS = [
  "Perth Laser Clinic",
  "Clear Skincare Clinics WA",
  "The Cosmetic Lounge Perth",
  "Skin Lab Perth",
  "CosMedics",
  "Face Plus Medispa WA",
];

export default function CompetitorsPage() {
  const [competitors, setCompetitors] = useState<string[]>(DEFAULT_COMPETITORS);
  const [newName, setNewName] = useState("");

  function addCompetitor() {
    const name = newName.trim();
    if (!name) return;
    if (competitors.includes(name)) {
      setNewName("");
      return;
    }
    setCompetitors((prev) => [...prev, name]);
    setNewName("");
  }

  function removeCompetitor(name: string) {
    setCompetitors((prev) => prev.filter((c) => c !== name));
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      addCompetitor();
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-100 mb-2">
          Competitor Monitor
        </h1>
        <p className="text-zinc-400">
          Track clinics in your market. Jump straight to their ad activity,
          search trends, or public Facebook ad profile.
        </p>
      </div>

      {/* Add competitor */}
      <div className="mb-8 flex gap-3">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a clinic name…"
          className="flex-1 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-100 placeholder-zinc-500 px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
        />
        <button
          onClick={addCompetitor}
          disabled={!newName.trim()}
          className="rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold text-sm px-5 py-2.5 transition-colors"
        >
          Add
        </button>
      </div>

      {/* Competitor table */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto_auto] items-center gap-x-3 px-6 py-3 border-b border-zinc-800 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
          <span>Clinic</span>
          <span className="hidden sm:block text-right">Search Ads</span>
          <span className="hidden sm:block text-right">Search Trends</span>
          <span className="text-right">Meta Ads</span>
        </div>

        {competitors.length === 0 && (
          <div className="px-6 py-10 text-center text-zinc-500 text-sm">
            No competitors added yet. Type a clinic name above and click Add.
          </div>
        )}

        {competitors.map((clinic, i) => (
          <div
            key={clinic}
            className={`grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto_auto] items-center gap-x-3 gap-y-2 px-6 py-4 ${
              i !== competitors.length - 1 ? "border-b border-zinc-800" : ""
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500/50 flex-shrink-0" />
              <p className="text-zinc-100 text-sm font-medium">{clinic}</p>
            </div>

            {/* Mobile: show all links in a row below */}
            <div className="sm:hidden col-span-2 flex gap-2 flex-wrap">
              <Link
                href={`/ads?q=${encodeURIComponent(clinic)}`}
                className="text-xs rounded-md border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1 transition-colors"
              >
                Ads
              </Link>
              <Link
                href={`/trends?q=${encodeURIComponent(clinic)}`}
                className="text-xs rounded-md border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1 transition-colors"
              >
                Trends
              </Link>
              <a
                href={`https://www.facebook.com/ads/library/?search_term=${encodeURIComponent(clinic)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs rounded-md border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1 transition-colors"
              >
                Meta Ads ↗
              </a>
              <button
                onClick={() => removeCompetitor(clinic)}
                className="text-xs text-zinc-600 hover:text-red-400 px-1 transition-colors"
              >
                Remove
              </button>
            </div>

            {/* Desktop: individual columns */}
            <Link
              href={`/ads?q=${encodeURIComponent(clinic)}`}
              className="hidden sm:inline-flex text-xs rounded-md border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1.5 transition-colors whitespace-nowrap"
            >
              Search Ads
            </Link>
            <Link
              href={`/trends?q=${encodeURIComponent(clinic)}`}
              className="hidden sm:inline-flex text-xs rounded-md border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1.5 transition-colors whitespace-nowrap"
            >
              Search Trends
            </Link>
            <div className="hidden sm:flex items-center gap-2">
              <a
                href={`https://www.facebook.com/ads/library/?search_term=${encodeURIComponent(clinic)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs rounded-md border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1.5 transition-colors whitespace-nowrap"
              >
                View Meta Ads ↗
              </a>
              <button
                onClick={() => removeCompetitor(clinic)}
                className="text-zinc-600 hover:text-red-400 text-xs transition-colors"
                title="Remove"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-zinc-600 text-xs">
        Competitor list is stored in memory only — it resets on page refresh.
        Persistence coming in a future update.
      </p>
    </div>
  );
}
