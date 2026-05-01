"use client";

import { useState } from "react";

export type LoginErrors = {
  id?: string;
  pw?: string;
};

export function useLoginValidate() {
  const [errors, setErrors] = useState<LoginErrors>({});

  function validate(id: string, pw: string): boolean {
    const newErrors: LoginErrors = {};
    if (!id.trim()) newErrors.id = "아이디를 입력해주세요.";
    if (!pw.trim()) newErrors.pw = "비밀번호를 입력해주세요.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function clearError(field: keyof LoginErrors) {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return { errors, validate, clearError };
}