"use client";

import { useEffect, useState } from "react";
import {
  getLiveRecommendations,
  getLiveTrending,
  getLiveStats,
  refreshLiveNews,
  LiveRecommendation,
  LiveArticle,
  LiveStats,
} from "@/lib/api";
import { LiveArticleCard } from "./LiveArticleCard";
import { CategoryBadge } from "./CategoryBadge";

const LIVE_CATEGORIES = [
  "news", "sports", "technology", "finance", "entertainment", "health",
];

function timeAgo(isoString: string): string {
  if (!isoString || isoString === "never") return isoString;
  try {
    const diffMs = Date.now() - new Date(isoString).getTime();
    const m = Math.floor(diffMs / 60_000);
    const h = Math.floor(diffMs / 3_600_000);
    if (h >= 24) return `${Math.floor(h / 24)}d ago`;
    if (h  >  0) return `${h}h ago`;
    if (m  >  0) return `${m}m ago`;
    return "just now";
  } catch {
    return isoString;
  }
}

export function LiveRecommendations() {
  const [interests,   setInterests]   = useState("technology, AI, sports");
  const [topK,        setTopK]        = useState(10);
  const [category,    setCategory]    = useState("");
  const [recs,        setRecs]        = useState<LiveRecommendation[]>([]);
  const [trending,    setTrending]    = useState<LiveArticle[]>([]);
  const [stats,       setStats]       = useState<LiveStats | null>(null);
  const [loading,     setLoading]     = useState(false);
  const [refreshing,  setRefreshing]  = useState(false);
  const [error,       setError]       = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Fetch stats + trending on mount
  useEffect(() => {
    Promise.all([getLiveStats(), getLiveTrending(6)])
      .then(([s, t]) => {
        setStats(s);
        setTrending(t.trending);
      })
      .catch(() => {/* backend may not be up yet */});
  }, []);

  async function handleRefresh() {
    setRefreshing(true);
    setError("");
    try {
      await refreshLiveNews();
      const [s, t] = await Promise.all([getLiveStats(), getLiveTrending(6)]);
      setStats(s);
      setTrending(t.trending);
    } catch (e: any) {
      setError(e.message ?? "Refresh failed");
    } finally {
      setRefreshing(false);
    }
  }

  async function handleSearch() {
    const trimmed = interests.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    setHasSearched(true);
    try {
      const data = await getLiveRecommendations(trimmed, topK, category);
      setRecs(data.recommendations);
    } catch (e: any) {
      setError(e.message ?? "Something went wrong");
      setRecs([]);
    } finally {
      setLoading(false);
    }
  }

  const hasResults       = recs.length > 0;
  const emptyAfterSearch = hasSearched && !loading && recs.length === 0 && !error;

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            📡 Real-Time News
            <span className="inline-flex items-center gap-1 text-xs font-medium
                             text-emerald-700 bg-emerald-50 border border-emerald-200
                             px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              LIVE
            </span>
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Enter your interests and get personalized recommendations from today&apos;s news.
          </p>
        </div>

        {/* Live stats pill */}
        {stats && (
          <div className="text-right shrink-0 ml-4">
            <p className="text-xs text-slate-500 font-medium">
              {stats.live_articles} articles cached
            </p>
            <p className="text-xs text-slate-400">
              Updated {timeAgo(stats.last_updated)}
            </p>
          </div>
        )}
      </div>

      {/* Auto-diversity info banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg
                      px-4 py-2.5 mb-5 text-xs text-emerald-700 flex items-start gap-2">
        <span className="text-base leading-none shrink-0">🎯</span>
        <span>
          <strong>Auto-diversity always on</strong> — no single category will exceed 35% of
          results. Your feed is balanced automatically.
        </span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-5">

        {/* Interests input */}
        <input
          type="text"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. cricket, AI, stock market, elections"
          className="flex-1 min-w-64 h-10 px-3 text-sm rounded-lg
                     border border-slate-200 bg-white
                     focus:outline-none focus:ring-2
                     focus:ring-emerald-300 focus:border-emerald-500
                     text-slate-900 placeholder-slate-400"
        />

        {/* Results count */}
        <div className="flex items-center gap-2 bg-white border
                        border-slate-200 rounded-lg px-3 h-10">
          <span className="text-slate-500 text-xs whitespace-nowrap">Results</span>
          <input
            type="number"
            min={5} max={20}
            value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="w-12 text-sm text-center focus:outline-none
                       text-slate-900 bg-transparent"
          />
        </div>

        {/* Category filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 px-3 text-sm rounded-lg border border-slate-200
                     bg-white focus:outline-none focus:ring-2
                     focus:ring-emerald-300 focus:border-emerald-500
                     text-slate-700"
        >
          <option value="">All categories</option>
          {LIVE_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Refresh button */}
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          title="Re-fetch latest articles from NewsAPI"
          className="h-10 px-4 bg-white border border-slate-200
                     hover:bg-slate-50 disabled:opacity-50
                     text-slate-600 text-sm font-medium
                     rounded-lg transition-colors whitespace-nowrap"
        >
          {refreshing ? "Refreshing…" : "🔄 Refresh News"}
        </button>

        {/* Search button */}
        <button
          onClick={handleSearch}
          disabled={loading}
          className="h-10 px-5 bg-emerald-600 hover:bg-emerald-700
                     disabled:opacity-50 text-white text-sm font-medium
                     rounded-lg transition-colors shadow-sm
                     shadow-emerald-200 whitespace-nowrap"
        >
          {loading ? "Loading…" : "🔍 Get Recommendations"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700
                        rounded-lg px-4 py-3 text-sm mb-4">
          {error}
        </div>
      )}

      {/* Empty state before first search */}
      {!hasSearched && !loading && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-20 h-20 bg-emerald-50 rounded-full
                          flex items-center justify-center text-4xl mb-4">
            📡
          </div>
          <h3 className="text-slate-700 font-semibold text-base mb-1">
            What are you interested in today?
          </h3>
          <p className="text-slate-400 text-sm max-w-xs">
            Type your interests above — comma-separated topics like{" "}
            <button
              onClick={() => setInterests("AI, technology, startups")}
              className="text-emerald-600 hover:underline font-medium"
            >
              AI, technology, startups
            </button>{" "}
            or{" "}
            <button
              onClick={() => setInterests("cricket, football, Olympics")}
              className="text-emerald-600 hover:underline font-medium"
            >
              cricket, football, Olympics
            </button>
          </p>
        </div>
      )}

      {/* No results */}
      {emptyAfterSearch && (
        <div className="flex flex-col items-center justify-center py-14 text-center
                        bg-white border border-slate-200 rounded-xl">
          <div className="w-16 h-16 bg-slate-50 rounded-full
                          flex items-center justify-center text-3xl mb-3">
            🔎
          </div>
          <h3 className="text-slate-700 font-semibold text-base mb-1">
            No recommendations found
          </h3>
          <p className="text-slate-400 text-sm max-w-sm">
            {category
              ? `No live articles matched "${category}" for your interests. Try clearing the category filter.`
              : "No articles matched those interests. Try refreshing the news feed or different topics."}
          </p>
          {category && (
            <button
              onClick={() => { setCategory(""); handleSearch(); }}
              className="mt-4 text-sm text-emerald-600 hover:underline font-medium"
            >
              ✕ Clear category filter and retry
            </button>
          )}
        </div>
      )}

      {/* Results */}
      {hasResults && (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-emerald-700 bg-emerald-50
                          border border-emerald-200 rounded-full
                          px-3 py-1 font-medium">
              {recs.length} recommendations for{" "}
              <strong>{interests}</strong>
            </p>
            <span className="text-xs bg-emerald-50 text-emerald-600
                             border border-emerald-200 px-2 py-0.5
                             rounded-full font-medium">
              🎯 Diversity applied
            </span>
          </div>
          <div className="space-y-3">
            {recs.map((rec, i) => (
              <LiveArticleCard key={rec.news_id} rec={rec} index={i + 1} />
            ))}
          </div>
        </>
      )}

      {/* Live Trending */}
      {trending.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-base font-bold text-slate-800">
              🔥 Trending Right Now
            </h3>
            <span className="text-xs text-slate-400 font-medium">
              sorted by recency · auto-refreshed
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {trending.map((art, i) => (
              <a
                key={art.news_id}
                href={art.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-slate-200 rounded-xl p-4
                           hover:border-emerald-400 hover:shadow-md
                           transition-all duration-200 group block"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-3xl font-bold text-slate-100
                                   group-hover:text-emerald-100 transition-colors
                                   leading-none select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <CategoryBadge category={art.category} />
                </div>
                <h4 className="font-semibold text-slate-900 text-sm
                               leading-snug mb-2 group-hover:text-emerald-700
                               transition-colors">
                  {art.title}
                </h4>
                {art.abstract && (
                  <p className="text-slate-500 text-xs line-clamp-2 mb-3">
                    {art.abstract}
                  </p>
                )}
                <div className="flex items-center justify-between
                                border-t border-slate-100 pt-2.5 text-xs">
                  <span className="text-slate-400">
                    {art.source && `📰 ${art.source}`}
                  </span>
                  <span className="font-semibold text-amber-600
                                   bg-amber-50 px-2 py-0.5 rounded-full">
                    🕐 {art.trend_score.toFixed(3)}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
