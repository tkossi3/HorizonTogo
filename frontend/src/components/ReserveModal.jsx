import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";

export default function ReserveModal({ item, onClose }) {
  const { user, addReservation } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ date: "", guests: 2 });
  const today = new Date().toISOString().slice(0, 10);

  const submit = (e) => {
    e.preventDefault();
    if (!user) return nav("/connexion");
    addReservation({ itemId: item.id, name: item.name, type: item.type, ...f });
    onClose();
  };
  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h3>Réserver : {item.name}</h3>
        <label>Date<input type="date" min={today} required value={f.date}
          onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
        <label>Personnes<input type="number" min="1" max="20" required value={f.guests}
          onChange={(e) => setF({ ...f, guests: +e.target.value })} /></label>
        {!user && <p className="muted">Vous devez être connecté pour confirmer.</p>}
        <div className="row">
          <button type="button" className="btn ghost" onClick={onClose}>Annuler</button>
          <button className="btn">Confirmer</button>
        </div>
      </form>
    </div>
  );
}
