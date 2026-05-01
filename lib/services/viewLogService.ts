import { ViewLog } from "@/types";
import { viewLogStorage } from "@/lib/storage/viewLogStorage";
import { authService } from "./authService";

export const viewLogService = {
  record(postId: number, authorId: string): void {
    const user = authService.getCurrentUser();
    let viewerBirthYear: number | undefined;
    if (user?.birth) {
      viewerBirthYear = parseInt(user.birth.slice(0, 4), 10);
    }
    const log: ViewLog = {
      id: Date.now(),
      postId,
      authorId,
      viewedAt: new Date().toISOString(),
      viewerBirthYear,
    };
    viewLogStorage.add(log);
  },

  getByAuthorId(authorId: string): ViewLog[] {
    return viewLogStorage.getByAuthorId(authorId);
  },

  getDailyViews(authorId: string, days = 7): Array<{ date: string; count: number }> {
    const logs = this.getByAuthorId(authorId);
    return Array.from({ length: days }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (days - 1 - i));
      const date = d.toISOString().slice(0, 10);
      return { date, count: logs.filter((l) => l.viewedAt.startsWith(date)).length };
    });
  },

  getWeeklyViews(authorId: string, weeks = 4): Array<{ label: string; count: number }> {
    const logs = this.getByAuthorId(authorId);
    return Array.from({ length: weeks }, (_, i) => {
      const end = new Date();
      end.setDate(end.getDate() - i * 7);
      const start = new Date(end);
      start.setDate(start.getDate() - 6);
      const startStr = start.toISOString().slice(0, 10);
      const endStr = end.toISOString().slice(0, 10);
      const count = logs.filter((l) => {
        const d = l.viewedAt.slice(0, 10);
        return d >= startStr && d <= endStr;
      }).length;
      return { label: `${startStr.slice(5)} ~`, count };
    }).reverse();
  },

  getMonthlyViews(authorId: string, months = 6): Array<{ label: string; count: number }> {
    const logs = this.getByAuthorId(authorId);
    return Array.from({ length: months }, (_, i) => {
      const d = new Date();
      d.setMonth(d.getMonth() - (months - 1 - i));
      const label = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}`;
      const count = logs.filter((l) => l.viewedAt.startsWith(label.replace(".", "-"))).length;
      return { label, count };
    });
  },

  getAgeStats(authorId: string): Array<{ bracket: string; count: number }> {
    const logs = this.getByAuthorId(authorId).filter((l) => l.viewerBirthYear);
    const brackets: Record<string, number> = {
      "10대": 0, "20대": 0, "30대": 0, "40대": 0, "50대+": 0,
    };
    const currentYear = new Date().getFullYear();
    logs.forEach((l) => {
      const age = currentYear - l.viewerBirthYear!;
      if (age < 20) brackets["10대"]++;
      else if (age < 30) brackets["20대"]++;
      else if (age < 40) brackets["30대"]++;
      else if (age < 50) brackets["40대"]++;
      else brackets["50대+"]++;
    });
    return Object.entries(brackets).map(([bracket, count]) => ({ bracket, count }));
  },
};
