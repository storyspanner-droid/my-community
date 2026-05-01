"use client";

const INTEREST_OPTIONS = [
  "게임", "의료정보", "인테리어DIY", "비즈니스", "코인/투자", "마케팅", "공지사항",
];

type Props = {
  selected: string[];
  onToggle: (item: string) => void;
};

export default function InterestSelector({ selected, onToggle }: Props) {
  return (
    <div className="mb-5">
      <p className="text-sm text-gray-500 mb-2">
        관심분야 <span className="text-gray-400">(선택, 복수 가능)</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {INTEREST_OPTIONS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onToggle(item)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition
              ${selected.includes(item)
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}