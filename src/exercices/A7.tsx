export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatarUrl?: string;
}

interface UserHeaderProps {
  displayName: string;
  username: string;
  avatarUrl?: string;
}

function UserHeader({ displayName, username, avatarUrl }: UserHeaderProps) {
  return (
    <div>
      {avatarUrl ? <img src={avatarUrl} alt="" /> : <span>{displayName[0]}</span>}
      <div>
        <strong>{displayName}</strong>
        <span>@{username}</span>
      </div>
    </div>
  );
}

interface UserActionsProps {
  onFollow?: () => void;
  onMessage?: () => void;
}

function UserActions({ onFollow, onMessage }: UserActionsProps) {
  return (
    <div>
      <button type="button" onClick={onFollow}>Suivre</button>
      <button type="button" onClick={onMessage}>Message</button>
    </div>
  );
}

interface UserCardProps {
  user: UserProfile;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article>
      <UserHeader
        displayName={user.displayName}
        username={user.username}
        avatarUrl={user.avatarUrl}
      />
      <p>« {user.bio} »</p>
      <UserActions />
    </article>
  );
}