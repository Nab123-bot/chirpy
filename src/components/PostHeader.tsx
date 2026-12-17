import type { User } from "../types";
import { Link } from "react-router";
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
      <Link
        to={`/profile/${author.username}`}
        className="post-header__meta"
      >
        <span className="post-header__name">{author.displayName}</span>
        <span className="post-header__handle">@{author.username}</span>
      </Link>
      <time className="post-header__time" dateTime={createdAt}>
        {formatRelativeTime(createdAt)}
      </time>
    </header>
  );
}