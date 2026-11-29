import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";

export default function Auth({ mode }) {
  const signup = mode === "signup";
  const { setUser, notify } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (f.password.length < 6) return setErr("Le mot de passe doit contenir au moins 6 caractères.");
    // Démo : à remplacer par un appel API (POST /auth/login ou /auth/register)
    setUser({ name: f.name || f.email.split("@")[0], email: f.email, phone: "", lang: "Français" });
    notify(signup ? "Compte créé, bienvenue !" : "Connexion réussie");
    nav("/compte");
  };
  return (
    <div className="wrap auth">
      <form className="box" onSubmit={submit}>
        <h1>{signup ? "Créez votre compte" : "Connexion"}</h1>
        {signup && <label>Nom complet<input required value={f.name} onChange={set("name")} /></label>}
        <label>Email<input type="email" required value={f.email} onChange={set("email")} /></label>
        <label>Mot de passe<input type="password" required value={f.password} onChange={set("password")} /></label>
        {err && <p className="error" role="alert">{err}</p>}
        <button className="btn">{signup ? "S'inscrire" : "Se connecter"}</button>
        <p className="muted">
          {signup ? "Déjà un compte ? " : "Pas encore de compte ? "}
          <Link to={signup ? "/connexion" : "/inscription"}>{signup ? "Connexion" : "Inscription"}</Link>
        </p>
      </form>
    </div>
  );
}
