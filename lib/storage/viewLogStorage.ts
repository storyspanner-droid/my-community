import { ViewLog } from "@/types";

const KEY = "viewLogs";

export const viewLogStorage = {
  getAll(): ViewLog[] {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },
  add(log: ViewLog): void {
    const logs = this.getAll();
    logs.push(log);
    localStorage.setItem(KEY, JSON.stringify(logs));
  },
  getByAuthorId(authorId: string): ViewLog[] {
    return this.getAll().filter((l) => l.authorId === authorId);
  },
};
