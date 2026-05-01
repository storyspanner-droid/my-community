"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/services/authService";

export function useLogin() {
  const router = useRouter();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  function handleLogin() {
    if (!id.trim() || !pw.trim()) {
      alert("아이디와 비밀번호를 입력해주세요.");
      return;
    }
    const result = authService.login(id, pw);
    alert(result.message);
    if (result.success) router.push("/");
  }

  return { id, setId, pw, setPw, handleLogin };
}
