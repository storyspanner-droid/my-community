type Props = {
  category: string;
  charCount: number;
};

export default function WriteFooter({ category, charCount }: Props) {
  return (
    <div className="px-10 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
      <span className="text-xs text-gray-400">
        카테고리: <span className="font-semibold text-blue-600">{category}</span>
        <span className="ml-3 text-yellow-600 font-medium">· 관리자 승인 후 게시됩니다</span>
      </span>
      <span className="text-xs text-gray-400">{charCount}자</span>
    </div>
  );
}
