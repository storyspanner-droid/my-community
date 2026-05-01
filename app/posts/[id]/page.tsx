"use client";

import Header from "../../components/Header";
import PostContent from "./components/PostContent";
import CommentSection from "./components/CommentSection";
import { usePostDetail } from "./hooks/usePostDetail";

export default function PostDetailPage() {
  const { post, comments, commentText, setCommentText, userId, likes, liked, addComment, toggleLike, reportPost, router } = usePostDetail();

  if (!post) {
    return (
      <div className="min-h-screen bg-[#05070c] text-white flex items-center justify-center">
        글을 찾을 수 없습니다.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070c] text-white">
      <Header />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
          <PostContent post={post} likes={likes} liked={liked} onLike={toggleLike} onReport={reportPost} />
          <CommentSection
            comments={comments}
            commentText={commentText}
            setCommentText={setCommentText}
            userId={userId}
            onAdd={addComment}
            onBack={() => router.back()}
          />
        </div>
      </main>
    </div>
  );
}
