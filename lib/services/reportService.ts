import { Report } from "@/types";
import { reportStorage } from "@/lib/storage/reportStorage";

export const reportService = {
  getAll(): Report[] {
    return reportStorage.getAll();
  },

  add(
    postId: string,
    reason: string,
    reporter: string,
    reporterId: string
  ): void {
    const report: Report = {
      id: Date.now(),
      postId,
      reason,
      reporter,
      reporterId,
      createdAt: new Date().toISOString(),
      status: "대기",
    };
    reportStorage.add(report);
  },

  hasUserReported(postId: string, userId: string): boolean {
    return reportStorage.hasUserReported(postId, userId);
  },

  updateStatus(id: number, status: string): void {
    reportStorage.updateStatus(id, status);
  },

  remove(id: number): void {
    reportStorage.remove(id);
  },
};
