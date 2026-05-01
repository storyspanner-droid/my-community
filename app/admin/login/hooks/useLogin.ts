"use client";

import { useRouter } from "next/navigation";
import { authService } from "@/lib/services/authService";
import { useLoginForm } from "./useLoginForm";
import { useLoginValidate } from "./useLoginValidate";

export function useLogin() {
  const router = useRouter();
  const form = useLoginForm();
  const { errors, validate, clearError } = useLoginValidate();

  function handleLogin() {
    if (!validate(form.id, form.pw)) return;
    const result = authService.login(form.id, form.pw);
    alert(result.message);
    if (result.success) router.push("/");
  }

  return { ...form, errors, clearError, handleLogin };
}