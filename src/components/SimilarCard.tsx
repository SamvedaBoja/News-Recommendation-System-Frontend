import { SimilarArticle } from "@/lib/api";
import { CategoryBadge } from "./CategoryBadge";

interface Props {
  article : SimilarArticle;
  index   : number;
}

export function SimilarCard({ article, index }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5
                    hover:border-indigo-400 hover:shadow-md
                    transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <CategoryBadge category={article.category} />
        <span className="text-xs font-semibold text-blue-700
                         bg-blue-50 px-2.5 py-0.5 rounded-full
                         font-mono shrink-0 ml-2">
          {article.similarity.toFixed(4)}
        </span>
      </div>
      <h3 className="font-semibold text-slate-900 text-sm
                     leading-snug mb-2">
        {article.title}
      </h3>
      {article.abstract && (
        <p className="text-slate-500 text-xs line-clamp-2">
          {article.abstract}
        </p>
      )}
      <div className="mt-3 pt-2 border-t border-slate-100">
        <span className="text-xs text-slate-300 font-mono">
          {article.news_id}
        </span>
      </div>
    </div>
  );
}
