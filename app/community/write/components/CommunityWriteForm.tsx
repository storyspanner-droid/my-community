"use client";

import { useState } from "react";
import { useCommunityWrite } from "../hooks/useCommunityWrite";
import { WriteCategory } from "@/lib/constants/categories";
import WriteHeader from "./WriteHeader";
import WriteCategoryBar from "./WriteCategoryBar";
import WriteTitleSection from "./WriteTitleSection";
import WriteBodySection from "./WriteBodySection";
import WriteFooter from "./WriteFooter";

export default function CommunityWriteForm() {
  const {
    category, setCategory,
    title, setTitle,
    setContent,
    thumbnailUrl, handleThumbnailUpload, removeThumbnail,
    imageUrl, handleImageUpload, removeImage,
    handleSubmit,
  } = useCommunityWrite();

  const [charCount, setCharCount] = useState(0);

  function handleEditorChange(html: string, count: number) {
    setContent(html);
    setCharCount(count);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <WriteHeader onSubmit={handleSubmit} />

      <main className="max-w-4xl mx-auto px-6 py-8">
        <WriteCategoryBar
          category={category}
          onCategoryChange={(c) => setCategory(c as WriteCategory)}
          onImageUpload={handleImageUpload}
        />

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <WriteTitleSection
            title={title}
            onTitleChange={setTitle}
            thumbnailUrl={thumbnailUrl}
            onThumbnailUpload={handleThumbnailUpload}
            onRemoveThumbnail={removeThumbnail}
          />

          <WriteBodySection
            imageUrl={imageUrl}
            onRemoveImage={removeImage}
            onEditorChange={handleEditorChange}
          />

          <WriteFooter
            category={category}
            thumbnailUrl={thumbnailUrl}
            imageUrl={imageUrl}
            charCount={charCount}
          />
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          작성한 글은 즉시 게시됩니다. 커뮤니티 이용 규칙을 준수해 주세요.
        </p>
      </main>
    </div>
  );
}
