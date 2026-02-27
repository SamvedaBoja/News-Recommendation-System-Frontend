import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./global.css";
import { Sidebar } from "@/components/Sidebar";
import { TopNav } from "@/components/TopNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NewsIQ — Hybrid News Recommender",
  description: "Hybrid news recommendation using semantic embeddings, knowledge graph, and trend scoring on MIND-small",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen overflow-hidden">
          {/* Fixed Sidebar */}
          <Sidebar />
          {/* Main area */}
          <div className="flex flex-col flex-1 overflow-hidden">
            <TopNav />
            <main className="flex-1 overflow-y-auto bg-[#F8F9FC] px-8 py-6">
              <div className="max-w-4xl mx-auto">
                {children}
              </div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
