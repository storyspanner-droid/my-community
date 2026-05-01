"use client";

import Link from "next/link";
import { Post } from "@/types";

type Keyword = { keyword: string; count: number };

type Props = {
  keywords: Keyword[];
  noticePosts: Post[];
  onKeywordClick: (kw: string) => void;
};

export default function HomeSidebar({ keywords, noticePosts, onKeywordClick }: Props) {
  return (
    <aside className="space-y-4">
      {/* 공지사항 + 실시간 키워드 통합 카드 */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* 공지사항 */}
        <div className="px-5 pt-5 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-black text-gray-900">📢 공지사항</h3>
            <Link href="/notice" className="text-xs text-blue-500 hover:text-blue-400">
              전체보기
            </Link>
          </div>
          {noticePosts.length === 0 ? (
            <p className="text-sm text-gray-400">등록된 공지가 없습니다.</p>
          ) : (
            <ul className="space-y-2">
              {noticePosts.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/posts/${p.id}`}
                    className="block text-sm text-gray-700 truncate hover:text-blue-600 transition"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 실시간 키워드 */}
        <div className="px-5 py-4">
          <h3 className="mb-3 font-black text-gray-900">🔥 실시간 키워드</h3>
          {keywords.length === 0 ? (
            <p className="text-sm text-gray-400">검색 기록이 없습니다.</p>
          ) : (
            <div className="space-y-2">
              {keywords.map((kw, i) => (
                <button
                  key={kw.keyword}
                  onClick={() => onKeywordClick(kw.keyword)}
                  className="flex w-full items-center gap-3 rounded-xl bg-gray-50 px-4 py-2.5 text-left hover:bg-blue-50 transition"
                >
                  <span className="w-5 text-center text-sm font-black text-blue-500">{i + 1}</span>
                  <span className="flex-1 text-sm text-gray-800">{kw.keyword}</span>
                  <span className="text-xs text-gray-400">{kw.count}회</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 포털 안내 */}
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h3 className="mb-2 font-black text-blue-800">포털 안내</h3>
        <p className="text-sm leading-6 text-blue-700">
          다양한 주제를 한곳에서 탐색하고, 깔끔한 정보 중심으로 정리되는 포털을 목표로 합니다.
        </p>
      </div>
    </aside>
  );
}
