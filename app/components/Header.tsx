"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authService } from "@/lib/services/authService";
import { User } from "@/types";

export default function Header() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  function handleLogout() {
    authService.logout();
    window.location.reload();
  }

  const displayName = user ? user.nickname || user.id : null;
  const isAdmin = user?.role === "admin";

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black text-blue-600">
          스토리슈페너
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {displayName ? (
            <>
              <span className="text-gray-700 font-medium">
                {displayName}
                {isAdmin && (
                  <span className="ml-1 text-xs text-white bg-blue-600 rounded-full px-2 py-0.5">
                    관리자
                  </span>
                )}
              </span>
              {!isAdmin && (
                <Link
                  href="/mypage"
                  className="text-gray-600 hover:text-blue-600 transition"
                >
                  마이페이지
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-400 transition"
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-600 hover:text-blue-600 transition">
                로그인
              </Link>
              <Link href="/register" className="text-gray-600 hover:text-blue-600 transition">
                회원가입
              </Link>
            </>
          )}

          <Link
            href="/community/write"
            className="rounded-full bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-500 transition shadow-sm"
          >
            글쓰기
          </Link>
        </div>
      </div>
    </header>
  );
}
