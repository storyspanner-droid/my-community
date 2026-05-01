"use client";

import { useRef } from "react";
import { WRITE_CATEGORIES, WriteCategory } from "@/lib/constants/categories";

type Props = {
  category: WriteCategory;
  onCategoryChange: (c: WriteCategory) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function WriteCategoryBar({ category, onCategoryChange, onImageUpload }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="mb-6">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
        카테고리 선택
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onImageUpload}
        className="hidden"
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all bg-white border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          사진
        </button>

        <div className="h-5 w-px bg-gray-200" />

        {WRITE_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onCategoryChange(c as WriteCategory)}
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
