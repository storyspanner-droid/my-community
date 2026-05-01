"use client";

import { useRef } from "react";
import { useWriteEditor } from "../hooks/useWriteEditor";
import EditorToolbar from "./EditorToolbar";

type Props = {
  imageUrl: string;
  onRemoveImage: () => void;
  onEditorChange: (html: string, charCount: number) => void;
};

export default function WriteBodySection({ imageUrl, onRemoveImage, onEditorChange }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const editor = useWriteEditor(editorRef);

  function handleInput() {
    const el = editorRef.current;
    if (!el) return;
    onEditorChange(el.innerHTML, el.innerText.replace(/\n/g, "").length);
  }

  return (
    <>
      <EditorToolbar
        onBold={editor.bold}
        onUnderline={editor.underline}
        onStrikeThrough={editor.strikeThrough}
        onAlignLeft={editor.alignLeft}
        onAlignCenter={editor.alignCenter}
        onAlignRight={editor.alignRight}
        onTextColor={editor.setTextColor}
        onTextBgColor={editor.setTextBgColor}
        onSaveSelection={editor.saveSelection}
      />

      {imageUrl && (
        <div className="px-10 pt-6">
          <div className="relative group inline-block w-full text-center">
            <img
              src={imageUrl}
              alt="본문 이미지"
              className="block mx-auto max-w-full max-h-80"
            />
            <button
              type="button"
              onClick={onRemoveImage}
              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 hover:bg-black/80 transition-opacity"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="px-10 py-8">
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          data-placeholder="내용을 입력하세요. 여기에 공유하고 싶은 이야기를 자유롭게 작성해 보세요."
          onInput={handleInput}
          onBlur={handleInput}
          className="write-editor w-full min-h-[380px] text-gray-800 outline-none leading-8 text-base"
        />
      </div>
    </>
  );
}
