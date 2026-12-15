import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const chloe: User = {
  id: "u-3",
  username: "chloe",
  displayName: "Chloé Benali",
  avatarUrl: "",
  bio: "Architecte cloud & passionnée de typographie.",
};

export const users: User[] = [alice, bob, chloe];
export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T11:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "image",
    author: chloe,
    content: "Vue depuis le bureau ce matin avant de lancer Vite.",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    imageAlt: "Ordinateur portable avec du code à l'écran",
    createdAt: "2026-12-13T16:45:00Z",
    likes: 29,
    comments: 5,
    likedByMe: true,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "Astuce TypeScript : les unions discriminées évitent 90 % des vérifications nulles.",
    createdAt: "2026-12-12T14:20:00Z",
    likes: 64,
    comments: 8,
    likedByMe: false,
  },
  {
    id: "p-5",
    kind: "text",
    author: chloe,
    content: "Pause espresso avant d'attaquer la mise en page CSS Grid.",
    createdAt: "2026-12-10T10:00:00Z",
    likes: 15,
    comments: 1,
    likedByMe: false,
  },
];