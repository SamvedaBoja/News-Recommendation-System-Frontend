import { Recommendation } from "@/lib/api";
import { CategoryBadge } from "./CategoryBadge";
import { ScoreBar } from "./ScoreBar";

interface Props {
  rec   : Recommendation;
  index : number;
}

export function ArticleCard({ rec, index }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6
                    hover:border-indigo-400 hover:shadow-md
                    transition-all duration-200 group">
      <div className="flex items-start justify-between gap-4 mb-3">
        {/* Rank + title */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span className="text-3xl font-bold text-slate-100
                           group-hover:text-indigo-100 transition-colors
                           shrink-0 leading-none mt-1 select-none">
            {String(index).padStart(2, "0")}
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-900 text-base
                           leading-snug mb-1">
              {rec.title}
            </h3>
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
          </div>
        </div>
        {/* Final score */}
        <div className="shrink-0 text-right">
          <div className="text-xs text-slate-400 uppercase
                          tracking-wide mb-1 font-medium">
            Final Score
          </div>
          <div className="text-xl font-bold text-indigo-600">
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
