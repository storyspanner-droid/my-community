"use client";

type Props = {
  onBold: () => void;
  onUnderline: () => void;
  onStrikeThrough: () => void;
  onAlignLeft: () => void;
  onAlignCenter: () => void;
  onAlignRight: () => void;
  onTextColor: (color: string) => void;
  onTextBgColor: (color: string) => void;
  onSaveSelection: () => void;
};

export default function EditorToolbar({
  onBold,
  onUnderline,
  onStrikeThrough,
  onAlignLeft,
  onAlignCenter,
  onAlignRight,
  onTextColor,
  onTextBgColor,
  onSaveSelection,
}: Props) {
  function btn(
    label: React.ReactNode,
    onClick: () => void,
    title?: string,
    extraClass = ""
  ) {
    return (
      <button
        type="button"
        title={title}
        onMouseDown={(e) => {
          e.preventDefault();
          onClick();
        }}
        className={`px-2.5 py-1.5 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 transition select-none ${extraClass}`}
      >
        {label}
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-0.5 px-4 py-2 border-b border-gray-100 bg-gray-50/60">
      {/* 정렬 */}
      {btn(
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
        </svg>,
        onAlignLeft,
        "왼쪽 정렬"
      )}
      {btn(
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M7 12h10M4 18h16" />
        </svg>,
        onAlignCenter,
        "가운데 정렬"
      )}
      {btn(
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M9 12h11M4 18h16" />
        </svg>,
        onAlignRight,
        "오른쪽 정렬"
      )}

      <div className="w-px h-5 bg-gray-200 mx-1" />

      {/* 서식 */}
      {btn(<strong>B</strong>, onBold, "굵게")}
      {btn(<span className="underline">U</span>, onUnderline, "밑줄")}
      {btn(<span className="line-through">S</span>, onStrikeThrough, "취소선")}

      <div className="w-px h-5 bg-gray-200 mx-1" />

      {/* 글자색 */}
      <label
        title="글자색"
        onMouseDown={(e) => {
          e.preventDefault();
          onSaveSelection();
        }}
        className="relative flex items-center gap-1 px-2.5 py-1.5 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 cursor-pointer transition select-none"
      >
        <span className="text-sm font-bold leading-none" style={{ textDecoration: "underline 2px solid" }}>A</span>
        <input
          type="color"
          defaultValue="#000000"
          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
          onChange={(e) => onTextColor(e.target.value)}
        />
      </label>

      {/* 글자 배경색 */}
      <label
        title="글자 배경색"
        onMouseDown={(e) => {
          e.preventDefault();
          onSaveSelection();
        }}
        className="relative flex items-center gap-1 px-2.5 py-1.5 rounded text-sm font-medium text-gray-600 hover:bg-gray-100 cursor-pointer transition select-none"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="15" width="18" height="3" rx="1" />
          <path d="M12 3L6 13h12L12 3z" />
        </svg>
        <input
          type="color"
          defaultValue="#ffff00"
          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
          onChange={(e) => onTextBgColor(e.target.value)}
        />
      </label>
    </div>
  );
}
