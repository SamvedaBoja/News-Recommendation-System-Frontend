"use client";

import { useState } from "react";
import {
  getRecommendations,
  getUserHistory,
  getUserProfile,
  getCategories,
  Recommendation,
  Article,
} from "@/lib/api";
import { ArticleCard } from "./ArticleCard";

export function UserRecommendations() {
  const [userId,       setUserId]       = useState("U13740");
  const [topK,         setTopK]         = useState(10);
  const [category,     setCategory]     = useState("");
  const [recs,         setRecs]         = useState<Recommendation[]>([]);
  const [history,      setHistory]      = useState<Article[]>([]);
  const [topCat,       setTopCat]       = useState("");
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState("");
  const [historyOpen,  setHistoryOpen]  = useState(false);
  const [categories,   setCategories]   = useState<string[]>([]);
  const [hasSearched,  setHasSearched]  = useState(false);

  async function handleSearch() {
    if (!userId.trim()) return;
    setLoading(true);
    setError("");
    setHasSearched(true);
    try {
      const [recData, histData, profData, catData] = await Promise.all([
        getRecommendations(userId.trim(), topK, category),
        getUserHistory(userId.trim(), 5),
        getUserProfile(userId.trim()),
        getCategories(),
      ]);
      setRecs(recData.recommendations);
      setHistory(histData.history);
      setTopCat(profData.top_category);
      setCategories(catData.categories);
    } catch (e: any) {
      setError(e.message ?? "Something went wrong");
      setRecs([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-1">
        Personalised Recommendations
      </h2>
      <p className="text-slate-500 text-sm mb-5">
        Enter a user ID to see recommendations based on their reading history.
      </p>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-5">
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. U13740"
          className="flex-1 min-w-48 h-10 px-3 text-sm rounded-lg
                     border border-slate-200 bg-white
                     focus:outline-none focus:ring-2
                     focus:ring-indigo-300 focus:border-indigo-500
                     text-slate-900 placeholder-slate-400"
        />
        <div className="flex items-center gap-2 bg-white border
                        border-slate-200 rounded-lg px-3 h-10">
          <span className="text-slate-500 text-xs whitespace-nowrap">
            Results
          </span>
          <input
            type="number"
            min={5} max={20}
            value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="w-12 text-sm text-center focus:outline-none
                       text-slate-900 bg-transparent"
          />
        </div>
        {categories.length > 0 && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 px-3 text-sm rounded-lg border border-slate-200
                       bg-white focus:outline-none focus:ring-2
                       focus:ring-indigo-300 focus:border-indigo-500
                       text-slate-700"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}
        <button
          onClick={handleSearch}
          disabled={loading}
          className="h-10 px-5 bg-indigo-600 hover:bg-indigo-700
                     disabled:opacity-50 text-white text-sm font-medium
                     rounded-lg transition-colors shadow-sm
                     shadow-indigo-200 whitespace-nowrap"
        >
          {loading ? "Loading..." : "🔍 Get Recommendations"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700
                        rounded-lg px-4 py-3 text-sm mb-4">
          {error}
        </div>
      )}

      {/* Empty state */}
      {!hasSearched && !loading && (
        <div className="flex flex-col items-center justify-center
                        py-20 text-center">
          <div className="w-20 h-20 bg-indigo-50 rounded-full
                          flex items-center justify-center text-4xl mb-4">
            📰
          </div>
          <h3 className="text-slate-700 font-semibold text-base mb-1">
            Enter a User ID to get started
          </h3>
          <p className="text-slate-400 text-sm">
            Try{" "}
            {["U13740", "U53319", "U10045"].map((u, i) => (
              <span key={u}>
                <button
                  onClick={() => { setUserId(u); }}
                  className="text-indigo-500 hover:underline font-medium"
                >
                  {u}
                </button>
                {i < 2 ? ", " : ""}
              </span>
            ))}
          </p>
        </div>
      )}

      {/* Results */}
      {recs.length > 0 && (
        <>
          {/* History expander */}
          <div className="bg-white border border-slate-200
                          rounded-xl mb-3 overflow-hidden">
            <button
              onClick={() => setHistoryOpen(!historyOpen)}
              className="w-full flex items-center justify-between
                         px-5 py-3.5 text-sm font-medium
                         text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <span>
                📚 {userId}'s Reading History
                ({history.length} recent articles shown)
              </span>
              <span className="text-slate-400 transition-transform duration-200"
                    style={{ transform: historyOpen
                             ? "rotate(90deg)" : "rotate(0deg)" }}>
                ›
              </span>
            </button>
            {historyOpen && (
              <div className="border-t border-slate-100 px-5 py-3 space-y-2">
                {history.map((art) => (
                  <div key={art.news_id}
                       className="flex items-start gap-2 text-sm">
                    <span className="inline-flex items-center px-2 py-0.5
                                     rounded-full text-xs font-semibold
                                     uppercase bg-slate-100 text-slate-600
                                     shrink-0 mt-0.5">
                      {art.category}
                    </span>
                    <span className="text-slate-700">{art.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Top category banner */}
          {topCat && (
            <div className="bg-indigo-50 border-l-4 border-indigo-500
                            rounded-r-lg px-4 py-2.5 mb-4 text-sm
                            text-indigo-800 font-medium">
              Top interest category:{" "}
              <span className="uppercase font-bold">{topCat}</span>
            </div>
          )}

          {/* Success count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-emerald-700 bg-emerald-50
                          border border-emerald-200 rounded-full
                          px-3 py-1 font-medium">
              Showing {recs.length} recommendations for{" "}
              <strong>{userId}</strong>
            </p>
            <p className="text-xs text-slate-400">
              Scored in &lt;0.3s
            </p>
          </div>

          {/* Cards */}
          <div className="space-y-3">
            {recs.map((rec, i) => (
              <ArticleCard key={rec.news_id} rec={rec} index={i + 1} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
