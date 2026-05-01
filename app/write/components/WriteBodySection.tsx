type Align = "left" | "center" | "right";

type Props = {
  content: string;
  onContentChange: (v: string) => void;
  align: Align;
  imageUrl: string;
};

export default function WriteBodySection({ content, onContentChange, align, imageUrl }: Props) {
  const alignClass =
    align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";

  return (
    <>
      {imageUrl && (
        <div className="mx-10 mt-4 overflow-hidden rounded-xl border border-gray-100">
          <img src={imageUrl} alt="미리보기" className="max-h-64 w-full object-cover" />
        </div>
      )}

      <div className="px-10 py-8">
        <textarea
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="내용을 입력하세요. 여기에 공유하고 싶은 이야기를 자유롭게 작성해 보세요."
          className={`w-full min-h-[420px] text-gray-800 placeholder:text-gray-300 outline-none bg-transparent resize-none leading-8 text-base ${alignClass}`}
        />
      </div>
    </>
  );
}
