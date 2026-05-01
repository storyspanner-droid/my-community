import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { WRITE_CATEGORIES, WriteCategory } from "@/lib/constants/categories";

export function useWriteForm() {
  const searchParams = useSearchParams();
  const defaultCategory = (searchParams.get("category") as WriteCategory) || WRITE_CATEGORIES[0];

  const [category, setCategory] = useState<WriteCategory>(defaultCategory);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [align, setAlign] = useState<"left" | "center" | "right">("left");

  return { category, setCategory, title, setTitle, content, setContent, imageUrl, setImageUrl, align, setAlign };
}
