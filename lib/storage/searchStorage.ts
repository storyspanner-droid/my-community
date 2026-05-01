const KEY = "searchKeywords";

export const searchStorage = {
  getAll(): Record<string, number> {
    if (typeof window === "undefined") return {};
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  },
  record(keyword: string): void {
    const all = this.getAll();
    all[keyword] = (all[keyword] || 0) + 1;
    localStorage.setItem(KEY, JSON.stringify(all));
  },
  getTop(n: number): Array<{ keyword: string; count: number }> {
    const all = this.getAll();
    return Object.entries(all)
      .sort(([, a], [, b]) => b - a)
      .slice(0, n)
      .map(([keyword, count]) => ({ keyword, count }));
  },
};
