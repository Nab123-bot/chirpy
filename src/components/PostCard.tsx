import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImageBody } from "./PostImageBody";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  currentUsername: string;
  onToggleLike: () => void;
  onToggleBookmark: () => void;
  onDelete: () => void;
  deleteError: string | null;
}

export function PostCard({
  post,
  currentUsername,
  onToggleLike,
  onToggleBookmark,
  onDelete,
  deleteError,
}: PostCardProps) {
  const isOwnPost = post.author.username === currentUsername;

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {post.kind === "image" ? (
        <PostImageBody
          content={post.content}
          imageUrl={post.imageUrl}
          imageAlt={post.imageAlt}
        />
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions
        likes={post.likes}
        comments={post.comments ?? 0}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        bookmarked={Boolean(post.favoritedByMe)}
        onToggleBookmark={onToggleBookmark}
        canDelete={isOwnPost}
        onDelete={onDelete}
      />
      {deleteError && (
        <p className="field__error" role="alert">
          Erreur lors de la suppression : {deleteError}
        </p>
      )}
    </article>
  );
}