import { useState } from "react";
import { useStore } from "../store.jsx";
import { fmt } from "../data.js";
import ReserveModal from "./ReserveModal.jsx";

export const Stars = ({ value }) => (
  <span className="stars" aria-label={`Note ${value} sur 5`}>
    {"★".repeat(Math.round(value))}{"☆".repeat(5 - Math.round(value))}
  </span>
);

export default function Card({ item, compact = false }) {
  const { favorites, toggleFavorite } = useStore();
  const [modal, setModal] = useState(false);
  const fav = favorites.includes(item.id);
  return (
    <article className={compact ? "card place-card" : "card"}>
      <div className="cover" style={item.img ? { backgroundImage: `url("${item.img}")` } : undefined}>
        {!item.img && <span>{item.emoji}</span>}
        <button className={fav ? "heart on" : "heart"} onClick={() => toggleFavorite(item.id)}
          aria-pressed={fav} aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"}>♥</button>
      </div>
      <div className="card-body">
        <h3>{item.name}</h3>
        <p className="muted">📍 {item.city}</p>
        <p>{item.desc}</p>
        <p className="rate"><Stars value={item.rating} /> <b>{item.rating}</b>/5 · {item.reviews} avis</p>
        {item.price && <p className="price">À partir de {fmt(item.price)}</p>}
        <button className="btn" onClick={() => setModal(true)}>Réserver</button>
      </div>
      {modal && <ReserveModal item={item} onClose={() => setModal(false)} />}
    </article>
  );
}
