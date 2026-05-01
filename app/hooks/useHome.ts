"use client";

import { useEffect, useMemo, useState } from "react";
import { Post } from "@/types";
import { postService } from "@/lib/services/postService";
import { searchService } from "@/lib/services/searchService";
import { stripHtml } from "@/lib/utils/stripHtml";

export function useHome() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [keywords, setKeywords] = useState<Array<{ keyword: string; count: number }>>([]);
  const [noticePosts, setNoticePosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts([...postService.getApproved()].reverse());
    setNoticePosts(postService.getByCategory("공지사항").slice(0, 3));
    setKeywords(searchService.getTop(5));
  }, []);

  function handleSearch() {
    const q = search.trim();
    if (q) searchService.record(q);
    setKeywords(searchService.getTop(5));
  }

  function applyKeyword(kw: string) {
    setSearch(kw);
    searchService.record(kw);
    setKeywords(searchService.getTop(5));
  }

  const filteredPosts = useMemo(() => {
    if (!search.trim()) return posts;
    const q = search.toLowerCase();
    return posts.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        stripHtml(p.content || "").toLowerCase().includes(q) ||
        p.nickname?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }, [posts, search]);

  return {
    posts,
    search,
    setSearch,
    handleSearch,
    applyKeyword,
    filteredPosts,
    keywords,
    noticePosts,
  };
}
