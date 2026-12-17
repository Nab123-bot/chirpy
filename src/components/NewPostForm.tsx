
import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => void;
  isSubmitting: boolean;
  serverError: string | null;
}

export function NewPostForm({
  onCreate,
  isSubmitting,
  serverError,
}: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass =
    remaining < 0
      ? "post-form__counter is-over"
      : remaining < 20
        ? "post-form__counter is-warning"
        : "post-form__counter";

  function submitPost() {
    if (isSubmitting) return;

    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Message invalide");
      return;
    }
    onCreate(res.data.content);
    setContent("");
    setError(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submitPost();
  }

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (error !== null) {
      setError(null);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      submitPost();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field label="Votre message" htmlFor="new-post-content" labelHidden error={error}>
        <textarea
          id="new-post-content"
          className="post-form__textarea"
          placeholder="Quoi de neuf ?"
          rows={3}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={error !== null}
          disabled={isSubmitting}
        />
      </Field>

      {serverError && (
        <p className="field__error" role="alert">
          Erreur lors de la publication : {serverError}
        </p>
      )}

      <div className="post-form__footer">
        <span className={counterClass}>{remaining}</span>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={content.trim().length === 0 || isSubmitting}
        >
          {isSubmitting ? "Publication…" : "Poster"}
        </button>
      </div>
    </form>
  );
}