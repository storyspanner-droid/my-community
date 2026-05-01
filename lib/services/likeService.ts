import { likeStorage } from "@/lib/storage/likeStorage";

export const likeService = {
  getCount(postId: string): number {
    return likeStorage.getCount(postId);
  },

  isLiked(postId: string): boolean {
    return likeStorage.isLiked(postId);
  },

  getTotalLikesForPosts(postIds: string[]): number {
    const counts = likeStorage.getCounts();
    return postIds.reduce((sum, id) => sum + (counts[id] || 0), 0);
  },

  toggle(postId: string): { count: number; liked: boolean } {
    const counts = likeStorage.getCounts();
    let likedPosts = likeStorage.getLikedPosts();
    const currentlyLiked = likedPosts.includes(postId);
    let count = counts[postId] || 0;

    if (currentlyLiked) {
      count = Math.max(0, count - 1);
      likedPosts = likedPosts.filter((id) => id !== postId);
    } else {
      count += 1;
      likedPosts.push(postId);
    }

    counts[postId] = count;
    likeStorage.saveCounts(counts);
    likeStorage.saveLikedPosts(likedPosts);

    return { count, liked: !currentlyLiked };
  },
};
