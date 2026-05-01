import { Post } from "@/types";

const KEY = "posts";

export const postStorage = {
  getAll(): Post[] {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },
  save(posts: Post[]): void {
    localStorage.setItem(KEY, JSON.stringify(posts));
  },
  findById(id: string): Post | undefined {
    return this.getAll().find((p) => String(p.id) === id);
  },
  add(post: Post): void {
    const posts = this.getAll();
    posts.push(post);
    this.save(posts);
  },
  update(updated: Post): void {
    this.save(
      this.getAll().map((p) =>
        String(p.id) === String(updated.id) ? updated : p
      )
    );
  },
  remove(id: string): void {
    this.save(this.getAll().filter((p) => String(p.id) !== id));
  },
};
