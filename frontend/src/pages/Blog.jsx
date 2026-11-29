import { useState } from "react";
import { articles } from "../data.js";

export default function Blog() {
  const cats = ["Toutes", ...new Set(articles.map((a) => a.cat))];
  const [cat, setCat] = useState("Toutes");
  const [open, setOpen] = useState(null);
  return (
    <div className="wrap sec">
      <h1>Blog & inspirations</h1>
      <div className="chips">
        {cats.map((c) => (
          <button key={c} className={c === cat ? "chip on" : "chip"} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      {articles.filter((a) => cat === "Toutes" || a.cat === cat).map((a) => (
        <article key={a.id} className="post">
          <p className="muted">{a.cat} · {a.read} min de lecture</p>
          <h2>{a.title}</h2>
          {open === a.id && <p>{a.body}</p>}
          <button className="btn ghost" onClick={() => setOpen(open === a.id ? null : a.id)}>
            {open === a.id ? "Réduire" : "Lire l'article"}
          </button>
        </article>
      ))}
    </div>
  );
}
