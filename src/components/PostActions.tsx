import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  onToggleLike: () => void;
  canDelete?: boolean;
  onDelete?: () => void;
}

export function PostActions({
  likes,
  comments,
  liked,
  onToggleLike,
  canDelete = false,
  onDelete,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        {liked ? "♥" : "♡"} {likes}
      </button>
      <button type="button" className="post-actions__btn">
        💬 {comments}
      </button>
      {canDelete && onDelete && (
        <button
          type="button"
          className="post-actions__btn post-actions__btn--danger"
          onClick={onDelete}
        >
          Supprimer
        </button>
      )}
    </footer>
  );
}