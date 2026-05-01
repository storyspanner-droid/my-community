import { Comment } from "@/types";

const KEY = "comments";

export const commentStorage = {
  getAll(): Comment[] {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },
  getByPostId(postId: string): Comment[] {
    return this.getAll().filter((c) => String(c.postId) === postId);
  },
  add(comment: Comment): void {
    const comments = this.getAll();
    comments.push(comment);
    localStorage.setItem(KEY, JSON.stringify(comments));
  },
};
