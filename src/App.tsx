import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "/Users/macbookair/chirpy/src/components/FeedToolbar.tsx";
import type { SortMode } from "/Users/macbookair/chirpy/src/components/FeedToolbar.tsx";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "/Users/macbookair/chirpy/src/components/NewPostForm.tsx";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import type { Post } from "./types";

export function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likes + (p.likedByMe ? -1 : 1),
            }
          : p,
      ),
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  function handleDeletePost(postId: string) {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  }

  function toggleFollow(userId: string) {
    setFollowingIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  // Valeurs dérivées (calculées au rendu, jamais dans useState)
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
          users={users}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        sortMode={sortMode}
        onSortModeChange={setSortMode}
      />
      <Feed
        posts={displayedPosts}
        searchQuery={searchQuery}
        onToggleLike={toggleLike}
        onDeletePost={handleDeletePost}
      />
    </Layout>
  );
}

export default App;