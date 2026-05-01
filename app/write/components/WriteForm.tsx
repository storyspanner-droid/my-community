"use client";

import { useWrite } from "../hooks/useWrite";
import { WriteCategory } from "@/lib/constants/categories";
import WriteHeader from "./WriteHeader";
import WriteCategoryBar from "./WriteCategoryBar";
import WriteTitleSection from "./WriteTitleSection";
import WriteToolbar from "./WriteToolbar";
import WriteBodySection from "./WriteBodySection";
import WriteFooter from "./WriteFooter";

export default function WriteForm() {
  const {
    category, setCategory,
    title, setTitle,
    content, setContent,
    imageUrl, setImageUrl,
    align, setAlign,
    handleSubmit,
  } = useWrite();

  return (
    <div className="min-h-screen bg-gray-50">
      <WriteHeader onSubmit={handleSubmit} />

      <main className="max-w-4xl mx-auto px-6 py-8">
        <WriteCategoryBar
          category={category}
          onCategoryChange={(c) => setCategory(c as WriteCategory)}
        />

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <WriteTitleSection title={title} onTitleChange={setTitle} />

          <WriteToolbar
            align={align}
            onAlignChange={setAlign}
            imageUrl={imageUrl}
            onImageUrlChange={setImageUrl}
          />

          <WriteBodySection
            content={content}
            onContentChange={setContent}
            align={align}
            imageUrl={imageUrl}
          />

          <WriteFooter category={category} charCount={content.length} />
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          커뮤니티 이용 규칙을 준수해 주세요.
        </p>
      </main>
    </div>
  );
}
