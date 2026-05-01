import { User } from "@/types";
import { userStorage } from "@/lib/storage/userStorage";
import { authStorage } from "@/lib/storage/authStorage";

export const authService = {
  login(id: string, pw: string): { success: boolean; message: string; user?: User } {
    const user = userStorage.findById(id);
    if (!user || user.pw !== pw) {
      return { success: false, message: "아이디 또는 비밀번호가 틀렸습니다." };
    }
    if (user.status === "정지") {
      return { success: false, message: "정지된 회원은 로그인할 수 없습니다." };
    }
    authStorage.setUser(user);
    return { success: true, message: "로그인 성공!", user };
  },

  logout(): void {
    authStorage.clear();
  },

  getCurrentUser(): User | null {
    return authStorage.getUser();
  },

  isBlocked(userId: string): boolean {
    const user = userStorage.findById(userId);
    return user?.status === "정지";
  },
};
