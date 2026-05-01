"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { userService } from "@/lib/services/userService";

export function useRegister() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [birth, setBirth] = useState("");
  const [phone, setPhone] = useState("");
  const [nickname, setNickname] = useState("");
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [email, setEmail] = useState("");
  const [privacyAgree, setPrivacyAgree] = useState(false);
  const [marketingAgree, setMarketingAgree] = useState(false);
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function toggleInterest(item: string) {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  }

  function clearError(field: string) {
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "이름을 입력해주세요.";
    if (!birth) newErrors.birth = "생년월일을 입력해주세요.";
    if (!phone.trim()) newErrors.phone = "전화번호를 입력해주세요.";
    if (!nickname.trim()) newErrors.nickname = "닉네임을 입력해주세요.";
    if (!id.trim()) newErrors.id = "아이디를 입력해주세요.";
    if (!pw.trim()) newErrors.pw = "비밀번호를 입력해주세요.";
    if (!email.trim()) newErrors.email = "이메일을 입력해주세요.";
    if (!privacyAgree) newErrors.privacyAgree = "개인정보 수집에 동의해주세요.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleRegister() {
    if (!validate()) return;
    const result = userService.register({
      name, birth, phone, nickname, id, pw, email, privacyAgree, marketingAgree,
    });
    alert(result.message);
    if (result.success) router.push("/login");
  }

  return {
    name, setName,
    birth, setBirth,
    phone, setPhone,
    nickname, setNickname,
    id, setId,
    pw, setPw,
    email, setEmail,
    privacyAgree, setPrivacyAgree,
    marketingAgree, setMarketingAgree,
    interests, toggleInterest,
    errors, clearError,
    handleRegister,
  };
}