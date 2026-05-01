"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Post } from "@/types";
import { postService } from "@/lib/services/postService";
import { authService } from "@/lib/services/authService";
import Header from "./Header";

type Props = {
  category: string;
  title: string;
  description: string;
};

export default function CategoryPage({ category, title, description }: Props) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [tab, setTab] = useState<"latest" | "popular">("latest");
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    setPosts(postService.getByCategory(category));
    const user = authService.getCurrentUser();
    setUserName(user ? user.nickname || user.id : null);
  }, [category]);

  const latestPosts = useMemo(() => [...posts].reverse(), [posts]);

  const popularPosts = useMemo(
    () => [...posts].sort((a, b) => (b.views || 0) - (a.views || 0)),
    [posts]
  );

  const currentPosts = tab === "latest" ? latestPosts : popularPosts;

  return (
    <div className="min-h-screen bg-[#05070c] text-white">
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-black mb-2">{title}</h1>
          <p className="text-gray-400">{description}</p>
          {userName && (
            <p className="mt-1 text-sm text-blue-400">{userName}님 환영합니다</p>
          )}
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setTab("latest")}
            className={`px-5 py-2 rounded-full text-sm font-bold ${
              tab === "latest" ? "bg-blue-600" : "bg-gray-900 text-gray-300"
            }`}
          >
            최신순
          </button>
          <button
            onClick={() => setTab("popular")}
            className={`px-5 py-2 rounded-full text-sm font-bold ${
              tab === "popular" ? "bg-blue-600" : "bg-gray-900 text-gray-300"
            }`}
          >
            인기글
          </button>
        </div>

        <div className="space-y-4">
          {currentPosts.length === 0 ? (
            <div className="text-center text-gray-500 py-20">
              아직 글이 없습니다.
            </div>
          ) : (
            currentPosts.map((post, index) => (
              <div key={post.id}>
                <Link href={`/posts/${post.id}`}>
                  <div className="grid grid-cols-[80px_1fr_100px] gap-4 p-5 bg-gray-900 rounded-xl hover:bg-gray-800 transition">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                        {(post.nickname || "익").slice(0, 1)}
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-lg mb-1">{post.title}</div>
                      <div className="text-sm text-gray-400 line-clamp-2">
                        {post.content}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        조회 {post.views || 0}
                      </div>
                    </div>

                    <div className="bg-gray-700 rounded-lg flex items-center justify-center text-xs">
                      썸네일
                    </div>
                  </div>
                </Link>

                {(index + 1) % 3 === 0 && (
                  <div className="p-6 bg-blue-900/20 border border-blue-900/40 rounded-xl text-center text-sm text-gray-300">
                    광고 영역 (네이티브 광고 자리)
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
