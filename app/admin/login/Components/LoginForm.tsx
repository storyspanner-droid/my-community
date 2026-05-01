"use client";

import Link from "next/link";
import { useLogin } from "../hooks/useLogin";
import LoginInput from "./LoginInput";

export default function LoginForm() {
  const { id, setId, pw, setPw, errors, clearError, handleLogin } = useLogin();

  return (
    <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-2xl p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">스토리슈페너</h1>
        <p className="text-sm text-gray-500 mt-1">로그인</p>
      </div>

      <LoginInput
        placeholder="아이디"
        value={id}
        onChange={(v) => { setId(v); clearError("id"); }}
        error={errors.id}
      />
      <LoginInput
        placeholder="비밀번호"
        value={pw}
        onChange={(v) => { setPw(v); clearError("pw"); }}
        type="password"
        error={errors.pw}
      />

      <button
        onClick={handleLogin}
        className="w-full py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition font-bold mt-2"
      >
        로그인
      </button>

      <p className="text-center text-sm text-gray-400 mt-4">
        아직 계정이 없으신가요?{" "}
        <Link href="/register" className="text-blue-500 hover:text-blue-400 font-bold">
          회원가입
        </Link>
      </p>
    </div>
  );
}