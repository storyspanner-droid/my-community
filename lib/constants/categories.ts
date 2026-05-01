export const WRITE_CATEGORIES = [
  "공지사항",
  "게임",
  "의료정보",
  "인테리어DIY",
  "비즈니스",
  "코인/투자",
  "마케팅",
] as const;

export type WriteCategory = (typeof WRITE_CATEGORIES)[number];

export const CATEGORY_ROUTES: Record<string, string> = {
  공지사항: "/notice",
  게임: "/game",
  의료정보: "/medical",
  인테리어DIY: "/interior",
  비즈니스: "/business",
  "코인/투자": "/finance",
  마케팅: "/marketing",
};
