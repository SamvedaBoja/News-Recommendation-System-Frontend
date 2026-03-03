"use client";

import { useState } from "react";
import { getTrending, Recommendation } from "@/lib/api";
import { TrendingCard } from "./TrendingCard";

export function Trending() {
  const [topK,    setTopK]    = useState(10);
  const [recs,    setRecs]    = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [shown,   setShown]   = useState(false);

  async function handleFetch() {
    setLoading(true);
    setShown(true);
    try {
      const data = await getTrending(topK);
      setRecs(data.trending);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-1">
        Trending Right Now
      </h2>
      <p className="text-slate-500 text-sm mb-5">
        Articles ranked by time-decay trend score · MIND dataset ·
        No external API — purely from training data.
      </p>

      {/* Controls */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white border
                        border-slate-200 rounded-lg px-3 h-10">
          <span className="text-slate-500 text-xs">Results</span>
          <input
            type="number"
            min={5} max={20}
            value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="w-12 text-sm text-center focus:outline-none
                       text-slate-900 bg-transparent"
          />
        </div>
        <button
          onClick={handleFetch}
          disabled={loading}
          className="h-10 px-5 bg-indigo-600 hover:bg-indigo-700
                     disabled:opacity-50 text-white text-sm font-medium
                     rounded-lg transition-colors shadow-sm
                     shadow-indigo-200"
        >
          {loading ? "Loading..." : "🌟 Show Trending Now"}
        </button>
      </div>

      {/* ── Info banner — always visible ─────────────────────────── */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg
                      px-4 py-2.5 mb-5 text-xs text-amber-800
                      flex items-start gap-2">
        <span className="text-sm leading-none shrink-0 mt-0.5">ℹ️</span>
        <span>
          <strong>About these results:</strong> Trending scores are computed
          from MIND dataset timestamps (Nov 2019). Results are consistent
          across sessions because the dataset is static — in a live deployment
          this list would refresh hourly from a real-time news feed.
        </span>
      </div>

      {/* ── Empty state (before first fetch) ─────────────────────── */}
      {!shown && !loading && (
        <div className="flex flex-col items-center justify-center
                        py-20 text-center">
          <div className="w-20 h-20 bg-amber-50 rounded-full
                          flex items-center justify-center text-4xl mb-4">
            🌟
          </div>
          <h3 className="text-slate-700 font-semibold text-base mb-1">
            See what&apos;s trending
          </h3>
          <p className="text-slate-400 text-sm">
            Click the button above to load trending articles
          </p>
        </div>
      )}

      {/* ── Grid ─────────────────────────────────────────────────── */}
      {recs.length > 0 && (
        <>
          <p className="text-sm text-emerald-700 bg-emerald-50
                        border border-emerald-200 rounded-full
                        px-3 py-1 font-medium inline-block mb-4">
            Top {recs.length} trending articles · ranked by time-decay score
          </p>
          <div className="grid grid-cols-2 gap-4">
            {recs.map((rec, i) => (
              <TrendingCard key={rec.news_id} rec={rec} index={i + 1} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
