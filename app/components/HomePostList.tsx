import Link from "next/link";
import { Post } from "@/types";
import HomePostCard from "./HomePostCard";

type Props = { posts: Post[] };

export default function HomePostList({ posts }: Props) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-gray-900">최신 포털 글</h2>
          <p className="mt-0.5 text-sm text-gray-400">승인된 글을 최신순으로 보여줍니다.</p>
        </div>
        <Link href="/community" className="text-sm text-blue-500 hover:text-blue-400 transition">
          글 더보기 →
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {posts.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <p className="text-3xl mb-3">📭</p>
            <p>아직 표시할 글이 없습니다.</p>
          </div>
        ) : (
          posts.slice(0, 12).map((post) => <HomePostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
}
