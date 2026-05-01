"use client";

import { RefObject, useRef } from "react";

export function useWriteEditor(editorRef: RefObject<HTMLDivElement>) {
  const savedRange = useRef<Range | null>(null);

  function saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
    }
  }

  function exec(cmd: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(cmd, false, value ?? undefined);
  }

  function execWithRestore(cmd: string, value?: string) {
    editorRef.current?.focus();
    if (savedRange.current) {
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(savedRange.current);
    }
    document.execCommand(cmd, false, value ?? undefined);
  }

  return {
    saveSelection,
    bold: () => exec("bold"),
    underline: () => exec("underline"),
    strikeThrough: () => exec("strikeThrough"),
    alignLeft: () => exec("justifyLeft"),
    alignCenter: () => exec("justifyCenter"),
    alignRight: () => exec("justifyRight"),
    setTextColor: (color: string) => execWithRestore("foreColor", color),
    setTextBgColor: (color: string) => execWithRestore("hiliteColor", color),
  };
}
