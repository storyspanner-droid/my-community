"use client";

const ALIGN_OPTIONS = [
  { value: "left", label: "왼쪽" },
  { value: "center", label: "가운데" },
  { value: "right", label: "오른쪽" },
] as const;

type Align = "left" | "center" | "right";

type Props = {
  align: Align;
  onAlignChange: (v: Align) => void;
  imageUrl: string;
  onImageUrlChange: (v: string) => void;
};

export default function WriteToolbar({ align, onAlignChange, imageUrl, onImageUrlChange }: Props) {
  return (
    <div className="px-10 py-3 border-b border-gray-100 flex items-center gap-4">
      <div className="flex items-center gap-1">
        <span className="text-xs text-gray-400 mr-2">정렬</span>
        {ALIGN_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onAlignChange(opt.value)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              align === opt.value
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="h-4 w-px bg-gray-200" />

      <input
        value={imageUrl}
        onChange={(e) => onImageUrlChange(e.target.value)}
        placeholder="이미지 URL (선택)"
        className="flex-1 text-xs text-gray-600 placeholder:text-gray-300 outline-none bg-transparent"
      />
    </div>
  );
}
