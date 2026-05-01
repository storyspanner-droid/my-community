"use client";

import Link from "next/link";

const categories = [
  { name: "전체", href: "/" },
  { name: "게임", href: "/game" },
  { name: "의료정보", href: "/medical" },
  { name: "인테리어DIY", href: "/interior" },
  { name: "비즈니스", href: "/business" },
  { name: "코인/투자", href: "/finance" },
  { name: "마케팅", href: "/marketing" },
];

export default function HomeCategoryNav() {
  return (
    <section className="mb-8 flex flex-wrap gap-2">
      {categories.map((c) => (
        <Link
          key={c.name}
          href={c.href}
          className="rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:border-blue-300 hover:text-blue-600 transition"
        >
          {c.name}
        </Link>
      ))}
    </section>
  );
}
