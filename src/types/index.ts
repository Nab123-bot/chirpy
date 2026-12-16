export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  createdAt?: string;
  avatarUrl?: string;
}

interface BasePost {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  comments?: number;
  bookmarkedByMe?: boolean;
}

export interface TextPost extends BasePost {
  kind: "text";
}

export interface ImagePost extends BasePost {
  kind: "image";
  imageUrl: string;
  imageAlt?: string;
}

export type Post = TextPost | ImagePost;