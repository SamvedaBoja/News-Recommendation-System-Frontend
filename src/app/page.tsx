"use client";

import { useState } from "react";
import { UserRecommendations } from "@/components/UserRecommendations";
import { Trending } from "@/components/Trending";
import { ArticleExplorer } from "@/components/ArticleExplorer";
import { LiveRecommendations } from "@/components/LiveRecommendations";

type Mode = "research" | "live";

const RESEARCH_TABS = [
  { id: "recommend", label: "👤 User Recommendations" },
  { id: "trending",  label: "🌟 Cold Start / Trending" },
  { id: "explorer",  label: "🔍 Article Explorer" },
];

export default function Home() {
  const [mode,      setMode]      = useState<Mode>("research");
  const [activeTab, setActiveTab] = useState("recommend");

  return (
    <div>
      {/* Mode toggle */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 text-xs font-medium">
          <button
            onClick={() => setMode("research")}
            className={`px-4 py-2 rounded-md transition-all duration-150
              ${mode === "research"
                ? "bg-white shadow text-indigo-700 font-semibold"
                : "text-slate-500 hover:text-slate-700"}`}
          >
            🔬 Research Mode
          </button>
          <button
            onClick={() => setMode("live")}
            className={`px-4 py-2 rounded-md transition-all duration-150
              ${mode === "live"
                ? "bg-white shadow text-emerald-700 font-semibold"
                : "text-slate-500 hover:text-slate-700"}`}
          >
            📡 Live Mode
          </button>
        </div>

        {/* Mode description */}
        <p className="text-xs text-slate-400 italic">
          {mode === "research"
            ? "MIND-small dataset · Nov 2019 · 51k articles"
            : "NewsAPI · real-time articles · auto-refreshed"}
        </p>
      </div>

      {/* Live mode */}
      {mode === "live" && <LiveRecommendations />}

      {/* Research mode */}
      {mode === "research" && (
        <>
          <div className="flex gap-1 border-b border-slate-200 mb-6">
            {RESEARCH_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-medium transition-all duration-150
                  ${activeTab === tab.id
                    ? "border-b-2 border-indigo-600 text-indigo-600 -mb-px"
                    : "text-slate-500 hover:text-slate-800"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "recommend" && <UserRecommendations />}
          {activeTab === "trending"  && <Trending />}
          {activeTab === "explorer"  && <ArticleExplorer />}
        </>
      )}
    </div>
  );
}
