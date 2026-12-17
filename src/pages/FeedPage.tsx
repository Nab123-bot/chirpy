import { useState } from "react";
import { Feed } from "../components/Feed";
import { FeedToolbar } from "../components/FeedToolbar";
import type { SortMode } from "../components/FeedToolbar";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { WhoToFollow } from "../components/WhoToFollow";
import { useAuth } from "../context/AuthContext";
import { useCreatePost } from "../hooks/useCreatePost";
import { useDeletePost } from "../hooks/useDeletePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleBookmark } from "../hooks/useToggleBookmark";
import { useToggleLike } from "../hooks/useToggleLike";

export function FeedPage() {
  const { user: me } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const toggleBookmark = useToggleBookmark();
  const deletePost = useDeletePost();

  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  if (isPending) return <Layout header={<Header />}><p className="feed-status">Chargement…</p></Layout>;
  if (error) return <Layout header={<Header />}><p role="alert">Erreur : {error.message}</p></Layout>;

  function toggleFollow(userId: string) {
    setFollowingIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  const suggestedUsers = Array.from(
    new Map(posts.map((p) => [p.author.id, p.author])).values(),
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = posts.filter((p) => {
    const matchesQuery = normalizedQuery
      ? p.content.toLowerCase().includes(normalizedQuery)
      : true;
    const matchesBookmark = onlyBookmarks ? Boolean(p.favoritedByMe) : true;
    return matchesQuery && matchesBookmark;
  });

  const displayedPosts = [...filteredPosts].sort((a, b) => {
    if (sortMode === "popular") {
      return b.likes - a.likes;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <Layout
      header={<Header />}
      sidebar={
        <>
          <p className="feed-stats">
            Vous suivez {followingIds.length} {followingIds.length <= 1 ? "compte" : "comptes"}
          </p>
          <WhoToFollow
            users={suggestedUsers}
            followingIds={followingIds}
            onToggleFollow={toggleFollow}
          />
        </>
      }
    >
      <NewPostForm
        onCreate={(content) => createPost.mutate(content)}
        isSubmitting={createPost.isPending}
        serverError={createPost.error?.message ?? null}
      />
      <FeedToolbar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        sortMode={sortMode}
        onSortModeChange={setSortMode}
        onlyBookmarks={onlyBookmarks}
        onToggleBookmarks={() => setOnlyBookmarks((prev) => !prev)}
      />
      <Feed
        posts={displayedPosts}
        currentUsername={me?.username ?? ""}
        searchQuery={searchQuery}
        onToggleLike={(postId) => toggleLike.mutate(postId)}
        onToggleBookmark={(postId) => toggleBookmark.mutate(postId)}
        onDeletePost={(postId) => deletePost.mutate(postId)}
        failedDeleteId={deletePost.isError ? deletePost.variables : null}
        deleteError={deletePost.error?.message ?? null}
      />
    </Layout>
  );
}