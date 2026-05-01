import { searchStorage } from "@/lib/storage/searchStorage";

export const searchService = {
  record(keyword: string): void {
    if (keyword.trim()) searchStorage.record(keyword.trim());
  },
  getTop(n = 5): Array<{ keyword: string; count: number }> {
    return searchStorage.getTop(n);
  },
};
