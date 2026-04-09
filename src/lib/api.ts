const API_BASE = "http://localhost:8000";

export interface Recommendation {
  news_id        : string;
  title          : string;
  category       : string;
  abstract       : string;
  final_score    : number;
  semantic_score : number;
  kg_score       : number;
  trend_score    : number;
  explanation    : string;
}

export interface Article {
  news_id  : string;
  title    : string;
  category : string;
  abstract : string;
}

export interface SimilarArticle extends Article {
  similarity: number;
}

export interface Stats {
  total_articles  : number;
  users_indexed   : number;
  kg_nodes        : number;
  kg_edges        : number;
  transe_entities : number;
  evaluation: {
    hybrid_auc : number;
    kg_auc     : number;
    hybrid_mrr : number;
    ndcg5      : number;
  };
}

export async function getStats(): Promise<Stats> {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

export async function getCategories(): Promise<{ categories: string[] }> {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

export async function getRecommendations(
  userId  : string,
  topK    : number  = 10,
  category: string  = "",
  diverse : boolean = false
): Promise<{ user_id: string; recommendations: Recommendation[] }> {
  const params = new URLSearchParams({ top_k: topK.toString() });
  if (category) params.append("category", category);
  if (diverse)  params.append("diverse",  "true");
  const res = await fetch(`${API_BASE}/recommend/${userId}?${params}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail ?? "User not found");
  }
  return res.json();
}

export async function getUserHistory(
  userId: string,
  limit : number = 5
): Promise<{ user_id: string; history: Article[] }> {
  const res = await fetch(`${API_BASE}/user/${userId}/history?limit=${limit}`);
  if (!res.ok) throw new Error("User not found");
  return res.json();
}

export async function getUserProfile(userId: string): Promise<{
  user_id          : string;
  top_category     : string;
  category_weights : Record<string, number>;
  entity_count     : number;
}> {
  const res = await fetch(`${API_BASE}/user/${userId}/profile`);
  if (!res.ok) throw new Error("User not found");
  return res.json();
}

export async function getTrending(
  topK: number = 10
): Promise<{ trending: Recommendation[] }> {
  const res = await fetch(`${API_BASE}/trending?top_k=${topK}`);
  if (!res.ok) throw new Error("Failed to fetch trending");
  return res.json();
}

// ── Live / Real-time types ────────────────────────────────────────────────────

export interface LiveArticle {
  news_id     : string;
  title       : string;
  category    : string;
  abstract    : string;
  source      : string;
  url         : string;
  published_at: string;
  trend_score : number;
}

export interface LiveRecommendation extends LiveArticle {
  final_score    : number;
  semantic_score : number;
  kg_score       : number;
  explanation    : string;
}

export interface LiveStats {
  live_articles: number;
  last_updated : string;
}

export async function getLiveRecommendations(
  interests: string,
  topK     : number = 10,
  category : string = ""
): Promise<{ interests: string[]; recommendations: LiveRecommendation[] }> {
  const params = new URLSearchParams({ interests, top_k: topK.toString() });
  if (category) params.append("category", category);
  const res = await fetch(`${API_BASE}/live/recommend?${params}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail ?? "Failed to fetch live recommendations");
  }
  return res.json();
}

export async function getLiveTrending(
  topK: number = 10
): Promise<{ trending: LiveArticle[] }> {
  const res = await fetch(`${API_BASE}/live/trending?top_k=${topK}`);
  if (!res.ok) throw new Error("Failed to fetch live trending");
  return res.json();
}

export async function refreshLiveNews(): Promise<{ status: string; article_count: number }> {
  const res = await fetch(`${API_BASE}/live/refresh`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to refresh live news");
  return res.json();
}

export async function getLiveStats(): Promise<LiveStats> {
  const res = await fetch(`${API_BASE}/live/stats`);
  if (!res.ok) throw new Error("Failed to fetch live stats");
  return res.json();
}

export async function getSimilar(
  newsId: string,
  topK  : number = 10
): Promise<{ query: Article; similar: SimilarArticle[] }> {
  const res = await fetch(`${API_BASE}/similar/${newsId}?top_k=${topK}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail ?? "Article not found");
  }
  return res.json();
}
