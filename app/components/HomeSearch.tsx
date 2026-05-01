"use client";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSearch: () => void;
};

export default function HomeSearch({ value, onChange, onSearch }: Props) {
  return (
    <section className="mb-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-10 text-center">
      <p className="mb-2 text-sm font-medium text-blue-500">
        공유한 커뮤니티가 아닌, 정리된 미래형 포털
      </p>
      <h1 className="mb-6 text-4xl font-black text-gray-900">
        지금 여러분의 정보를 검색해 보세요
      </h1>
      <div className="mx-auto flex max-w-2xl overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          placeholder="검색어를 입력하세요"
          className="flex-1 bg-transparent px-5 py-4 outline-none text-gray-800 placeholder:text-gray-400"
        />
        <button
          onClick={onSearch}
          className="bg-blue-600 px-8 font-bold text-white hover:bg-blue-500 transition"
        >
          검색
        </button>
      </div>
    </section>
  );
}
