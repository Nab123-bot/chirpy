import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  bookmarked: boolean;
  onToggleLike: () => void;
  onToggleBookmark: () => void;
  canDelete?: boolean;
  onDelete?: () => void;
}

export function PostActions({
  likes,
  comments,
  liked,
  bookmarked,
  onToggleLike,
  onToggleBookmark,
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
      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={bookmarked}
        onClick={onToggleBookmark}
      >
        {bookmarked ? "🔖 Enregistré" : "🔖 Enregistrer"}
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