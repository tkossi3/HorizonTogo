import { useState } from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import { useStore } from "../store.jsx";
import { hotels, sites } from "../data.js";
import Card from "../components/Card.jsx";

function Dashboard() {
  const { user, reservations, favorites } = useStore();
  const favs = [...hotels, ...sites].filter((i) => favorites.includes(i.id));
  return (
    <>
      <h2>Bonjour, {user.name}</h2>
      <div className="stats">
        <div className="box"><b>{reservations.length}</b> réservation(s)</div>
        <div className="box"><b>{favs.length}</b> favori(s)</div>
      </div>
      <h3>Mes favoris</h3>
      {favs.length ? <div className="grid">{favs.map((i) => <Card key={i.id} item={i} />)}</div>
        : <p className="empty">Touchez ♥ sur un lieu pour le retrouver ici.</p>}
    </>
  );
}
function Reservations() {
  const { reservations, cancelReservation } = useStore();
  return (
    <>
      <h2>Mes réservations</h2>
      {reservations.length ? reservations.map((r) => (
        <div key={r.id} className="box row between">
          <div><b>{r.name}</b><p className="muted">{r.date} · {r.guests} pers. · {r.status}</p></div>
          <button className="btn ghost" onClick={() => cancelReservation(r.id)}>Annuler</button>
        </div>
      )) : <p className="empty">Aucune réservation pour le moment.</p>}
    </>
  );
}
function Settings() {
  const { user, setUser, notify } = useStore();
  const [f, setF] = useState(user);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <form onSubmit={(e) => { e.preventDefault(); setUser(f); notify("Paramètres enregistrés"); }}>
      <h2>Paramètres du compte</h2>
      <label>Nom<input value={f.name} onChange={set("name")} /></label>
      <label>Email<input type="email" value={f.email} onChange={set("email")} /></label>
      <label>Téléphone<input value={f.phone} onChange={set("phone")} /></label>
      <label>Langue<select value={f.lang} onChange={set("lang")}><option>Français</option><option>English</option></select></label>
      <button className="btn">Enregistrer</button>
    </form>
  );
}

export default function Account() {
  return (
    <div className="wrap sec account">
      <aside>
        <NavLink end to="/compte">Tableau de bord</NavLink>
        <NavLink to="/compte/reservations">Mes réservations</NavLink>
        <NavLink to="/compte/parametres">Paramètres</NavLink>
      </aside>
      <section>
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="parametres" element={<Settings />} />
        </Routes>
      </section>
    </div>
  );
}
