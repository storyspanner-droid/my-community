import { useState } from "react";
import { WRITE_CATEGORIES, WriteCategory } from "@/lib/constants/categories";

export function useCommunityWriteForm() {
  const [category, setCategory] = useState<WriteCategory>(WRITE_CATEGORIES[0]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // 썸네일 (제목 옆 미리보기 전용)
  const [thumbnailUrl, setThumbnailUrl] = useState("");

  // 본문 이미지 (에디터 안에 삽입되는 이미지)
  const [imageUrl, setImageUrl] = useState("");

  function handleThumbnailUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 업로드할 수 있습니다.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setThumbnailUrl(reader.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 업로드할 수 있습니다.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImageUrl(reader.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function removeThumbnail() {
    setThumbnailUrl("");
  }

  function removeImage() {
    setImageUrl("");
  }

  return {
    category, setCategory,
    title, setTitle,
    content, setContent,
    thumbnailUrl, handleThumbnailUpload, removeThumbnail,
    imageUrl, handleImageUpload, removeImage,
  };
}
