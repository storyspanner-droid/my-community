export type User = {
  name: string;
  birth: string;
  phone: string;
  nickname: string;
  id: string;
  pw: string;
  email: string;
  privacyAgree: boolean;
  marketingAgree: boolean;
  level: number;
  status: string;
  role: string;
  createdAt: string;
};

export type Post = {
  id: number;
  title: string;
  content: string;
  category: string;
  imageUrl?: string;
  thumbnailUrl?: string;
  align?: "left" | "center" | "right";
  status: string;
  nickname: string;
  userId: string;
  createdAt: string;
  views: number;
};

export type Comment = {
  id: number;
  postId: number;
  content: string;
  userId: string;
};

export type Report = {
  id: number;
  postId: string;
  reason: string;
  reporter: string;
  reporterId: string;
  createdAt: string;
  status: string;
};

export type ViewLog = {
  id: number;
  postId: number;
  authorId: string;
  viewedAt: string;
  viewerBirthYear?: number;
};

export type Subscription = {
  id: number;
  subscriberId: string;
  authorId: string;
  createdAt: string;
};
