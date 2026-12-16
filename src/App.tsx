import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import type { SortMode } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { useCreatePost } from "./hooks/useCreatePost";
import { usePosts } from "./hooks/usePosts";
import { useToggleLike } from "./hooks/useToggleLike";

export function App() {
  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();

  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  if (isPending) return <p>Chargement…</p>;
  if (error) return <p role="alert">Erreur : {error.message}</p>;

  function handleCreate(content: string) {
    createPost.mutate(content);
  }

  function handleToggleLike(postId: string) {
    toggleLike.mutate(postId);
  }

  function handleDeletePost() {
    // À brancher avec useDeletePost (Partie 4 - E1)
  }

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
  const filteredPosts = normalizedQuery
    ? posts.filter((p) => p.content.toLowerCase().includes(normalizedQuery))
    : posts;

  const displayedPosts = [...filteredPosts].sort((a, b) => {
    if (sortMode === "popular") {
      return b.likes - a.likes;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={
        <WhoToFollow
          users={suggestedUsers}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm onCreate={handleCreate} />
      {createPost.error && (
        <p className="field__error" role="alert">
          Erreur lors de la publication : {createPost.error.message}
        </p>
      )}
      <FeedToolbar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        sortMode={sortMode}
        onSortModeChange={setSortMode}
      />
      <Feed
        posts={displayedPosts}
        searchQuery={searchQuery}
        onToggleLike={handleToggleLike}
        onDeletePost={handleDeletePost}
      />
    </Layout>
  );
}

export default App;