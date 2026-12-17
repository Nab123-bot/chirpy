// src/pages/RegisterPage.tsx
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/auth";
import type { RegisterFormData } from "../schemas/auth";

type FieldErrors = Partial<Record<keyof RegisterFormData, string>>;

export function RegisterPage() {
  const { status, register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (status === "loading") {
    return <p className="feed-status">Vérification de la session…</p>;
  }
  if (status === "authed") {
    return <Navigate to="/feed" replace />;
  }

  function clearFieldError(field: keyof RegisterFormData) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const parsed = RegisterSchema.safeParse({ username, displayName, password });
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "username" || key === "displayName" || key === "password") {
          if (!nextErrors[key]) {
            nextErrors[key] = issue.message;
          }
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setPending(true);
    try {
      await register(parsed.data.username, parsed.data.password, parsed.data.displayName);
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur lors de l'inscription");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card">
        <h2>Créer un compte</h2>
        <form onSubmit={handleSubmit} noValidate>
          <Field
            label="Identifiant"
            htmlFor="reg-username"
            hint="3 à 20 caractères (lettres, chiffres, _)"
            error={fieldErrors.username}
          >
            <input
              id="reg-username"
              className="auth-card__input"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                clearFieldError("username");
              }}
              autoComplete="username"
              aria-invalid={Boolean(fieldErrors.username)}
            />
          </Field>

          <Field
            label="Nom affiché"
            htmlFor="reg-display-name"
            error={fieldErrors.displayName}
          >
            <input
              id="reg-display-name"
              className="auth-card__input"
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                clearFieldError("displayName");
              }}
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.displayName)}
            />
          </Field>

          <Field
            label="Mot de passe"
            htmlFor="reg-password"
            hint="Au moins 6 caractères"
            error={fieldErrors.password}
          >
            <input
              id="reg-password"
              type="password"
              className="auth-card__input"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearFieldError("password");
              }}
              autoComplete="new-password"
              aria-invalid={Boolean(fieldErrors.password)}
            />
          </Field>

          {serverError && (
            <p className="field__error" role="alert">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            className="btn btn--primary auth-card__submit"
            disabled={pending}
          >
            {pending ? "Inscription…" : "Créer un compte"}
          </button>
        </form>
        <p className="auth-card__footer">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}