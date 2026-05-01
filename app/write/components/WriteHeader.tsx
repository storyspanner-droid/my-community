"use client";

import Link from "next/link";

type Props = {
  onSubmit: () => void;
};

export default function WriteHeader({ onSubmit }: Props) {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-black text-gray-900">
          스토리슈페너
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="px-5 py-2 rounded-full border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-100 transition"
          >
            취소
          </Link>
          <button
            onClick={onSubmit}
            className="px-6 py-2 rounded-full bg-blue-600 text-white text-sm font-bold hover:bg-blue-500 transition shadow-sm"
          >
            발행 신청
          </button>
        </div>
      </div>
    </header>
  );
}
