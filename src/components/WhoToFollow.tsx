import type { User } from "../types";
import { WhoToFollowItem } from "./WhoToFollowItem";
import "./WhoToFollow.css";

interface WhoToFollowProps {
  users: User[];
  followingIds: string[];
  onToggleFollow: (userId: string) => void;
}

export function WhoToFollow({
  users,
  followingIds,
  onToggleFollow,
}: WhoToFollowProps) {
  return (
    <section className="who-to-follow">
      <h2 className="who-to-follow__title">Qui suivre</h2>
      <ul className="who-to-follow__list">
        {users.map((user) => (
          <WhoToFollowItem
            key={user.id}
            user={user}
            isFollowing={followingIds.includes(user.id)}
            onToggleFollow={() => onToggleFollow(user.id)}
          />
        ))}
      </ul>
    </section>
  );
}