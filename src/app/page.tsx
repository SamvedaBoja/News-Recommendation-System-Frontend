"use client";

import { useState } from "react";
import { UserRecommendations } from "@/components/UserRecommendations";
import { Trending } from "@/components/Trending";
import { ArticleExplorer } from "@/components/ArticleExplorer";

const TABS = [
  { id: "recommend", label: "👤 User Recommendations" },
  { id: "trending",  label: "🌟 Cold Start / Trending" },
  { id: "explorer",  label: "🔍 Article Explorer" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("recommend");

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 border-b border-slate-200 mb-6">
        {TABS.map((tab) => (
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

      {/* Tab content */}
      {activeTab === "recommend" && <UserRecommendations />}
      {activeTab === "trending"  && <Trending />}
      {activeTab === "explorer"  && <ArticleExplorer />}
    </div>
  );
}
