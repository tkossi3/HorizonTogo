import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";

export default function ReserveModal({ item, onClose }) {
  const { user, addReservation } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ date: "", guests: 2 });
  const dateInput = useRef(null);
  const today = new Date();
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  useEffect(() => {
    dateInput.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    if (!user) return nav("/connexion");
    addReservation({ itemId: item.id, name: item.name, type: item.type, ...f });
    onClose();
  };
  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" role="dialog" aria-modal="true" aria-labelledby="reservation-title" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h3 id="reservation-title">Réserver : {item.name}</h3>
        <label>Date<input ref={dateInput} type="date" min={minDate} required value={f.date}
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
