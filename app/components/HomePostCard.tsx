import Link from "next/link";
import { Post } from "@/types";
import { stripHtml } from "@/lib/utils/stripHtml";

const AVATAR_COLORS = [
  "bg-blue-500", "bg-violet-500", "bg-emerald-500",
  "bg-rose-500", "bg-amber-500", "bg-cyan-500",
];

type Props = { post: Post };

export default function HomePostCard({ post }: Props) {
  const initial = (post.nickname || "익명").slice(0, 1);
  const color = AVATAR_COLORS[post.id % AVATAR_COLORS.length];
  const preview = stripHtml(post.content || "");

  return (
    <Link
      href={`/posts/${post.id}`}
      className="flex items-start gap-4 border-b border-gray-100 px-6 py-5 hover:bg-gray-50 transition last:border-b-0"
    >
      {/* 아바타 */}
      <div className={`flex-shrink-0 h-10 w-10 rounded-full ${color} flex items-center justify-center text-white font-bold text-sm`}>
        {initial}
      </div>

      {/* 본문 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-gray-800">{post.nickname || "익명"}</span>
          <span className="text-xs text-gray-400">·</span>
          <span className="text-xs text-blue-500 font-medium">{post.category}</span>
          <span className="text-xs text-gray-400">·</span>
          <span className="text-xs text-gray-400">조회 {post.views || 0}</span>
        </div>
        <p className="text-base font-bold text-gray-900 truncate mb-1">{post.title}</p>
        <p className="text-sm text-gray-500 line-clamp-2 leading-6">{preview}</p>
      </div>

      {/* 썸네일 */}
      <div className="flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
        {post.thumbnailUrl ? (
          <img src={post.thumbnailUrl} alt="썸네일" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>
    </Link>
  );
}
