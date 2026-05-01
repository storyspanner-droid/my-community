type Props = {
  title: string;
  onTitleChange: (v: string) => void;
};

export default function WriteTitleSection({ title, onTitleChange }: Props) {
  return (
    <div className="px-10 pt-10 pb-6 border-b border-gray-100">
      <input
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="제목을 입력하세요"
        maxLength={100}
        className="w-full text-3xl font-black text-gray-900 placeholder:text-gray-300 outline-none bg-transparent"
      />
      <div className="mt-3 text-xs text-gray-300 text-right">{title.length} / 100</div>
    </div>
  );
}
