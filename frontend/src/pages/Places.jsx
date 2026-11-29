import { useMemo, useState } from "react";
import Card from "../components/Card.jsx";
import { hotels, sites } from "../data.js";

export default function Places({ mode }) {
  const all = mode === "sites" ? sites : hotels;
  const [q, setQ] = useState("");
  const [city, setCity] = useState("Toutes");
  const [sort, setSort] = useState("rating");
  const [type, setType] = useState("tous");

  const cities = ["Toutes", ...new Set(all.map((i) => i.city))];
  const list = useMemo(() =>
    all
      .filter((i) => (city === "Toutes" || i.city === city) && (type === "tous" || i.type === type))
      .filter((i) => (i.name + i.desc).toLowerCase().includes(q.toLowerCase()))
      .sort((a, b) => sort === "rating" ? b.rating - a.rating : (a.price ?? 0) - (b.price ?? 0)),
    [all, q, city, sort, type]);

  return (
    <div className="wrap sec">
      <h1>{mode === "sites" ? "Sites touristiques" : "Hôtels & restaurants"}</h1>
      <div className="filters">
        <input placeholder="Rechercher…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher" />
        <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Ville">
          {cities.map((c) => <option key={c}>{c}</option>)}
        </select>
        {mode === "stay" && (
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Type">
            <option value="tous">Hôtels et restaurants</option>
            <option value="hotel">Hôtels</option>
            <option value="restaurant">Restaurants</option>
          </select>
        )}
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Tri">
          <option value="rating">Mieux notés</option>
          {mode === "stay" && <option value="price">Prix croissant</option>}
        </select>
      </div>
      {list.length ? <div className="grid">{list.map((i) => <Card key={i.id} item={i} />)}</div>
        : <p className="empty">Aucun résultat. Essayez une autre ville ou un autre mot-clé.</p>}
    </div>
  );
}
