import { currentUser } from "../data/seed";
import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import { PostImageBody } from "./PostImageBody";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  onToggleLike: () => void;
  onDelete: () => void;
}

export function PostCard({ post, onToggleLike, onDelete }: PostCardProps) {
  const isOwnPost = post.author.id === currentUser.id;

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
        canDelete={isOwnPost}
        onDelete={onDelete}
      />
    </article>
  );
}