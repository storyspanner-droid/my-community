"use client";

import { useLogin } from "../hooks/useLogin";

export default function LoginForm() {
  const { id, setId, pw, setPw, handleLogin } = useLogin();

  return (
    <div className="max-w-md mx-auto bg-gray-900 border border-gray-800 rounded-2xl p-6">
      <h1 className="text-2xl font-bold mb-6">로그인</h1>

      <input
        placeholder="아이디"
        value={id}
        onChange={(e) => setId(e.target.value)}
        className="w-full mb-3 bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-blue-500"
      />

      <input
        type="password"
        placeholder="비밀번호"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        className="w-full mb-5 bg-black border border-gray-700 rounded-lg p-3 outline-none focus:border-blue-500"
      />

      <button
        onClick={handleLogin}
        className="w-full py-3 bg-blue-600 rounded-lg hover:bg-blue-500 transition font-bold"
      >
        로그인
      </button>
    </div>
  );
}
