"use client";

const BASELINES = [
  { name: "Random",   auc: 0.5000, ours: false },
  { name: "NRMS",     auc: 0.6362, ours: false },
  { name: "Ours ✅",  auc: 0.6461, ours: true  },
  { name: "NAML",     auc: 0.6576, ours: false },
  { name: "UNBERT",   auc: 0.7085, ours: false },
];

const MAX_AUC = 0.7085;

export function Sidebar() {
  return (
    <aside className="w-72 shrink-0 bg-[#F1F5F9] border-r
                      border-slate-200 h-screen overflow-y-auto
                      flex flex-col">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-200">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-indigo-600 text-xl">📰</span>
          <span className="font-bold text-slate-900 text-lg">NewsIQ</span>
        </div>
        <p className="text-slate-400 text-xs">
          Hybrid Recommendation Engine
        </p>
      </div>

      <div className="flex-1 px-5 py-4 space-y-5 text-sm">

        {/* System Stats */}
        <div>
          <p className="text-slate-400 text-xs uppercase
                        tracking-wider font-medium mb-3">
            System Stats
          </p>
          <div className="space-y-2">
            {[
              { icon: "📄", label: "Total articles",   value: "51,282" },
              { icon: "👥", label: "Users indexed",     value: "49,108" },
              { icon: "🕸",  label: "KG nodes",          value: "71,291" },
              { icon: "🔗", label: "TransE entities",   value: "26,904" },
            ].map((s) => (
              <div key={s.label}
                   className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <span>{s.icon}</span>
                  <span className="text-xs">{s.label}</span>
                </span>
                <span className="font-semibold text-slate-800 text-xs">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200" />

        {/* Evaluation Metrics */}
        <div>
          <p className="text-slate-400 text-xs uppercase
                        tracking-wider font-medium mb-3">
            Evaluation
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Hybrid AUC", value: "0.6461", color: "text-indigo-600",  bg: "bg-indigo-50"  },
              { label: "KG AUC",     value: "0.6552", color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Hybrid MRR", value: "0.3677", color: "text-blue-600",    bg: "bg-blue-50"    },
              { label: "NDCG@5",     value: "0.3518", color: "text-amber-600",   bg: "bg-amber-50"   },
            ].map((m) => (
              <div key={m.label}
                   className={`${m.bg} rounded-lg p-2.5 border border-white`}>
                <p className={`font-bold text-base ${m.color}`}>{m.value}</p>
                <p className="text-slate-500 text-xs mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200" />

        {/* Baseline comparison */}
        <div>
          <p className="text-slate-400 text-xs uppercase
                        tracking-wider font-medium mb-3">
            vs Baselines
          </p>
          <div className="space-y-2">
            {BASELINES.map((b) => (
              <div key={b.name}
                   className={`rounded-lg px-2.5 py-1.5 transition-colors
                     ${b.ours
                       ? "bg-indigo-50 border-l-2 border-indigo-500"
                       : ""}`}>
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs font-medium
                    ${b.ours ? "text-indigo-700" : "text-slate-500"}`}>
                    {b.name}
                  </span>
                  <span className={`text-xs font-mono
                    ${b.ours ? "text-indigo-700 font-bold" : "text-slate-400"}`}>
                    {b.auc.toFixed(4)}
                  </span>
                </div>
                <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width    : `${(b.auc / MAX_AUC) * 100}%`,
                      backgroundColor: b.ours ? "#4F46E5" : "#CBD5E1",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-xs mt-2">
            Beats NRMS · 0.012 below NAML
          </p>
        </div>

        <div className="border-t border-slate-200" />

        {/* Fusion Weights */}
        <div>
          <p className="text-slate-400 text-xs uppercase
                        tracking-wider font-medium mb-3">
            Fusion Weights
          </p>

          {/* Research mode */}
          <p className="text-slate-400 text-xs mb-1.5 font-medium">
            🔬 Research (MIND)
          </p>
          <div className="flex h-4 rounded-full overflow-hidden mb-1.5">
            <div className="bg-blue-500"    style={{ width: "60%" }} />
            <div className="bg-emerald-500" style={{ width: "40%" }} />
          </div>
          <div className="flex justify-between text-xs mb-3">
            <span className="text-blue-600 font-medium">Semantic 60%</span>
            <span className="text-emerald-600 font-medium">KG 40%</span>
          </div>

          {/* Live mode */}
          <p className="text-slate-400 text-xs mb-1.5 font-medium">
            📡 Live (NewsAPI)
          </p>
          <div className="flex h-4 rounded-full overflow-hidden mb-1.5">
            <div className="bg-blue-500"    style={{ width: "60%" }} />
            <div className="bg-emerald-500" style={{ width: "30%" }} />
            <div className="bg-amber-400"   style={{ width: "10%" }} />
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-blue-600 font-medium">Sem 60%</span>
            <span className="text-emerald-600 font-medium">KG 30%</span>
            <span className="text-amber-600 font-medium">Trend 10%</span>
          </div>
        </div>

        <div className="border-t border-slate-200" />

        {/* Architecture */}
        <div>
          <p className="text-slate-400 text-xs uppercase
                        tracking-wider font-medium mb-3">
            Architecture
          </p>
          <div className="space-y-3">
            {[
              { n: "1", title: "Candidate Retrieval",
                desc:  "51k articles → Semantic → Top 500" },
              { n: "2", title: "Hybrid Scoring",
                desc:  "KG (4 signals) + Trend computed" },
              { n: "3", title: "Fusion",
                desc:  "0.60 × Semantic + 0.40 × KG" },
              { n: "4", title: "Explanation",
                desc:  "Entity → Category → Fallback" },
            ].map((s, i) => (
              <div key={s.n} className="flex gap-3">
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-5 h-5 rounded-full bg-indigo-100
                                  text-indigo-600 text-xs font-bold
                                  flex items-center justify-center shrink-0">
                    {s.n}
                  </div>
                  {i < 3 && (
                    <div className="w-px flex-1 bg-indigo-100 mt-1" />
                  )}
                </div>
                <div className="pb-3">
                  <p className="text-slate-800 font-medium text-xs">
                    {s.title}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </aside>
  );
}
