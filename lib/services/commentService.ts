import { Comment } from "@/types";
import { commentStorage } from "@/lib/storage/commentStorage";

export const commentService = {
  getByPost(postId: string): Comment[] {
    return commentStorage.getByPostId(postId);
  },

  getByUserId(userId: string): Comment[] {
    return commentStorage.getAll().filter((c) => c.userId === userId);
  },

  add(postId: string, content: string, userId: string): Comment {
    const comment: Comment = {
      id: Date.now(),
      postId: Number(postId),
      content,
      userId,
    };
    commentStorage.add(comment);
    return comment;
  },
};
