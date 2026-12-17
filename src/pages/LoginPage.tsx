import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import type { Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { status, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from?.pathname ?? "/feed";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (status === "loading") {
    return <p className="feed-status">Vérification de la session…</p>;
  }
  if (status === "authed") {
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card">
        <h2>Connexion</h2>
        <form onSubmit={handleSubmit} noValidate>
          <Field label="Nom d'utilisateur" htmlFor="login-username">
            <input
              id="login-username"
              className="auth-card__input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </Field>

          <Field label="Mot de passe" htmlFor="login-password">
            <input
              id="login-password"
              type="password"
              className="auth-card__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </Field>

          {error && (
            <p className="field__error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn--primary auth-card__submit"
            disabled={pending || !username.trim() || !password}
          >
            {pending ? "Connexion…" : "Se connecter"}
          </button>
        </form>
        <p className="auth-card__footer">
          Pas encore de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </section>
    </Layout>
  );
}