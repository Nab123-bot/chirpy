import type { ChangeEvent } from "react";
import "./FeedToolbar.css";

export type SortMode = "recent" | "popular";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  sortMode: SortMode;
  onSortModeChange: (mode: SortMode) => void;
  onlyBookmarks: boolean;
  onToggleBookmarks: () => void;
}

export function FeedToolbar({
  query,
  onQueryChange,
  sortMode,
  onSortModeChange,
  onlyBookmarks,
  onToggleBookmarks,
}: FeedToolbarProps) {
  function handleSearchChange(e: ChangeEvent<HTMLInputElement>) {
    onQueryChange(e.target.value);
  }

  return (
    <div className="feed-toolbar">
      <div className="feed-toolbar__search">
        <label htmlFor="feed-search" className="sr-only">
          Rechercher dans les posts
        </label>
        <input
          id="feed-search"
          type="search"
          className="feed-toolbar__input"
          placeholder="Rechercher un post..."
          value={query}
          onChange={handleSearchChange}
        />
      </div>

      <div className="segmented" role="group" aria-label="Trier les posts">
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "recent"}
          onClick={() => onSortModeChange("recent")}
        >
          Récents
        </button>
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "popular"}
          onClick={() => onSortModeChange("popular")}
        >
          Populaires
        </button>
      </div>
      <div className="segmented" role="group" aria-label="Filtrer les posts">
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={onlyBookmarks}
          onClick={onToggleBookmarks}
        >
          Favoris
        </button>
      </div>
    </div>
  );
}