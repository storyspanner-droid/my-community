"use client";

import { useState } from "react";

type Props = {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  required?: boolean;
  error?: string;
  modalTitle: string;
  modalContent: string;
};

export default function AgreementCheckbox({
  checked, onChange, label, required = false, error, modalTitle, modalContent,
}: Props) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="mb-4">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 accent-blue-500"
        />
        <span className="text-sm text-gray-300">
          {required ? "[필수] " : "[선택] "}{label}
        </span>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="text-xs text-blue-400 underline hover:text-blue-300"
        >
          자세히보기
        </button>
      </div>
      {error && <p className="text-red-400 text-xs mt-1 ml-6">{error}</p>}

      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
            <h2 className="text-lg font-bold mb-4 text-white">{modalTitle}</h2>
            <p className="text-gray-300 text-sm leading-7 whitespace-pre-line">{modalContent}</p>
            <button
              onClick={() => setShowModal(false)}
              className="mt-6 w-full py-3 bg-blue-600 rounded-lg hover:bg-blue-500 font-bold text-white"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}