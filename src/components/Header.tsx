import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <div className="header">
      <Link to="/feed" className="header__logo" aria-label="Chirpy, accueil">
        
      </Link>
      <h1 className="header__title">Chirpy</h1>
      <nav className="header__nav" aria-label="Navigation principale">
        {user ? (
          <>
            <NavLink to="/feed" className="header__link">
              Fil
            </NavLink>
            <NavLink to={`/profile/${user.username}`} className="header__link">
              @{user.username}
            </NavLink>
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="header__link">
              Connexion
            </NavLink>
            <NavLink to="/register" className="header__link">
              Inscription
            </NavLink>
          </>
        )}
      </nav>
    </div>
  );
}