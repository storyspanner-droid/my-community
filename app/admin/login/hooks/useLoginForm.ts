"use client";

import { useState } from "react";

export function useLoginForm() {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  return { id, setId, pw, setPw };
}