import { User } from "@/types";

const KEY = "loginUser";

export const authStorage = {
  getUser(): User | null {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  },
  setUser(user: User): void {
    localStorage.setItem(KEY, JSON.stringify(user));
  },
  clear(): void {
    localStorage.removeItem(KEY);
  },
};
