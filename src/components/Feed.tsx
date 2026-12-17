import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  currentUsername: string;
  searchQuery?: string;
  onToggleLike: (postId: string) => void;
  onToggleBookmark: (postId: string) => void;
  onDeletePost: (postId: string) => void;
  failedDeleteId: string | null;
  deleteError: string | null;
}

export function Feed({
  posts,
  currentUsername,
  searchQuery = "",
  onToggleLike,
  onToggleBookmark,
  onDeletePost,
  failedDeleteId,
  deleteError,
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
          currentUsername={currentUsername}
          onToggleLike={() => onToggleLike(post.id)}
          onToggleBookmark={() => onToggleBookmark(post.id)}
          onDelete={() => onDeletePost(post.id)}
          deleteError={failedDeleteId === post.id ? deleteError : null}
        />
      ))}
    </section>
  );
}