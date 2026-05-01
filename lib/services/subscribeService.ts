import { Subscription } from "@/types";
import { subscribeStorage } from "@/lib/storage/subscribeStorage";

export const subscribeService = {
  toggle(subscriberId: string, authorId: string): boolean {
    const all = subscribeStorage.getAll();
    const idx = all.findIndex(
      (s) => s.subscriberId === subscriberId && s.authorId === authorId
    );
    if (idx >= 0) {
      all.splice(idx, 1);
      subscribeStorage.save(all);
      return false;
    }
    const sub: Subscription = {
      id: Date.now(),
      subscriberId,
      authorId,
      createdAt: new Date().toISOString(),
    };
    subscribeStorage.save([...all, sub]);
    return true;
  },

  isSubscribed(subscriberId: string, authorId: string): boolean {
    return subscribeStorage
      .getAll()
      .some((s) => s.subscriberId === subscriberId && s.authorId === authorId);
  },

  getSubscribers(authorId: string): Subscription[] {
    return subscribeStorage.getByAuthorId(authorId);
  },
};
