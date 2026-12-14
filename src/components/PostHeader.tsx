import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";
import "./PostHeader.css";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <header className="post-header">
      <Avatar user={author} size={44} />
      <div className="post-header__meta">
        <span className="post-header__name">{author.displayName}</span>
        <span className="post-header__handle">@{author.username}</span>
      </div>
      <time className="post-header__time" dateTime={createdAt}>
        {formatRelativeTime(createdAt)}
      </time>
    </header>
  );
}