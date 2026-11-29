import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";

export const Logo = () => (
  <Link to="/" className="logo" aria-label="Horizon Togo, accueil">
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="17" cy="17" r="16" fill="#0d4f7c" />
      <path d="M3 25 12 12l6 8 4-5 9 10z" fill="#3aa66a" />
      <circle cx="23" cy="10" r="3" fill="#f2b84b" />
    </svg>
    Horizon Togo
  </Link>
);

const links = [
  ["/", "Accueil"], ["/blog", "Blog"], ["/hotels-restaurants", "Hôtels & Restaurants"],
  ["/sites", "Sites touristiques"], ["/a-propos", "À propos"],
];

export default function Layout() {
  const { user, logout } = useStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const isAuth = ["/connexion", "/inscription"].includes(location.pathname);
  const search = (event) => {
    event.preventDefault();
    navigate(`/hotels-restaurants?recherche=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  };
  return (
    <>
      {!isAuth && (
        <header className="nav">
          <div className="wrap nav-in">
            <Logo />
            <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}>☰</button>
            <nav className={open ? "links open" : "links"} onClick={(event) => {
              if (event.target.closest("a")) setOpen(false);
            }}>
              {links.map(([to, label]) => (
                <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>
              ))}
              {user ? <NavLink to="/compte">Mon compte</NavLink> : <Link to="/connexion">Connexion</Link>}
              <form className="nav-search" role="search" onSubmit={search}>
                <input aria-label="Rechercher un hébergement ou un restaurant" placeholder="Rechercher" value={query} onChange={(event) => setQuery(event.target.value)} />
                <button aria-label="Lancer la recherche" type="submit">⌕</button>
              </form>
              {user ? <button className="btn ghost nav-logout" onClick={logout}>Déconnexion</button> : <Link to="/inscription" className="btn nav-signup">S'inscrire</Link>}
            </nav>
          </div>
        </header>
      )}
      <main><Outlet /></main>
      {!isAuth && (
        <footer className="foot">
          <div className="wrap foot-main">
            <div className="foot-brand">
              <Logo />
              <p>Votre porte d'entrée vers les plus belles destinations du Togo.</p>
            </div>
            <nav className="foot-links" aria-label="Navigation de pied de page">
              {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
            </nav>
            <small>© {new Date().getFullYear()} Horizon Togo · Tous droits réservés.</small>
          </div>
        </footer>
      )}
    </>
  );
}
