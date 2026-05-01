"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Post, Comment } from "@/types";
import { postService } from "@/lib/services/postService";
import { commentService } from "@/lib/services/commentService";
import { likeService } from "@/lib/services/likeService";
import { reportService } from "@/lib/services/reportService";
import { authService } from "@/lib/services/authService";

export function usePostDetail() {
  const { id } = useParams();
  const router = useRouter();
  const postId = String(id);

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [userNickname, setUserNickname] = useState<string | null>(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const updated = postService.incrementViews(postId);
    setPost(updated || null);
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
    if (!userId) { alert("로그인 후 댓글을 작성할 수 있습니다."); return; }
    if (authService.isBlocked(userId)) { alert("정지된 회원은 댓글을 작성할 수 없습니다."); return; }
    if (!commentText.trim()) { alert("댓글을 입력해주세요."); return; }
    const newComment = commentService.add(postId, commentText, userNickname || userId);
    setComments((prev) => [...prev, newComment]);
    setCommentText("");
  }

  function toggleLike() {
    if (!userId) { alert("로그인 후 좋아요를 누를 수 있습니다."); return; }
    if (authService.isBlocked(userId)) { alert("정지된 회원은 좋아요를 누를 수 없습니다."); return; }
    const result = likeService.toggle(postId);
    setLikes(result.count);
    setLiked(result.liked);
  }

  function reportPost() {
    if (!userId) { alert("로그인 후 신고할 수 있습니다."); return; }
    if (authService.isBlocked(userId)) { alert("정지된 회원은 신고할 수 없습니다."); return; }
    if (reportService.hasUserReported(postId, userId)) { alert("이미 신고한 게시글입니다."); return; }
    const reason = prompt("신고 사유를 입력해주세요");
    if (!reason) return;
    reportService.add(postId, reason, userNickname || userId, userId);
    alert("신고가 접수되었습니다.");
  }

  return { post, comments, commentText, setCommentText, userId, likes, liked, addComment, toggleLike, reportPost, router };
}
