import { useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { useDeletePost } from "../hooks/useDeletePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleBookmark } from "../hooks/useToggleBookmark";
import { useToggleLike } from "../hooks/useToggleLike";

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user: me } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const toggleLike = useToggleLike();
  const toggleBookmark = useToggleBookmark();
  const deletePost = useDeletePost();

  if (!username) {
    return (
      <Layout header={<Header />}>
        <p role="alert">Profil introuvable.</p>
      </Layout>
    );
  }

  if (isPending) {
    return (
      <Layout header={<Header />}>
        <p className="feed-status">Chargement…</p>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout header={<Header />}>
        <p role="alert">Erreur : {error.message}</p>
      </Layout>
    );
  }

  const normalized = username.toLowerCase();
  const userPosts = posts.filter((p) => p.author.username.toLowerCase() === normalized);
  const author = userPosts[0]?.author;

  // Valeurs dérivées
  const postCount = userPosts.length;
  const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);

  return (
    <Layout header={<Header />}>
      <section className="profile-header">
        <h2>{author ? author.displayName : `@${username}`}</h2>
        <p className="profile-header__handle">@{username}</p>
        {author?.bio && <p className="profile-header__bio">{author.bio}</p>}
        <p className="profile-header__stats">
          {postCount} {postCount <= 1 ? "post" : "posts"} · {totalLikes}{" "}
          {totalLikes <= 1 ? "like reçu" : "likes reçus"}
        </p>
      </section>

      {userPosts.length === 0 ? (
        <p className="feed-empty">Aucun post pour l'instant</p>
      ) : (
        <Feed
          posts={userPosts}
          currentUsername={me?.username ?? ""}
          onToggleLike={(postId) => toggleLike.mutate(postId)}
          onToggleBookmark={(postId) => toggleBookmark.mutate(postId)}
          onDeletePost={(postId) => deletePost.mutate(postId)}
          failedDeleteId={deletePost.isError ? deletePost.variables : null}
          deleteError={deletePost.error?.message ?? null}
        />
      )}
    </Layout>
  );
}