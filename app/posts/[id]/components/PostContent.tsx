import { Post } from "@/types";

type Props = {
  post: Post;
  likes: number;
  liked: boolean;
  onLike: () => void;
  onReport: () => void;
};

export default function PostContent({ post, likes, liked, onLike, onReport }: Props) {
  return (
    <>
      <div className="p-6 border-b border-gray-800">
        <div className="flex justify-between items-center mb-2">
          <div className="text-sm text-blue-400">
            {post.category || "커뮤니티"} · {post.nickname || "익명"}
          </div>
          <button onClick={onReport} className="text-sm text-red-400 hover:text-red-300">신고하기</button>
        </div>
        <h1 className="text-2xl font-bold mb-3">{post.title}</h1>
        {post.content?.startsWith("<") ? (
          <div
            className="text-gray-300 leading-7 prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        ) : (
          <p className="text-gray-300 whitespace-pre-line leading-7">{post.content}</p>
        )}
        <div className="mt-4 text-xs text-gray-500">조회수 {post.views || 0}</div>
      </div>

      <div className="px-6 py-4 border-b border-gray-800 flex items-center gap-3">
        <button
          onClick={onLike}
          className={`text-2xl transition ${liked ? "text-red-500" : "text-gray-400 hover:text-red-400"}`}
        >
          ♥
        </button>
        <span className="text-sm text-gray-300">좋아요 {likes}개</span>
      </div>
    </>
  );
}
