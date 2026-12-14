// src/components/WhoToFollow.tsx
import type { User } from "../types";
import { WhoToFollowItem } from "./WhoToFollowItem";
import "./WhoToFollow.css";

interface WhoToFollowProps {
  users: User[];
}

export function WhoToFollow({ users }: WhoToFollowProps) {
  return (
    <section className="who-to-follow">
      <h2 className="who-to-follow__title">Qui suivre</h2>
      <ul className="who-to-follow__list">
        {users.map((user) => (
          <WhoToFollowItem key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}