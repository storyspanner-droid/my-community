import { useRouter } from "next/navigation";
import { authService } from "@/lib/services/authService";
import { postService } from "@/lib/services/postService";
import { CATEGORY_ROUTES } from "@/lib/constants/categories";
import { useCommunityWriteForm } from "./useCommunityWriteForm";
import { useCommunityWriteValidate } from "./useCommunityWriteValidate";

export function useCommunityWrite() {
  const router = useRouter();
  const form = useCommunityWriteForm();
  const { validate } = useCommunityWriteValidate();

  function handleSubmit() {
    const error = validate(form.title, form.content);
    if (error) {
      alert(error);
      return;
    }

    const user = authService.getCurrentUser();

    postService.create({
      title: form.title,
      content: form.content,
      category: form.category,
      thumbnailUrl: form.thumbnailUrl,
      imageUrl: form.imageUrl,
      status: "승인",
      nickname: user?.nickname || user?.id || "익명",
      userId: user?.id || "",
    });

    alert("작성 완료!");
    router.push(CATEGORY_ROUTES[form.category] || "/");
  }

  return { ...form, handleSubmit };
}
