"use client";

import { LiveRecommendation } from "@/lib/api";
import { CategoryBadge } from "./CategoryBadge";
import { ScoreBar } from "./ScoreBar";

interface Props {
  rec   : LiveRecommendation;
  index : number;
}

function timeAgo(isoString: string): string {
  if (!isoString) return "";
  const diffMs = Date.now() - new Date(isoString).getTime();
  const h = Math.floor(diffMs / 3_600_000);
  const m = Math.floor(diffMs / 60_000);
  if (h >= 24) return `${Math.floor(h / 24)}d ago`;
  if (h  >  0) return `${h}h ago`;
  if (m  >  0) return `${m}m ago`;
  return "just now";
}

export function LiveArticleCard({ rec, index }: Props) {
  const ago = timeAgo(rec.published_at);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6
                    hover:border-emerald-400 hover:shadow-md
                    transition-all duration-200 group">
      <div className="flex items-start justify-between gap-4 mb-3">

        {/* Rank + title */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span className="text-3xl font-bold text-slate-100
                           group-hover:text-emerald-100 transition-colors
                           shrink-0 leading-none mt-1 select-none">
            {String(index).padStart(2, "0")}
          </span>
          <div className="flex-1 min-w-0">
            {rec.url ? (
              <a
                href={rec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 text-base
                           leading-snug mb-1 hover:text-emerald-700
                           hover:underline transition-colors block"
              >
                {rec.title}
              </a>
            ) : (
              <h3 className="font-semibold text-slate-900 text-base
                             leading-snug mb-1">
                {rec.title}
              </h3>
            )}
            {rec.abstract && (
              <p className="text-slate-500 text-sm line-clamp-2 mb-2">
                {rec.abstract}
              </p>
            )}
            <div className="flex items-center gap-2 flex-wrap">
              <CategoryBadge category={rec.category} />
              <span className="text-slate-400 text-xs italic">
                💡 {rec.explanation}
              </span>
            </div>
            {/* Source + time */}
            <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-400">
              {rec.source && (
                <>
                  <span className="font-medium text-slate-500">
                    📰 {rec.source}
                  </span>
                  <span>·</span>
                </>
              )}
              {ago && <span>{ago}</span>}
              {rec.url && (
                <>
                  <span>·</span>
                  <a
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 hover:underline"
                  >
                    Read article ↗
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Final score */}
        <div className="shrink-0 text-right">
          <div className="text-xs text-slate-400 uppercase
                          tracking-wide mb-1 font-medium">
            Final Score
          </div>
          <div className="text-xl font-bold text-emerald-600">
            {rec.final_score.toFixed(4)}
          </div>
        </div>
      </div>

      {/* Score bars */}
      <div className="border-t border-slate-100 pt-3 mt-3 space-y-2">
        <ScoreBar label="Semantic" value={rec.semantic_score} color="#3B82F6" />
        <ScoreBar label="KG"       value={rec.kg_score}       color="#059669" />
        <ScoreBar label="Trend"    value={rec.trend_score}    color="#D97706" />
      </div>
    </div>
  );
}
