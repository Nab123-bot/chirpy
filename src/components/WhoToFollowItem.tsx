import type { User } from "../types";
import { Avatar } from "./Avatar";
import "./WhoToFollowItem.css";

interface WhoToFollowItemProps {
  user: User;
  isFollowing: boolean;
  onToggleFollow: () => void;
}

export function WhoToFollowItem({
  user,
  isFollowing,
  onToggleFollow,
}: WhoToFollowItemProps) {
  return (
    <li className="follow-item">
      <Avatar user={user} size={40} />
      <div className="follow-item__info">
        <span className="follow-item__name">{user.displayName}</span>
        <span className="follow-item__handle">@{user.username}</span>
      </div>
      <button
        type="button"
        className="follow-item__btn btn--outline"
        aria-pressed={isFollowing}
        onClick={onToggleFollow}
      >
        {isFollowing ? "Suivi" : "Suivre"}
      </button>
    </li>
  );
}