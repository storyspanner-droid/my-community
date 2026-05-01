"use client";

import { useRef } from "react";

type Props = {
  title: string;
  onTitleChange: (v: string) => void;
  thumbnailUrl: string;
  onThumbnailUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveThumbnail: () => void;
};

export default function WriteTitleSection({
  title,
  onTitleChange,
  thumbnailUrl,
  onThumbnailUpload,
  onRemoveThumbnail,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="px-10 pt-10 pb-6 border-b border-gray-100 flex items-start gap-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onThumbnailUpload}
        className="hidden"
      />

      {/* 제목 */}
      <div className="flex-1">
        <input
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="제목을 입력하세요"
          maxLength={100}
          className="w-full text-3xl font-black text-gray-900 placeholder:text-gray-300 outline-none bg-transparent"
        />
        <div className="mt-3 text-xs text-gray-300">{title.length} / 100</div>
      </div>

      {/* 썸네일 */}
      <div className="flex-shrink-0 self-start">
        {thumbnailUrl ? (
          <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <img
              src={thumbnailUrl}
              alt="썸네일"
              onClick={() => fileInputRef.current?.click()}
              className="block w-auto h-auto max-w-[130px] max-h-[90px] object-contain cursor-pointer"
            />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onRemoveThumbnail(); }}
              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center text-xs hover:bg-black/80 transition"
            >
              ✕
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-28 h-20 rounded-xl border-2 border-dashed border-gray-200 cursor-pointer hover:border-blue-300 transition-all flex flex-col items-center justify-center gap-1 text-gray-300 hover:text-blue-400"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs">썸네일</span>
          </div>
        )}
      </div>
    </div>
  );
}
