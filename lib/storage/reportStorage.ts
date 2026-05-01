import { Report } from "@/types";

const KEY = "reports";

export const reportStorage = {
  getAll(): Report[] {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },
  save(reports: Report[]): void {
    localStorage.setItem(KEY, JSON.stringify(reports));
  },
  add(report: Report): void {
    const reports = this.getAll();
    reports.push(report);
    this.save(reports);
  },
  hasUserReported(postId: string, userId: string): boolean {
    return this.getAll().some(
      (r) => r.postId === postId && r.reporterId === userId
    );
  },
  updateStatus(id: number, status: string): void {
    this.save(this.getAll().map((r) => (r.id === id ? { ...r, status } : r)));
  },
  remove(id: number): void {
    this.save(this.getAll().filter((r) => r.id !== id));
  },
};
