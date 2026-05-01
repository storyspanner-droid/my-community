import { User } from "@/types";

const KEY = "users";

export const userStorage = {
  getAll(): User[] {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },
  save(users: User[]): void {
    localStorage.setItem(KEY, JSON.stringify(users));
  },
  findById(id: string): User | undefined {
    return this.getAll().find((u) => u.id === id);
  },
  add(user: User): void {
    const users = this.getAll();
    users.push(user);
    this.save(users);
  },
  update(updated: User): void {
    this.save(this.getAll().map((u) => (u.id === updated.id ? updated : u)));
  },
  remove(id: string): void {
    this.save(this.getAll().filter((u) => u.id !== id));
  },
};
