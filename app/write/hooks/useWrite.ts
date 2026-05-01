"use client";

import { useRouter } from "next/navigation";
import { authService } from "@/lib/services/authService";
import { postService } from "@/lib/services/postService";
import { CATEGORY_ROUTES } from "@/lib/constants/categories";
import { useWriteForm } from "./useWriteForm";
import { useWriteValidate } from "./useWriteValidate";

export function useWrite() {
  const router = useRouter();
  const form = useWriteForm();
  const { validate } = useWriteValidate();

  function handleSubmit() {
    const user = authService.getCurrentUser();
    if (!user) {
      alert("로그인 후 글을 작성할 수 있습니다.");
      router.push("/login");
      return;
    }

    const error = validate(form.title, form.content);
    if (error) {
      alert(error);
      return;
    }

    postService.create(
      {
        title: form.title,
        content: form.content,
        category: form.category,
        imageUrl: form.imageUrl,
        align: form.align,
        status: "검토중",
        nickname: user.nickname || user.id,
        userId: user.id,
      },
      true
    );

    alert("게시글이 등록되었습니다. 관리자 승인 후 노출됩니다.");
    router.push(CATEGORY_ROUTES[form.category] || "/");
  }

  return { ...form, handleSubmit };
}
