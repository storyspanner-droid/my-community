"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Post, Comment } from "@/types";
import { postService } from "@/lib/services/postService";
import { commentService } from "@/lib/services/commentService";
import { likeService } from "@/lib/services/likeService";
import { reportService } from "@/lib/services/reportService";
import { authService } from "@/lib/services/authService";

export default function CommunityPostDetailPage() {
  const params = useParams();
  const postId = String(params.id);

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [userNickname, setUserNickname] = useState<string | null>(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setPost(postService.getById(postId) || null);
    setComments(commentService.getByPost(postId));

    const user = authService.getCurrentUser();
    if (user) {
      setUserId(user.id);
      setUserNickname(user.nickname || user.id);
    }

    setLikes(likeService.getCount(postId));
    setLiked(likeService.isLiked(postId));
  }, [postId]);

  function addComment() {
    if (!userId) {
      alert("로그인 후 댓글을 작성할 수 있습니다.");
      return;
    }
    if (authService.isBlocked(userId)) {
      alert("정지된 회원은 댓글을 작성할 수 없습니다.");
      return;
    }
    if (!commentText.trim()) {
      alert("댓글을 입력해주세요.");
      return;
    }
    const newComment = commentService.add(postId, commentText, userNickname || userId);
    setComments((prev) => [...prev, newComment]);
    setCommentText("");
  }

  function toggleLike() {
    if (!userId) {
      alert("로그인 후 좋아요를 누를 수 있습니다.");
      return;
    }
    if (authService.isBlocked(userId)) {
      alert("정지된 회원은 좋아요를 누를 수 없습니다.");
      return;
    }
    const result = likeService.toggle(postId);
    setLikes(result.count);
    setLiked(result.liked);
  }

  function reportPost() {
    if (!userId) {
      alert("로그인 후 신고할 수 있습니다.");
      return;
    }
    if (authService.isBlocked(userId)) {
      alert("정지된 회원은 신고할 수 없습니다.");
      return;
    }
    if (reportService.hasUserReported(postId, userId)) {
      alert("이미 신고한 게시글입니다.");
      return;
    }
    const reason = prompt("신고 사유를 입력해주세요");
    if (!reason) return;
    reportService.add(postId, reason, userNickname || userId, userId);
    alert("신고가 접수되었습니다.");
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-black text-white p-10">
        <h1>글을 찾을 수 없습니다.</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-2xl mx-auto bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">

        <div className="p-5 border-b border-gray-800">
          <div className="flex justify-between items-center mb-2">
            <div className="text-sm text-blue-400">
              작성자: {post.nickname || "알 수 없음"}
            </div>
            <button onClick={reportPost} className="text-sm text-red-400 hover:text-red-300">
              신고하기
            </button>
          </div>
          <h1 className="text-2xl font-bold mb-3">{post.title}</h1>
          <p className="text-gray-300 whitespace-pre-line">{post.content}</p>
        </div>

        <div className="p-5 border-b border-gray-800 flex items-center gap-4">
          <button
            onClick={toggleLike}
            className={`text-2xl ${liked ? "text-red-500" : "text-gray-400 hover:text-red-400"}`}
          >
            ♥
          </button>
          <span className="text-sm text-gray-300">좋아요 {likes}개</span>
        </div>

        <div className="p-5">
          <h2 className="font-bold mb-4">댓글</h2>
          <div className="space-y-3 mb-5">
            {comments.map((item) => (
              <div key={item.id} className="bg-black rounded-xl p-3 border border-gray-800">
                <div className="text-sm text-blue-400 mb-1">{item.userId}</div>
                <p className="text-gray-200">{item.content}</p>
              </div>
            ))}
          </div>

          <textarea
            placeholder={userId ? "댓글을 입력하세요" : "로그인 후 댓글을 작성할 수 있습니다"}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            disabled={!userId}
            className="w-full h-24 bg-black border border-gray-700 rounded-xl p-3 text-white resize-none"
          />

          <button
            onClick={addComment}
            className="mt-3 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500"
          >
            댓글 작성
          </button>
        </div>
      </div>
    </div>
  );
}
