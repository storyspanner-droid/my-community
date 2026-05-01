"use client";

import Header from "./components/Header";
import HomeSearch from "./components/HomeSearch";
import HomeCategoryNav from "./components/HomeCategoryNav";
import HomePostList from "./components/HomePostList";
import HomeSidebar from "./components/HomeSidebar";
import { useHome } from "./hooks/useHome";

export default function Home() {
  const {
    search, setSearch, handleSearch, applyKeyword,
    filteredPosts, keywords, noticePosts,
  } = useHome();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-8">
        <HomeSearch value={search} onChange={setSearch} onSearch={handleSearch} />
        <HomeCategoryNav />

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <HomePostList posts={filteredPosts} />
          <HomeSidebar
            keywords={keywords}
            noticePosts={noticePosts}
            onKeywordClick={applyKeyword}
          />
        </section>
      </main>
    </div>
  );
}
