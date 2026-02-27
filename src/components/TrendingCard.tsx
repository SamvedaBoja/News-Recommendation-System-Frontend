import { Recommendation } from "@/lib/api";
import { CategoryBadge } from "./CategoryBadge";

interface Props {
  rec   : Recommendation;
  index : number;
}

export function TrendingCard({ rec, index }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5
                    hover:border-indigo-400 hover:shadow-md
                    transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <span className="text-4xl font-bold text-slate-100
                         group-hover:text-indigo-100 transition-colors
                         leading-none select-none">
          {String(index).padStart(2, "0")}
        </span>
        <CategoryBadge category={rec.category} />
      </div>
      <h3 className="font-semibold text-slate-900 text-sm
                     leading-snug mb-2">
        {rec.title}
      </h3>
      {rec.abstract && (
        <p className="text-slate-500 text-xs line-clamp-2 mb-3">
          {rec.abstract}
        </p>
      )}
      <div className="flex items-center justify-between
                      border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-400 uppercase
                         tracking-wide font-medium">
          🕐 Trend Score
        </span>
        <span className="text-sm font-semibold text-amber-600
                         bg-amber-50 px-2 py-0.5 rounded-full">
          {rec.final_score.toFixed(4)}
        </span>
      </div>
    </div>
  );
}
