type Props = {
  category: string;
  thumbnailUrl: string;
  imageUrl: string;
  charCount: number;
};

export default function WriteFooter({ category, thumbnailUrl, imageUrl, charCount }: Props) {
  return (
    <div className="px-10 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
      <span className="text-xs text-gray-400">
        카테고리: <span className="font-semibold text-blue-600">{category}</span>
        {thumbnailUrl && <span className="ml-3">· 썸네일 첨부됨</span>}
        {imageUrl && <span className="ml-3">· 본문 이미지 첨부됨</span>}
      </span>
      <span className="text-xs text-gray-400">{charCount}자</span>
    </div>
  );
}
