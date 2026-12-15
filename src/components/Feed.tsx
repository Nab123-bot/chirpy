import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  searchQuery?: string;
  onToggleLike: (postId: string) => void;
  onDeletePost: (postId: string) => void;
}

export function Feed({
  posts,
  searchQuery = "",
  onToggleLike,
  onDeletePost,
}: FeedProps) {
  const trimmedQuery = searchQuery.trim();

  if (posts.length === 0) {
    return (
      <p className="feed-empty">
        {trimmedQuery
          ? `Aucun post ne contient « ${trimmedQuery} »`
          : "Aucun post pour l'instant"}
      </p>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={() => onDeletePost(post.id)}
        />
      ))}
    </section>
  );
}