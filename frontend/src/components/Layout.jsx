import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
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
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <Logo />
          <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">☰</button>
          <nav className={open ? "links open" : "links"} onClick={() => setOpen(false)}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>
            ))}
            {user ? (
              <>
                <NavLink to="/compte">Mon compte</NavLink>
                <button className="btn ghost" onClick={logout}>Déconnexion</button>
              </>
            ) : (
              <>
                <Link to="/connexion">Connexion</Link>
                <Link to="/inscription" className="btn">S'inscrire</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="foot">
        <div className="wrap">
          <Logo />
          <p>Votre porte d'entrée vers les plus belles destinations du Togo.</p>
          <small>© {new Date().getFullYear()} Horizon Togo. Tous droits réservés.</small>
        </div>
      </footer>
    </>
  );
}
