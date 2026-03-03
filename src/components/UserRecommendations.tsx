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
  const [userId,      setUserId]      = useState("U13740");
  const [topK,        setTopK]        = useState(10);
  const [category,    setCategory]    = useState("");
  const [diverse,     setDiverse]     = useState(false);
  const [recs,        setRecs]        = useState<Recommendation[]>([]);
  const [history,     setHistory]     = useState<Article[]>([]);
  const [topCat,      setTopCat]      = useState("");
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [categories,  setCategories]  = useState<string[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSearch() {
    if (!userId.trim()) return;
    setLoading(true);
    setError("");
    setHasSearched(true);
    try {
      const [recData, histData, profData, catData] = await Promise.all([
        getRecommendations(userId.trim(), topK, category, diverse),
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

  const hasResults    = recs.length > 0;
  const emptyAfterSearch = hasSearched && !loading && recs.length === 0 && !error;

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-1">
        Personalised Recommendations
      </h2>
      <p className="text-slate-500 text-sm mb-5">
        Enter a user ID to see recommendations based on their reading history.
      </p>

      {/* ── Controls ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-3 mb-5">

        {/* User ID */}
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

        {/* Results count */}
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

        {/* Category filter */}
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

        {/* Diverse mode toggle */}
        <label
          className="flex items-center gap-2 cursor-pointer bg-white
                     border border-slate-200 rounded-lg px-3 h-10
                     select-none hover:bg-slate-50 transition-colors"
          title="Diverse Mode: limits any one category to 40% of results"
        >
          <div
            onClick={() => setDiverse(!diverse)}
            className={`w-9 h-5 rounded-full transition-colors duration-200
                        flex items-center px-0.5 shrink-0
                        ${diverse ? "bg-indigo-500" : "bg-slate-200"}`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full shadow-sm
                          transition-transform duration-200
                          ${diverse ? "translate-x-4" : "translate-x-0"}`}
            />
          </div>
          <span className="text-slate-600 text-xs font-medium whitespace-nowrap">
            Diverse
          </span>
        </label>

        {/* Search button */}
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

      {/* Diverse mode info banner */}
      {diverse && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg
                        px-4 py-2.5 mb-4 text-xs text-indigo-700 flex
                        items-start gap-2">
          <span className="text-base leading-none shrink-0">🎯</span>
          <span>
            <strong>Diverse Mode ON</strong> — No single category will exceed
            40% of results. Minority interests (sports, lifestyle, etc.) are
            given a fair chance alongside dominant categories.
          </span>
        </div>
      )}

      {/* ── Error ────────────────────────────────────────────────── */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700
                        rounded-lg px-4 py-3 text-sm mb-4">
          {error}
        </div>
      )}

      {/* ── Initial empty state (before first search) ─────────────── */}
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
                  onClick={() => setUserId(u)}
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

      {/* ── Empty state after search (no results found) ────────────── */}
      {emptyAfterSearch && (
        <div className="flex flex-col items-center justify-center
                        py-14 text-center bg-white border border-slate-200
                        rounded-xl">
          <div className="w-16 h-16 bg-slate-50 rounded-full
                          flex items-center justify-center text-3xl mb-3">
            🔎
          </div>
          <h3 className="text-slate-700 font-semibold text-base mb-1">
            No recommendations found
          </h3>
          <p className="text-slate-400 text-sm max-w-sm">
            {category
              ? `This user has no strong interest in the "${category}" category. 
                 The system found no relevant articles after filtering.`
              : "No articles matched this user's profile. Try a different user ID."}
          </p>
          {category && (
            <button
              onClick={() => { setCategory(""); handleSearch(); }}
              className="mt-4 text-sm text-indigo-600 hover:underline
                         font-medium"
            >
              ✕ Clear category filter and retry
            </button>
          )}
        </div>
      )}

      {/* ── Results ──────────────────────────────────────────────── */}
      {hasResults && (
        <>
          {/* History expander */}
          <div className="bg-white border border-slate-200
                          rounded-xl mb-3 overflow-hidden">
            <button
              onClick={() => setHistoryOpen(!historyOpen)}
              className="w-full flex items-center justify-between
                         px-5 py-3.5 text-sm font-medium text-slate-700
                         hover:bg-slate-50 transition-colors"
            >
              <span>
                📚 {userId}&apos;s Reading History
                ({history.length} recent articles shown)
              </span>
              <span
                className="text-slate-400 transition-transform duration-200
                           text-lg leading-none"
                style={{
                  transform: historyOpen ? "rotate(90deg)" : "rotate(0deg)",
                }}
              >
                ›
              </span>
            </button>
            {historyOpen && (
              <div className="border-t border-slate-100 px-5 py-3 space-y-2">
                {history.map((art) => (
                  <div
                    key={art.news_id}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span
                      className="inline-flex items-center px-2 py-0.5
                                 rounded-full text-xs font-semibold uppercase
                                 bg-slate-100 text-slate-600 shrink-0 mt-0.5"
                    >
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
                            text-indigo-800 font-medium flex items-center
                            justify-between">
              <span>
                Top interest category:{" "}
                <span className="uppercase font-bold">{topCat}</span>
              </span>
              {diverse && (
                <span className="text-xs bg-indigo-100 text-indigo-600
                                 px-2 py-0.5 rounded-full font-medium">
                  🎯 Diversity applied
                </span>
              )}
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
