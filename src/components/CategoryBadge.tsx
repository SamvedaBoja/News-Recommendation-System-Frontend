const STYLES: Record<string, string> = {
    news          : "bg-blue-100    text-blue-800",
    sports        : "bg-emerald-100 text-emerald-800",
    finance       : "bg-amber-100   text-amber-800",
    entertainment : "bg-purple-100  text-purple-800",
    technology    : "bg-green-100   text-green-800",
    health        : "bg-rose-100    text-rose-800",
    lifestyle     : "bg-fuchsia-100 text-fuchsia-800",
    autos         : "bg-orange-100  text-orange-800",
  };
  
  export function CategoryBadge({ category }: { category: string }) {
    const style = STYLES[category.toLowerCase()] ?? "bg-slate-100 text-slate-700";
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full
                        text-xs font-semibold uppercase tracking-wide ${style}`}>
        {category}
      </span>
    );
  }
  