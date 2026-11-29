import { useState } from "react";
import { team } from "../data.js";
import { useStore } from "../store.jsx";

export default function About() {
  const { notify } = useStore();
  const [msg, setMsg] = useState("");
  return (
    <div className="wrap sec">
      <h1>À propos</h1>
      <p className="lead">Horizon Togo est une plateforme qui rassemble hôtels, restaurants, sites touristiques et récits pour vous aider à préparer un séjour au Togo, simplement.</p>
      <h2>Notre équipe</h2>
      <div className="grid">
        {team.map((m) => (
          <div key={m.name} className="card card-body"><h3>{m.name}</h3><p className="muted">{m.role}</p></div>
        ))}
      </div>
      <h2 style={{ marginTop: 40 }}>Donnez votre avis</h2>
      <form className="box" onSubmit={(e) => { e.preventDefault(); setMsg(""); notify("Merci pour votre message !"); }}>
        <label>Votre message<textarea rows="4" required value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
        <button className="btn">Envoyer mon avis</button>
      </form>
    </div>
  );
}
