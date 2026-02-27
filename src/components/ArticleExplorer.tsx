"use client";

import { useState } from "react";
import { Article, SimilarArticle, getSimilar } from "@/lib/api";
import { SimilarCard } from "./SimilarCard";

export function ArticleExplorer() {
  const [newsId, setNewsId] = useState("N55528");
  const [topK, setTopK] = useState(8);
  const [query, setQuery] = useState<Article | null>(null);
  const [similar, setSimilar] = useState<SimilarArticle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!newsId.trim()) return;
    setLoading(true);
    setError("");
    try {
      const data = await getSimilar(newsId.trim(), topK);
      setQuery(data.query);
      setSimilar(data.similar);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Failed to fetch similar articles";
      setError(message);
      setQuery(null);
      setSimilar([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-1">Article Explorer</h2>
      <p className="text-slate-500 text-sm mb-5">
        Enter a news ID to retrieve semantically similar articles from the corpus.
      </p>

      <div className="flex flex-wrap gap-3 mb-5">
        <input
          type="text"
          value={newsId}
          onChange={(e) => setNewsId(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. N55528"
          className="flex-1 min-w-56 h-10 px-3 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500 text-slate-900 placeholder-slate-400"
        />
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 h-10">
          <span className="text-slate-500 text-xs whitespace-nowrap">Results</span>
          <input
            type="number"
            min={4}
            max={20}
            value={topK}
            onChange={(e) => setTopK(Number(e.target.value))}
            className="w-12 text-sm text-center focus:outline-none text-slate-900 bg-transparent"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading}
          className="h-10 px-5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-indigo-200 whitespace-nowrap"
        >
          {loading ? "Loading..." : "🔎 Find Similar"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-4">
          {error}
        </div>
      )}

      {!query && !loading && !error && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-4xl mb-4">
            🔍
          </div>
          <h3 className="text-slate-700 font-semibold text-base mb-1">Search an article ID</h3>
          <p className="text-slate-400 text-sm">Try IDs like N55528, N45640, or N27433</p>
        </div>
      )}

      {query && (
        <>
          <div className="bg-white border border-slate-200 rounded-xl p-4 mb-4">
            <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wide">Query article</p>
            <h3 className="font-semibold text-slate-900 text-base mb-1">{query.title}</h3>
            <p className="text-slate-500 text-sm">
              <span className="font-mono text-xs text-slate-400 mr-2">{query.news_id}</span>
              {query.category}
            </p>
          </div>

          <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1 font-medium inline-block mb-4">
            Found {similar.length} similar articles
          </p>

          <div className="grid grid-cols-2 gap-4">
            {similar.map((article, i) => (
              <SimilarCard key={`${article.news_id}-${i}`} article={article} index={i + 1} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
