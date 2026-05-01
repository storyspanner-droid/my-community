import { User } from "@/types";
import { userStorage } from "@/lib/storage/userStorage";

export const userService = {
  getAll(): User[] {
    return userStorage.getAll();
  },

  register(
    data: Omit<User, "level" | "status" | "role" | "createdAt">
  ): { success: boolean; message: string } {
    const users = userStorage.getAll();
    if (users.find((u) => u.id === data.id)) {
      return { success: false, message: "이미 존재하는 아이디입니다." };
    }
    if (users.find((u) => u.nickname === data.nickname)) {
      return { success: false, message: "이미 존재하는 닉네임입니다." };
    }
    userStorage.add({
      ...data,
      level: 1,
      status: "정상",
      role: "user",
      createdAt: new Date().toISOString(),
    });
    return { success: true, message: "회원가입 완료!" };
  },

  adjustLevel(id: string, delta: number): void {
    const user = userStorage.findById(id);
    if (!user) return;
    userStorage.update({
      ...user,
      level: Math.min(5, Math.max(1, user.level + delta)),
    });
  },

  toggleBlock(id: string): void {
    const user = userStorage.findById(id);
    if (!user) return;
    userStorage.update({
      ...user,
      status: user.status === "정지" ? "정상" : "정지",
    });
  },

  remove(id: string): void {
    userStorage.remove(id);
  },
};
