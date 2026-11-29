import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Card from "../components/Card.jsx";
import { hotels, sites } from "../data.js";

export default function Places({ mode }) {
  const all = mode === "sites" ? sites : hotels;
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("recherche") || "");
  const [city, setCity] = useState("Toutes");
  const [sort, setSort] = useState("rating");
  const [type, setType] = useState(params.get("type") || "tous");
  useEffect(() => {
    setQ(params.get("recherche") || "");
    const requestedType = params.get("type");
    if (["tous", "hotel", "restaurant"].includes(requestedType)) setType(requestedType);
  }, [params]);

  const cities = ["Toutes", ...new Set(all.map((i) => i.city))];
  const list = useMemo(() =>
    all
      .filter((i) => (city === "Toutes" || i.city === city) && (type === "tous" || i.type === type))
      .filter((i) => `${i.name} ${i.desc} ${i.city}`.toLocaleLowerCase("fr").includes(q.trim().toLocaleLowerCase("fr")))
      .sort((a, b) => sort === "rating" ? b.rating - a.rating : (a.price ?? 0) - (b.price ?? 0)),
    [all, q, city, sort, type]);

  const updateSearch = (value) => {
    setQ(value);
    const next = new URLSearchParams(params);
    if (value) next.set("recherche", value);
    else next.delete("recherche");
    setParams(next, { replace: true });
  };

  return (
    <div className="wrap sec places-page">
      <div className="section-heading"><h1>{mode === "sites" ? "Sites touristiques" : "Hôtels & Restaurants"}</h1></div>
      <div className="filters" aria-label="Filtres de recherche">
        <label className="visually-hidden" htmlFor="place-search">Rechercher un lieu</label>
        <input id="place-search" placeholder="Rechercher un lieu…" value={q} onChange={(e) => updateSearch(e.target.value)} />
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
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier les résultats">
          <option value="rating">Mieux notés</option>
          {mode === "stay" && <option value="price">Prix croissant</option>}
        </select>
      </div>
      <p className="results-count">{list.length} résultat{list.length === 1 ? "" : "s"}</p>
      {list.length ? <div className="place-list">{list.map((i) => <Card key={i.id} item={i} compact />)}</div>
        : <p className="empty">Aucun résultat. Essayez une autre ville ou un autre mot-clé.</p>}
    </div>
  );
}
