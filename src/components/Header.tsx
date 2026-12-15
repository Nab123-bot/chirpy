import "./Header.css";

interface HeaderProps {
  title?: string;
  tagline?: string;
  followingCount: number;
}

export function Header({
  title = "Chirpy",
  tagline = "Des messages courts, typés et sans bruit.",
  followingCount,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <h1 className="site-header__title">{title}</h1>
        <p className="site-header__tagline">{tagline}</p>
        <span className="site-header__stats">
          Vous suivez {followingCount} {followingCount <= 1 ? "compte" : "comptes"}
        </span>
      </div>
    </header>
  );
}