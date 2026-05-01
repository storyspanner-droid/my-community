const COUNTS_KEY = "likes";
const LIKED_KEY = "likedPosts";

export const likeStorage = {
  getCounts(): Record<string, number> {
    return JSON.parse(localStorage.getItem(COUNTS_KEY) || "{}");
  },
  getLikedPosts(): string[] {
    return JSON.parse(localStorage.getItem(LIKED_KEY) || "[]");
  },
  saveCounts(counts: Record<string, number>): void {
    localStorage.setItem(COUNTS_KEY, JSON.stringify(counts));
  },
  saveLikedPosts(postIds: string[]): void {
    localStorage.setItem(LIKED_KEY, JSON.stringify(postIds));
  },
  getCount(postId: string): number {
    return this.getCounts()[postId] || 0;
  },
  isLiked(postId: string): boolean {
    return this.getLikedPosts().includes(postId);
  },
};
