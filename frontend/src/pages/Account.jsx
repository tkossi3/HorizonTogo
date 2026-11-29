import { useState } from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import { useStore } from "../store.jsx";
import { fmt, hotels, sites } from "../data.js";
import Card from "../components/Card.jsx";

const allPlaces = [...hotels, ...sites];

function Dashboard() {
  const { user, reservations, favorites } = useStore();
  const favs = allPlaces.filter((item) => favorites.includes(item.id));
  const upcoming = reservations.slice(0, 1);
  const initials = user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <div className="account-content">
      <header className="account-heading">
        <p className="eyebrow">Votre espace personnel</p>
        <h1>Bonjour, {user.name} !</h1>
        <p>Bienvenue dans votre espace personnel.</p>
      </header>
      <div className="stats">
        <div className="account-stat"><span>Réservations</span><b>{reservations.length}</b></div>
        <div className="account-stat"><span>Favoris</span><b>{favs.length}</b></div>
      </div>
      <section className="account-section">
        <div className="section-title-row"><h2>Vos prochaines réservations</h2><NavLink to="/compte/reservations">Tout voir</NavLink></div>
        {upcoming.length ? upcoming.map((reservation) => {
          const item = allPlaces.find((place) => place.id === reservation.itemId);
          return (
            <article className="upcoming-card" key={reservation.id}>
              {item?.img && <img src={item.img} alt="" />}
              <div><h3>{reservation.name}</h3><p>{item?.city || reservation.type}</p><p>{reservation.date} · {reservation.guests} personne(s)</p><span className="reservation-status">{reservation.status}</span></div>
              <NavLink className="btn" to="/compte/reservations">Voir les détails</NavLink>
            </article>
          );
        }) : <p className="empty account-empty">Aucune réservation à venir. Explorez les destinations pour préparer votre prochain séjour.</p>}
      </section>
      <section className="account-section">
        <div className="section-title-row"><h2>Vos favoris</h2><span>{favs.length} lieu{favs.length === 1 ? "" : "x"}</span></div>
        {favs.length ? <div className="grid favorite-grid">{favs.map((item) => <Card key={item.id} item={item} />)}</div>
          : <p className="empty account-empty">Touchez le cœur d'un lieu pour le retrouver ici.</p>}
      </section>
    </div>
  );
}

function Reservations() {
  const { reservations, cancelReservation } = useStore();
  return (
    <div className="account-content">
      <header className="account-heading">
        <p className="eyebrow">Votre espace personnel</p>
        <h1>Mes réservations</h1>
        <p>Vous pouvez annuler une réservation depuis votre espace.</p>
      </header>
      {reservations.length ? (
        <div className="reservation-list">
          {reservations.map((reservation) => {
            const item = allPlaces.find((place) => place.id === reservation.itemId);
            return (
              <article className="reservation-card" key={reservation.id}>
                {item?.img && <img src={item.img} alt="" loading="lazy" />}
                <div className="reservation-info">
                  <h2>{reservation.name}{item?.city ? ` · ${item.city}` : ""}</h2>
                  <p>{reservation.date} · {reservation.guests} personne(s)</p>
                  <p className="reservation-status">{reservation.status}</p>
                  {item?.price && <p>{fmt(item.price)} / nuit ou expérience</p>}
                </div>
                <div className="reservation-actions">
                  {item && <NavLink className="btn" to={item.type === "site" ? "/sites" : "/hotels-restaurants"}>Voir le lieu</NavLink>}
                  <button className="btn ghost" onClick={() => {
                    if (window.confirm(`Annuler la réservation pour ${reservation.name} ?`)) cancelReservation(reservation.id);
                  }}>Annuler</button>
                </div>
              </article>
            );
          })}
        </div>
      ) : <p className="empty account-empty">Aucune réservation pour le moment.</p>}
    </div>
  );
}

function Settings() {
  const { user, setUser, notify } = useStore();
  const [f, setF] = useState({
    ...user,
    country: user.country || "Togo",
    offers: user.offers ?? true,
    bookingAlerts: user.bookingAlerts ?? true,
    privateProfile: user.privateProfile ?? false,
  });
  const set = (key) => (event) => setF((current) => ({ ...current, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));
  return (
    <div className="account-content">
      <header className="account-heading">
        <p className="eyebrow">Votre espace personnel</p>
        <h1>Paramètres du compte</h1>
      </header>
      <form className="settings-form" onSubmit={(event) => {
        event.preventDefault();
        setUser(f);
        notify("Vos paramètres ont été enregistrés sur cet appareil.");
      }}>
        <section className="settings-section">
          <h2>Informations personnelles</h2>
          <label>Nom complet<input autoComplete="name" value={f.name} onChange={set("name")} required /></label>
          <label>Pays<input autoComplete="country-name" value={f.country} onChange={set("country")} /></label>
          <label>Adresse e-mail<input type="email" autoComplete="email" value={f.email} onChange={set("email")} required /></label>
          <label>Numéro de téléphone<input type="tel" autoComplete="tel" value={f.phone || ""} onChange={set("phone")} placeholder="+228 90 00 00 00" /></label>
          <label>Langue du site<select value={f.lang || "Français"} onChange={set("lang")}><option>Français</option><option>English</option></select></label>
        </section>
        <section className="settings-section">
          <h2>Préférences & Notifications</h2>
          <label className="checkbox-label"><input type="checkbox" checked={f.offers} onChange={set("offers")} />Recevoir les offres spéciales et actualités</label>
          <label className="checkbox-label"><input type="checkbox" checked={f.bookingAlerts} onChange={set("bookingAlerts")} />Alerte en cas de changement de réservation</label>
          <label className="checkbox-label"><input type="checkbox" checked={f.privateProfile} onChange={set("privateProfile")} />Ne pas afficher mon profil publiquement</label>
        </section>
        <p className="demo-note">La gestion du compte et les préférences sont stockées localement dans cette démonstration.</p>
        <button className="btn" type="submit">Enregistrer les modifications</button>
      </form>
    </div>
  );
}

export default function Account() {
  const { user, logout } = useStore();
  const initials = user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <div className="account-layout">
      <aside className="account-sidebar">
        <div className="account-profile">
          <div className="avatar" aria-hidden="true">{initials}</div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
        <nav aria-label="Menu du compte">
          <NavLink end to="/compte"><span aria-hidden="true">⌂</span>Tableau de bord</NavLink>
          <NavLink to="/compte/reservations"><span aria-hidden="true">▦</span>Mes réservations</NavLink>
          <NavLink to="/compte/parametres"><span aria-hidden="true">⚙</span>Paramètres du compte</NavLink>
        </nav>
        <button className="btn account-logout" onClick={logout}>Déconnexion</button>
      </aside>
      <section className="account-main">
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="parametres" element={<Settings />} />
        </Routes>
      </section>
    </div>
  );
}
