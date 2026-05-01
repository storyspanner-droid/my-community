import { Post } from "@/types";
import { postStorage } from "@/lib/storage/postStorage";
import { viewLogService } from "./viewLogService";

export const postService = {
  getAll(): Post[] {
    return postStorage.getAll();
  },

  getApproved(): Post[] {
    return postStorage.getAll().filter((p) => p.status === "승인");
  },

  getByCategory(category: string): Post[] {
    return this.getApproved().filter((p) => p.category === category);
  },

  getById(id: string): Post | undefined {
    return postStorage.findById(id);
  },

  create(
    data: Omit<Post, "id" | "createdAt" | "views">,
    prepend = false
  ): Post {
    const post: Post = {
      ...data,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      views: 0,
    };
    if (prepend) {
      const posts = postStorage.getAll();
      postStorage.save([post, ...posts]);
    } else {
      postStorage.add(post);
    }
    return post;
  },

  incrementViews(id: string): Post | undefined {
    const post = postStorage.findById(id);
    if (!post) return undefined;
    const updated = { ...post, views: (post.views || 0) + 1 };
    postStorage.update(updated);
    viewLogService.record(post.id, post.userId);
    return updated;
  },

  approve(id: string): void {
    const post = postStorage.findById(id);
    if (post) postStorage.update({ ...post, status: "승인" });
  },

  remove(id: string): void {
    postStorage.remove(id);
  },
};
