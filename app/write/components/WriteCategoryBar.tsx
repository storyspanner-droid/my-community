"use client";

import { WRITE_CATEGORIES, WriteCategory } from "@/lib/constants/categories";

type Props = {
  category: WriteCategory;
  onCategoryChange: (c: WriteCategory) => void;
};

export default function WriteCategoryBar({ category, onCategoryChange }: Props) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
        카테고리 선택
      </p>
      <div className="flex flex-wrap gap-2">
        {WRITE_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onCategoryChange(c)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              category === c
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
