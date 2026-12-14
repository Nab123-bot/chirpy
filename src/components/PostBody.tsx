// src/components/PostBody.tsx
import "./PostBody.css";

interface PostBodyProps {
  content: string;
}

export function PostBody({ content }: PostBodyProps) {
  return <p className="post-body">{content}</p>;
}