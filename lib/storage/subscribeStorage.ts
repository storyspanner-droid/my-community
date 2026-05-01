import { Subscription } from "@/types";

const KEY = "subscriptions";

export const subscribeStorage = {
  getAll(): Subscription[] {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },
  save(subs: Subscription[]): void {
    localStorage.setItem(KEY, JSON.stringify(subs));
  },
  getByAuthorId(authorId: string): Subscription[] {
    return this.getAll().filter((s) => s.authorId === authorId);
  },
  getBySubscriberId(subscriberId: string): Subscription[] {
    return this.getAll().filter((s) => s.subscriberId === subscriberId);
  },
};
